import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {existsSync} from 'node:fs';
import {mkdtemp, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';

export async function startBrowser() {
  const chromePath = process.env.CHROME_BIN ?? [
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
  ].find(existsSync);
  if (!chromePath) throw new Error('Set CHROME_BIN to a Chrome or Chromium executable.');
  const profile = await mkdtemp(join(tmpdir(), 'atlas-browser-test-'));
  const args = [
    '--headless', '--no-first-run', '--disable-background-networking',
    '--remote-debugging-pipe', '--user-data-dir=' + profile,
  ];
  if (process.env.CI && process.platform === 'linux') args.push('--no-sandbox');
  const chrome = spawn(chromePath, [...args, 'about:blank'], {stdio: ['ignore', 'ignore', 'ignore', 'pipe', 'pipe']});
  const pending = new Map();
  const events = new Map();
  let buffer = '';
  let sequence = 0;
  let failures;

  function fail(error) {
    failures = error;
    for (const request of pending.values()) request.reject(error);
  }
  chrome.on('error', fail);
  chrome.on('exit', code => fail(new Error('Chromium exited with code ' + code)));
  chrome.stdio[4].setEncoding('utf8');
  chrome.stdio[4].on('data', chunk => {
    buffer += chunk;
    let end;
    while ((end = buffer.indexOf('\0')) >= 0) {
      const message = JSON.parse(buffer.slice(0, end));
      buffer = buffer.slice(end + 1);
      if (message.id) {
        const request = pending.get(message.id);
        if (message.error) request?.reject(new Error(message.error.message));
        else request?.resolve(message.result);
      } else {
        const key = message.sessionId + ':' + message.method;
        for (const listener of events.get(key) ?? []) listener(message.params);
      }
    }
  });

  function send(method, params = {}, sessionId) {
    if (failures) return Promise.reject(failures);
    const id = ++sequence;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => request.reject(new Error(method + ' timed out')), 15000);
      const request = {
        resolve(data) { clearTimeout(timer); pending.delete(id); resolve(data); },
        reject(error) { clearTimeout(timer); pending.delete(id); reject(error); },
      };
      pending.set(id, request);
      chrome.stdio[3].write(JSON.stringify({id, method, params, sessionId}) + '\0',
        error => { if (error) request.reject(error); });
    });
  }

  async function openPage({width = 1280, height = 900, mobile = false} = {}) {
    const {browserContextId} = await send('Target.createBrowserContext');
    const {targetId} = await send('Target.createTarget', {url: 'about:blank', browserContextId});
    const {sessionId} = await send('Target.attachToTarget', {targetId, flatten: true});
    const request = (method, params) => send(method, params, sessionId);
    const errors = [];
    events.set(sessionId + ':Runtime.exceptionThrown', [({exceptionDetails}) => {
      errors.push(exceptionDetails.exception?.description ?? exceptionDetails.text);
    }]);
    events.set(sessionId + ':Log.entryAdded', [({entry}) => {
      if (entry.level === 'error' && entry.url?.startsWith('http://127.0.0.1:')) errors.push(entry.text);
    }]);
    await request('Runtime.enable');
    await request('Log.enable');
    await request('Page.enable');
    await request('Network.enable');
    await request('Network.setBlockedURLs', {urls: ['*gc.zgo.at/*', '*goatcounter.com/*', '*.supabase.co/*']});
    await request('Emulation.setDeviceMetricsOverride', {width, height, mobile, deviceScaleFactor: 1});

    async function evaluate(expression) {
      const result = await request('Runtime.evaluate', {expression, awaitPromise: true, returnByValue: true});
      if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description ?? result.exceptionDetails.text);
      return result.result.value;
    }
    async function waitFor(expression) {
      const until = Date.now() + 6000;
      while (Date.now() < until) {
        if (errors.length) throw new Error(errors.join('\n'));
        if (await evaluate(expression)) return;
        await new Promise(resolve => setTimeout(resolve, 35));
      }
      throw new Error('Page condition timed out: ' + expression);
    }
    return {
      errors, evaluate, waitFor,
      async navigate(url) {
        const result = await request('Page.navigate', {url});
        if (result.errorText) throw new Error(result.errorText);
        await waitFor(`location.href === ${JSON.stringify(url)} && document.readyState === 'complete'`);
      },
      click: selector => evaluate(`document.querySelector(${JSON.stringify(selector)}).click()`),
      text: selector => evaluate(`document.querySelector(${JSON.stringify(selector)}).textContent.trim()`),
      set(selector, value, event = 'input') {
        return evaluate(`(element => {
          element.value = ${JSON.stringify(value)};
          element.dispatchEvent(new Event(${JSON.stringify(event)}, {bubbles: true}));
        })(document.querySelector(${JSON.stringify(selector)}))`);
      },
    };
  }

  return {
    openPage,
    async close() {
      if (chrome.exitCode === null && !chrome.killed) {
        const closed = once(chrome, 'close').catch(() => {});
        chrome.kill();
        await closed;
      }
      await rm(profile, {recursive: true, force: true, maxRetries: 5, retryDelay: 100});
    },
  };
}
