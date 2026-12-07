import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createServer} from 'node:http';
import {extname} from 'node:path';
import {mechanisms} from '../data/mechanisms.mjs';
import {quizData} from '../data/quiz.mjs';
import {startBrowser} from './browser-driver.mjs';

const dist = new URL('../dist/', import.meta.url);
const types = {
  '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript',
  '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.webp': 'image/webp',
};

// Use the same subdirectory layout as GitHub Pages to catch broken asset imports.
const prefix = '/organic-reaction-atlas/';
let useAccountFixture = false;
const events = new Map();
const rounds = new Map();

async function syncFixture(resource, request) {
  if (request.method === 'POST') {
    const chunks = [];
    for await (const chunk of request) chunks.push(chunk);
    const value = JSON.parse(Buffer.concat(chunks).toString());
    if (resource === 'rounds') rounds.set(value.exam, value);
    else for (const event of value) events.set(event.version, event);
    return true;
  }
  if (resource === 'rounds') return [...rounds.values()];
  const attempts = new Map();
  for (const event of [...events.values()].sort((a, b) => a.updatedAt - b.updatedAt)) {
    const previous = attempts.get(event.id);
    attempts.set(event.id, {...event, count: event.count + (previous?.count ?? 0),
      lastMiss: event.lastMiss ?? previous?.lastMiss ?? null});
  }
  return [...attempts.values()];
}

const server = createServer(async (request, response) => {
  const path = new URL(request.url, 'http://127.0.0.1').pathname;
  try {
    if (!path.startsWith(prefix)) throw new Error('Unknown directory');
    if (useAccountFixture && path.startsWith(prefix + '__test-account/')) {
      const result = await syncFixture(path.split('/').at(-1), request);
      response.writeHead(200, {'Content-Type': 'application/json'}).end(JSON.stringify(result));
      return;
    }
    const useMock = useAccountFixture && path === prefix + 'sync/account.mjs' && request.url.includes('?v=');
    const relative = path.slice(prefix.length) + (path.endsWith('/') ? 'index.html' : '');
    const file = useMock ? new URL('./account-fixture.mjs', import.meta.url)
      : new URL(relative, dist);
    if (!useMock && !file.pathname.startsWith(dist.pathname)) throw new Error('Unknown file');
    const content = await readFile(file);
    response.writeHead(200, {'Content-Type': types[extname(file.pathname)] ?? 'application/octet-stream'});
    response.end(content);
  } catch {
    response.writeHead(404).end();
  }
});
await new Promise((resolve, reject) => {
  server.once('error', reject);
  server.listen(0, '127.0.0.1', resolve);
});
const base = `http://127.0.0.1:${server.address().port}${prefix}`;
let browser;
try {
  browser = await startBrowser();
  const desktop = await browser.openPage();
  await desktop.navigate(base + '#route?from=ket&to=croton');
  assert.match(await desktop.text('#route-result'), /Propanone.*Diacetone alcohol.*Mesityl oxide/s);
  await desktop.click('#route-result .flow-edge');
  assert.match(await desktop.text('#dialog-title'), /Aldol addition/);
  await desktop.waitFor("document.querySelector('[data-bookmark]:enabled')");
  await desktop.click('[data-bookmark]');
  await desktop.waitFor("document.querySelector('[data-bookmark][aria-pressed=true]')");
  await desktop.set('#reaction-detail textarea', 'Check the propanone intermediate');
  await desktop.click('[data-save-note]');
  await desktop.waitFor("document.querySelector('#reaction-detail .revision-status').textContent.includes('saved')");
  await desktop.click('#reaction-detail [data-close]');
  await desktop.navigate(base + '?reload=reviews#review');
  await desktop.waitFor("document.querySelector('#review-list').textContent.includes('Check the propanone intermediate')");
  await desktop.navigate(base + '?reload=routes#route?from=halo&to=alkene');
  assert.match(await desktop.text('#route-result'), /Primary haloalkane.*Terminal alkene/s);
  assert.deepEqual(await desktop.evaluate("[...document.querySelectorAll('#route-result .flow-node img')].map(img => img.alt.split(' · ')[0])"),
    ['R–CH2–X', 'R–CH=CH2']);
  await desktop.click('#route-result .flow-edge');
  assert.match(await desktop.text('#dialog-body'), /terminal alkene/i);
  assert.equal(await desktop.evaluate("document.querySelectorAll('#dialog-body .scheme img.skeletal').length"), 2);
  assert.equal(await desktop.evaluate("document.querySelectorAll('#dialog-body .mechanism-card').length"), 2);
  assert.equal(await desktop.evaluate("document.querySelectorAll('#dialog-body .mechanism-draft').length"), 0);
  await desktop.click('#dialog-body [data-mechanism="e2"] > summary');
  await desktop.waitFor("document.querySelector('#dialog-body [data-mechanism=e2] .mechanism-light').naturalWidth > 0");
  assert(await desktop.evaluate("document.querySelector('#dialog-body [data-mechanism=e2] .mechanism-light').getBoundingClientRect().width > 0"));
  await desktop.click('#reaction-detail [data-close]');

  await desktop.navigate(base + '?reload=map#map');
  await desktop.waitFor("document.querySelector('.network-edge-label:not([hidden])') && !document.querySelector('#account-testing').disabled");
  await desktop.click('.network-edge-label:not([hidden])');
  assert.match(await desktop.text('#dialog-body'), /NCERT/);
  await desktop.click('#reaction-detail [data-close]');
  await desktop.click('#account-testing');
  assert.match(await desktop.text('#account-title'), /Sign up for Atlas testing/);
  await desktop.click('#account-close');

  await desktop.click('#tab-named');
  await desktop.set('#named-search', 'clemmensen');
  assert.match(await desktop.text('#view-named'), /Clemmensen/);
  await desktop.click('#tab-mechanisms');
  assert.equal(await desktop.evaluate('location.hash'), '#mechanisms');
  assert.deepEqual(await desktop.evaluate("Array.from(document.querySelectorAll('#mechanism-list .mechanism-card'), card => card.dataset.mechanism)"),
    mechanisms.filter(({approved}) => approved).map(({id}) => id));
  const aldolCard = '#mechanism-list [data-mechanism="aldol"]';
  await desktop.click(aldolCard + ' > summary');
  await desktop.waitFor("document.querySelector('#mechanism-list [data-mechanism=aldol] .mechanism-light').naturalWidth > 0");
  await desktop.click(aldolCard + ' .mechanism-text > summary');
  assert.match(await desktop.text(aldolCard + ' .mechanism-text'), /enolate/);
  assert.match(await desktop.text(aldolCard + ' small'), /NCERT.*OpenStax/);
  await desktop.click('#view-mechanisms a[href="./mechanisms/"]');
  await desktop.waitFor("location.pathname.endsWith('/mechanisms/') && document.readyState === 'complete' && document.querySelector('main #aldol')");
  assert.equal(await desktop.evaluate('document.querySelectorAll("main article").length'), mechanisms.filter(({approved}) => approved).length);
  assert.match(await desktop.text('main #aldol'), /enolate/);
  await desktop.click('.guide-action');
  await desktop.waitFor("document.querySelector('#tab-mechanisms')?.getAttribute('aria-selected') === 'true'");

  const phone = await browser.openPage({width: 390, height: 844, mobile: true});
  await phone.navigate(base + '#quiz');
  await phone.waitFor("document.querySelector('#quiz-pool').textContent.includes('available')");
  await phone.click('#theme-toggle');
  assert.equal(await phone.evaluate('document.documentElement.dataset.theme'), 'dark');
  await phone.navigate(base + '#mechanisms');
  assert.equal(await phone.evaluate("document.querySelector('#tab-mechanisms').getAttribute('aria-selected')"), 'true');
  await phone.click('#mechanism-list [data-mechanism="e2"] > summary');
  await phone.waitFor("document.querySelector('#mechanism-list [data-mechanism=e2] .mechanism-dark').naturalWidth > 0");
  assert(await phone.evaluate('document.documentElement.scrollWidth <= innerWidth'));
  await phone.navigate(base + '#route?from=halo&to=alkene');
  await phone.click('#route-result .flow-edge');
  await phone.click('#dialog-body [data-mechanism="e2"] > summary');
  await phone.waitFor("document.querySelector('#dialog-body [data-mechanism=e2] .mechanism-dark').naturalWidth > 0");
  assert(await phone.evaluate(`(() => {
    const card = document.querySelector('#dialog-body [data-mechanism=e2]');
    const dark = card.querySelector('.mechanism-dark').getBoundingClientRect();
    const light = card.querySelector('.mechanism-light').getBoundingClientRect();
    return dark.width > 0 && dark.left >= 0 && dark.right <= innerWidth && light.width === 0;
  })()`));
  await phone.click('#dialog-body [data-mechanism="e2"] .mechanism-text > summary');
  assert.match(await phone.text('#dialog-body [data-mechanism="e2"] .mechanism-text'), /anti-periplanar/);
  await phone.click('#reaction-detail [data-close]');
  await phone.navigate(base + '#quiz');
  await phone.click('[data-quiz-mode="guide"]');
  await phone.set('#quiz-guide-search', 'intramolecular');
  await phone.click('.quiz-guide-card summary');
  await phone.click('[data-quiz-question="intra-cannizzaro"]');
  const question = quizData.questions.find(({id}) => id === 'intra-cannizzaro');
  const wrongChoice = question.answer === 0 ? 1 : 0;
  await phone.click(`#quiz-answer input[value="${wrongChoice}"]`);
  await phone.click('#quiz-answer button[type="submit"]');
  await phone.waitFor("!document.querySelector('#quiz-feedback').hidden");
  await phone.click('[data-quiz-mode="missed"]');
  assert.match(await phone.text('#quiz-history-summary'), /1 attempted · 1 to retry/);
  await phone.navigate(base + '?reload=quiz#quiz?view=missed');
  assert.equal(await phone.evaluate('document.documentElement.dataset.theme'), 'dark');
  assert.match(await phone.text('#quiz-history-summary'), /1 attempted · 1 to retry/);
  await phone.click('[data-quiz-retry="intra-cannizzaro"]');
  assert.match(await phone.text('#quiz-round'), /Retry · Question 1 of 1/);
  await phone.navigate(base + '?reload=chapter#chapter-8');
  assert.equal(await phone.evaluate("document.querySelector('#tab-chapter-8').getAttribute('aria-selected')"), 'true');
  assert(await phone.evaluate('document.documentElement.scrollWidth <= innerWidth'));

  await phone.click('#tab-chapter-12');
  assert.equal(await phone.evaluate("location.hash"), '#chapter-12');
  assert.match(await phone.text('#view-chapter-12 .chapter-number'), /Class 11 · Chapter 8/);
  await phone.set('#chapter-12-search', 'Dumas');
  assert.match(await phone.text('#chapter-12-notes'), /Dumas and Kjeldahl/);
  await phone.click('#tab-chapter-13');
  assert.match(await phone.text('#view-chapter-13 .chapter-number'), /Class 11 · Chapter 9/);
  await phone.click('.hydrocarbon-flowchart summary');
  await phone.click('.hydrocarbon-flowchart [data-reaction="393"]');
  assert.match(await phone.text('#dialog-title'), /Cyclotrimerisation of ethyne/);
  assert.equal(await phone.evaluate("document.querySelector('#dialog-body a.chapter-link').getAttribute('href')"),
    'https://ncert.nic.in/textbook/pdf/kech203.pdf#page=24');
  await phone.click('#reaction-detail [data-close]');
  await phone.set('#chapter-13-search', 'wurtz');
  await phone.click('#chapter-13-reactions [data-reaction="23"]');
  assert.equal(await phone.evaluate("document.querySelector('#dialog-body a.chapter-link').getAttribute('href')"),
    'https://ncert.nic.in/textbook/pdf/kech203.pdf#page=7');
  await phone.click('#reaction-detail [data-close]');
  await phone.set('#chapter-13-search', 'Problem 9.14');
  await phone.click('#chapter-13-notes [data-worked-route]');
  assert.match(await phone.text('#route-result'), /Problem 9.14 · 10 steps/);
  assert.match(await phone.text('#route-result'), /Ethanoic acid.*Ethyne.*Benzene/s);
  await phone.navigate(base + '?reload=hydrocarbons#chapter-13');
  assert.equal(await phone.evaluate("document.querySelector('#tab-chapter-13').getAttribute('aria-selected')"), 'true');
  assert(await phone.evaluate('document.documentElement.scrollWidth <= innerWidth'));

  assert.deepEqual(desktop.errors, []);
  assert.deepEqual(phone.errors, []);
  useAccountFixture = true;
  const signedInPhone = await browser.openPage({width: 390, height: 844, mobile: true});
  const signedInDesktop = await browser.openPage();

  async function hasSyncedAttempt(expected) {
    const until = Date.now() + 6000;
    while (Date.now() < until) {
      const synced = [...events.values()].some(event => event.id === question.id && event.correct === expected);
      if (synced && rounds.get('jee')?.state.results?.[0]?.correct === expected) return;
      await new Promise(resolve => setTimeout(resolve, 35));
    }
    throw new Error('The quiz attempt and round did not reach the test account');
  }

  await signedInPhone.navigate(base + '#quiz');
  await signedInPhone.waitFor("document.querySelector('#quiz-storage-note').textContent.includes('synced to your account')");
  await signedInPhone.click('[data-quiz-mode="guide"]');
  await signedInPhone.set('#quiz-guide-search', 'intramolecular');
  await signedInPhone.click('[data-quiz-question="intra-cannizzaro"]');
  await signedInPhone.click(`#quiz-answer input[value="${wrongChoice}"]`);
  await signedInPhone.click('#quiz-answer button[type="submit"]');
  await hasSyncedAttempt(false);

  await signedInDesktop.navigate(base + '#quiz?view=missed');
  await signedInDesktop.waitFor("document.querySelector('#quiz-missed-list [data-quiz-retry=intra-cannizzaro]')");
  await signedInDesktop.click('[data-quiz-mode="practice"]');
  assert.equal(await signedInDesktop.evaluate("document.querySelector('#quiz-feedback').hidden"), false);
  await signedInDesktop.click('[data-quiz-mode="missed"]');
  await signedInDesktop.click('[data-quiz-retry="intra-cannizzaro"]');
  await signedInDesktop.click(`#quiz-answer input[value="${question.answer}"]`);
  await signedInDesktop.click('#quiz-answer button[type="submit"]');
  await hasSyncedAttempt(true);

  await signedInPhone.navigate(base + '?reload=account#quiz?view=missed');
  await signedInPhone.waitFor("document.querySelector('#quiz-history-list').textContent.includes('Corrected')");
  assert.equal(await signedInPhone.text('#quiz-history-summary'), '1 attempted · 0 to retry');
  await signedInPhone.click('[data-quiz-mode="practice"]');
  assert.match(await signedInPhone.text('#quiz-feedback'), /Correct/);
  assert.deepEqual(signedInPhone.errors, []);
  assert.deepEqual(signedInDesktop.errors, []);
  console.log('Chromium passed the published mechanisms, Class 11 chapters, textbook routes, conversions, saved notes, quiz retries, shared links, mobile dark mode, and account sync.');
} finally {
  server.close();
  await browser?.close();
}
