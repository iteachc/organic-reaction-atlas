import assert from 'node:assert/strict';
import {cp, mkdir, mkdtemp, readFile, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import test from 'node:test';
import {mechanisms} from '../data/mechanisms.mjs';
import {writeSeoPages} from '../scripts/seo.mjs';

const site = 'https://thetarocks.github.io/organic-reaction-atlas/';

test('published HTML contains metadata, crawlable guides and the mechanism library', async t => {
  const directory = await mkdtemp(join(tmpdir(), 'atlas-seo-'));
  t.after(() => rm(directory, {recursive: true, force: true}));
  const output = pathToFileURL(directory + '/');
  await mkdir(new URL('src/', output));
  for (const path of ['index.html', 'privacy.html', 'src/app.mjs']) {
    await cp(new URL('../' + path, import.meta.url), new URL(path, output));
  }
  const read = path => readFile(new URL(path, output), 'utf8');
  await writeSeoPages(output, {verification: 'sample"&value'});

  const paths = ['', 'conversions/', 'named-reactions/', 'mechanisms/'];
  const pages = await Promise.all(paths.map(path => read(path + 'index.html')));
  const [home, conversions, named, guides] = pages;
  const titles = new Set();
  for (const [index, html] of pages.entries()) {
    const canonical = site + paths[index];
    const title = html.match(/<title>([^<]+)<\/title>/)[1];
    titles.add(title);
    assert(html.includes(`rel="canonical" href="${canonical}"`));
    assert(html.includes(`property="og:url" content="${canonical}"`));
    assert.match(html, /<meta name="description" content="[^"]+">/);
    const data = JSON.parse(html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1]);
    assert(data['@graph'].some(entity => entity.url === canonical));
  }
  assert.equal(titles.size, paths.length);
  assert.match(home, /name="google-site-verification" content="sample&quot;&amp;value"/);
  assert.match(home, /src="\.\/src\/app\.mjs\?v=[a-f0-9]+"/);
  assert.equal((home.match(/data-mechanism="/g) ?? []).length, mechanisms.filter(card => card.approved).length);
  assert.doesNotMatch(home, /build:mechanism-cards|mechanism-draft/);
  assert.match(conversions, /id="benzene-to-aniline"/);
  assert.match(conversions, /#route\?from=acetic&amp;to=benzene&amp;exercise=/);
  assert.match(named, /Reimer–Tiemann reaction/);
  assert.match(guides, /id="aldol"[\s\S]+enolate/);
  assert.deepEqual(Array.from((await read('sitemap.xml')).matchAll(/<loc>([^<]+)<\/loc>/g), ([, url]) => url),
    paths.map(path => site + path));
  assert((await read('robots.txt')).includes('Sitemap: ' + site + 'sitemap.xml'));
  assert.doesNotMatch(conversions + named + guides, /name="google-site-verification"/);
});
