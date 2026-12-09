// Redraw the mechanism cards: node scripts/mechanisms/render.mjs
// Writes data/mechanisms/<id>-light.webp, <id>-dark.webp and data/mechanisms/text.mjs.
// Pass card ids to redraw only those pictures: node scripts/mechanisms/render.mjs alkene-hx
// Needs Chrome or Chromium (CHROME_BIN), and draws with Arial or a font of the same width.
import {execFileSync} from 'node:child_process';
import {mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {startBrowser} from '../../test/browser-driver.mjs';

const out = new URL('../../data/mechanisms/', import.meta.url);
const work = mkdtempSync(join(tmpdir(), 'atlas-mechanisms-'));
const text = join(work, 'text.json');
for (const THEME of ['light', 'dark']) {
  execFileSync(process.execPath, [fileURLToPath(new URL('cards.cjs', import.meta.url))],
    {env: {...process.env, THEME, OUT: work, TEXT: text}});
}
const cards = JSON.parse(readFileSync(text, 'utf8'));
writeFileSync(new URL('text.mjs', out), '// Written by scripts/mechanisms/render.mjs. Edit cards.cjs instead.\nexport const mechanismText = ' + JSON.stringify(cards, null, 1) + ';\n');
const browser = await startBrowser();
try {
  const page = await browser.openPage();
  const only = process.argv.slice(2);
  for (const file of readdirSync(work).filter(name => name.endsWith('.svg') && (!only.length || only.includes(name.replace(/-(light|dark)\.svg$/, ''))))) {
    const source = 'data:image/svg+xml;base64,' + readFileSync(join(work, file)).toString('base64');
    const image = await page.evaluate(`(async () => {
      const img = new Image(); img.src = ${JSON.stringify(source)}; await img.decode();
      const canvas = Object.assign(document.createElement('canvas'), {width: 1080, height: Math.round(img.height * 1.5)});
      canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
      return canvas.toDataURL('image/webp', 0.9).split(',')[1];
    })()`);
    writeFileSync(new URL(file.replace('.svg', '.webp'), out), Buffer.from(image, 'base64'));
  }
} finally {
  await browser.close();
  rmSync(work, {recursive: true, force: true, maxRetries: 3});
}
