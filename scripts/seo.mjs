import {createHash} from 'node:crypto';
import {mkdir, readFile, writeFile} from 'node:fs/promises';
import {compounds} from '../data/compounds.mjs';
import {chapterLabel, chapterUrl, coverageNotes, reactionCitation, routeExamples} from '../data/curriculum.mjs';
import {mechanisms} from '../data/mechanisms.mjs';
import {mechanismText} from '../data/mechanisms/text.mjs';
import {reactions} from '../data/reactions.mjs';
import {chemical, esc, formatStructure} from '../src/format.mjs';
import {mechanismLibraryMarkup} from '../src/mechanisms.mjs';

const site = 'https://thetarocks.github.io/organic-reaction-atlas/';
const siteName = 'Organic Reaction Atlas';
const socialImage = site + 'atlas-share.png';
const byCompound = new Map(compounds.map(compound => [compound.id, compound]));
const byReaction = new Map(reactions.map(reaction => [reaction.id, reaction]));
const published = mechanisms.filter(mechanism => mechanism.approved);

const home = {
  path: '',
  title: 'Organic Reaction Atlas | NCERT Class 11 and 12 Chemistry',
  description: 'Study NCERT organic chemistry with an interactive reaction map, step-by-step conversions, named reactions, mechanism diagrams and exam practice.'
};

const guides = [
  {path: 'conversions/', name: 'Worked conversions', title: 'Organic Chemistry Conversions with Reagents | Organic Reaction Atlas',
    heading: 'Organic chemistry conversions',
    description: 'Work through NCERT organic chemistry conversions with intermediates, reagents and conditions, including benzene to aniline and aniline to benzoic acid.',
    intro: 'Follow each intermediate and check the reagent and conditions at every step. Open any example in the interactive Atlas to see its reaction schemes.',
    atlas: '#route', action: 'Open the conversion finder'},
  {path: 'named-reactions/', name: 'Named reactions', title: 'NCERT Organic Chemistry Named Reactions | Organic Reaction Atlas',
    heading: 'Named reactions in organic chemistry',
    description: 'Review key NCERT named reactions with equations, reagents, and conditions, from Finkelstein and Williamson to Reimer–Tiemann and Cannizzaro.',
    intro: 'Use these examples to revise the starting group, product, and conditions for common NCERT named reactions.',
    atlas: '#named', action: 'Search the full named reaction index'},
  {path: 'mechanisms/', name: 'Mechanisms', title: 'Organic Reaction Mechanisms and Curved Arrows | Organic Reaction Atlas',
    heading: 'Organic chemistry reaction mechanisms',
    description: 'Study curved arrows and intermediates for SN1, SN2, E1, E2, aldol condensation, Cannizzaro and other NCERT organic chemistry reactions.',
    intro: 'Read the steps to follow electron movement, charges, intermediates and stereochemistry. Open a diagram for the curved-arrow version.',
    atlas: '#mechanisms', action: 'Open the interactive Mechanisms tab'}
];

const textbookNote = coverageNotes.find(note => note.ref.includes('Problem 9.14'));
const textbookRoute = textbookNote.points.find(point => point.steps).steps;
const workedRoutes = [
  {ids: [349, 159]},
  {ids: [177, 178, 135]},
  {ids: [229, 230]},
  {ids: [227, 228, 229, 230]},
  {ids: [79]},
  {ids: [247, 249]},
  {ids: [232, 233]},
  {ids: routeExamples['ket/croton']},
  {ids: textbookRoute, note: textbookNote}
];

const namedExamples = [9, 10, 360, 64, 65, 66, 236, 87, 303, 304, 119, 121, 314, 155, 178, 184, 173];

function metadata(page, jsonLd, verification) {
  const url = site + page.path;
  return [
    `<title>${esc(page.title)}</title>`,
    `<meta name="description" content="${esc(page.description)}">`,
    `<link rel="canonical" href="${esc(url)}">`,
    '<meta property="og:type" content="website">',
    `<meta property="og:site_name" content="${siteName}">`,
    `<meta property="og:title" content="${esc(page.title)}">`,
    `<meta property="og:description" content="${esc(page.description)}">`,
    `<meta property="og:url" content="${esc(url)}">`,
    `<meta property="og:image" content="${socialImage}">`,
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    '<meta property="og:image:alt" content="Organic Reaction Atlas, NCERT organic chemistry for Classes 11 and 12">',
    '<meta name="twitter:card" content="summary_large_image">',
    verification && `<meta name="google-site-verification" content="${esc(verification)}">`,
    jsonLd && `<script type="application/ld+json">${JSON.stringify({'@context': 'https://schema.org', '@graph': jsonLd}).replace(/</g, '\\u003c')}</script>`
  ].filter(Boolean).join('\n');
}

const website = {'@type': 'WebSite', '@id': site + '#website', url: site, name: siteName, inLanguage: 'en'};
const webApp = {
  '@type': 'WebApplication', '@id': site + '#app', url: site, name: siteName,
  description: home.description, applicationCategory: 'EducationalApplication', operatingSystem: 'Web browser',
  isAccessibleForFree: true, offers: {'@type': 'Offer', price: 0, priceCurrency: 'INR'}
};
const homeData = [website, webApp, {
  '@type': 'WebPage', '@id': site + '#page', url: site, name: home.title, description: home.description,
  isPartOf: {'@id': website['@id']}, mainEntity: {'@id': webApp['@id']}
}];

function textbookLink(reaction) {
  const {chapter, url} = reactionCitation(reaction);
  return `<a href="${esc(url)}">NCERT · ${esc(chapterLabel(chapter))}</a>`;
}

function reactionContent(reaction) {
  const from = byCompound.get(reaction.from);
  const to = byCompound.get(reaction.to);
  const [left = from.structure, right = to.structure] = reaction.scheme ?? [];
  return `<p class="guide-equation"><span>${formatStructure(left)}</span> <span>→</span> <span>${formatStructure(right)}</span></p>
    <p><strong>Reagents and conditions</strong> ${chemical(reaction.reagent)}</p>
    <p>${chemical(reaction.note)}</p>`;
}

function conversionEntry({ids, note}) {
  const steps = ids.map(id => byReaction.get(id));
  const first = steps[0];
  const last = steps.at(-1);
  if (steps.some((step, index) => index && steps[index - 1].to !== step.from)) {
    throw new Error('Non-contiguous published conversion: ' + ids.join(', '));
  }
  const id = first.from + '-to-' + last.to;
  const title = byCompound.get(first.from).name + ' to ' + byCompound.get(last.to).name;
  const query = new URLSearchParams({from: first.from, to: last.to});
  if (note) query.set('exercise', note.ref);
  const content = `<ol class="guide-steps">${steps.map(reaction =>
    `<li><h3>${esc(byCompound.get(reaction.from).name)} → ${esc(byCompound.get(reaction.to).name)}</h3>
       <p>${esc(reaction.name)}</p>${reactionContent(reaction)}</li>`).join('')}</ol>
    ${note ? `<p><a href="${chapterUrl(note.chapter)}#page=${note.page}">NCERT · ${esc(note.ref)}</a></p>` : ''}
    <p><a href="../#route?${esc(query)}">Open this conversion in the Atlas</a></p>`;
  return {id, title, content};
}

function namedEntry(id) {
  const reaction = byReaction.get(id);
  const mechanism = published.find(card => card.reactions.includes(id));
  const content = `${reactionContent(reaction)}<p>${textbookLink(reaction)}
    ${mechanism ? ` · <a href="../mechanisms/#${esc(mechanism.id)}">Read the mechanism</a>` : ''}</p>`;
  return {id: 'reaction-' + id, title: reaction.name, content};
}

function mechanismEntry({id, ncert, reference, scope}) {
  const {title, example, height, steps, key, beyond} = mechanismText[id];
  const sources = [
    ncert && [`NCERT · ${chapterLabel(ncert.chapter)}, ${ncert.pages}`, chapterUrl(ncert.chapter) + '#page=' + ncert.pdfPage],
    reference
  ].filter(Boolean);
  const content = `<p>${chemical(example)}</p>${scope ? `<p>${chemical(scope)}</p>` : ''}
    <details class="guide-diagram"><summary>View the curved-arrow diagram</summary>
    ${['light', 'dark'].map(theme => `<img class="diagram-${theme}" src="../data/mechanisms/${esc(id)}-${theme}.webp" width="720" height="${height}" alt="${esc(title.replaceAll('\u200b', ''))}. The steps are described below." loading="lazy">`).join('')}
    </details>
    <ol class="guide-steps">${steps.map(([name, text]) =>
      `<li><strong>${chemical(name)}</strong>${text ? `<p>${chemical(text)}</p>` : ''}</li>`).join('')}</ol>
    ${key ? `<p>${chemical(key)}</p>` : ''}
    ${beyond.length ? `<h3>Beyond NCERT</h3><ul>${beyond.map(text => `<li>${chemical(text)}</li>`).join('')}</ul>` : ''}
    ${sources.length ? `<p>${sources.map(([label, url]) => `<a href="${esc(url)}">${esc(label)}</a>`).join(' · ')}</p>` : ''}`;
  return {id, title: title.replaceAll('\u200b', ''), content};
}

function guideHtml(page, entries) {
  const url = site + page.path;
  const breadcrumbsId = url + '#breadcrumbs';
  const data = [
    {'@type': 'CollectionPage', '@id': url + '#page', url, name: page.heading, description: page.description,
      isPartOf: {'@id': website['@id']}, breadcrumb: {'@id': breadcrumbsId},
      mainEntity: {'@type': 'ItemList', itemListElement: entries.map(({id, title}, index) =>
        ({'@type': 'ListItem', position: index + 1, name: title, url: url + '#' + id}))}},
    {'@type': 'BreadcrumbList', '@id': breadcrumbsId, itemListElement: [
      {'@type': 'ListItem', position: 1, name: siteName, item: site},
      {'@type': 'ListItem', position: 2, name: page.name, item: url}
    ]}
  ];
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#faf8f2">
${metadata(page, data)}
<link rel="icon" href="../mark.svg" type="image/svg+xml">
<link rel="stylesheet" href="../styles/study-guides.css">
<script src="../theme.js" data-atlas-theme></script>
</head>
<body>
<header class="guide-header">
 <a class="guide-brand" href="../">${siteName}</a>
 <nav aria-label="Study guides">${guides.map(guide =>
   `<a href="../${guide.path}"${guide.path === page.path ? ' aria-current="page"' : ''}>${guide.name}</a>`).join(' ')}</nav>
 <button id="theme-toggle" type="button" aria-pressed="false" hidden>Dark mode</button>
</header>
<main>
 <div class="guide-intro">
  <p class="guide-edition">NCERT · Classes 11 and 12</p>
  <h1>${page.heading}</h1>
  <p>${page.intro}</p>
  <a class="guide-action" href="../${page.atlas}">${page.action} →</a>
 </div>
 <nav class="guide-toc" aria-label="Contents">
  <h2>On this page</h2><ul>${entries.map(({id, title}) => `<li><a href="#${esc(id)}">${esc(title)}</a></li>`).join('')}</ul>
 </nav>
 ${entries.map(({id, title, content}) => `<article id="${esc(id)}"><h2>${esc(title)}</h2>${content}</article>`).join('\n ')}
</main>
<footer><a href="../">Interactive Atlas</a> · <a href="../privacy.html">Privacy and account data</a></footer>
</body>
</html>\n`;
}

function replaceInTemplate(html, pattern, content) {
  if (!pattern.test(html)) throw new Error('Missing SEO build marker: ' + pattern);
  return html.replace(pattern, () => content);
}

export async function writeSeoPages(output, {verification} = {}) {
  const homePath = new URL('index.html', output);
  const app = await readFile(new URL('src/app.mjs', output));
  const appVersion = createHash('sha256').update(app).digest('hex').slice(0, 12);
  let html = await readFile(homePath, 'utf8');
  html = replaceInTemplate(html, /<title>[^<]+<\/title>/, metadata(home, homeData, verification?.trim()));
  html = replaceInTemplate(html, /<!-- build:mechanism-cards -->/, mechanismLibraryMarkup({publishedOnly: true}));
  html = replaceInTemplate(html, /src="\.\/src\/app\.mjs"/, `src="./src/app.mjs?v=${appVersion}"`);
  await writeFile(homePath, html);
  const privacyPath = new URL('privacy.html', output);
  const privacy = {
    path: 'privacy.html', title: 'Privacy and Account Data | Organic Reaction Atlas',
    description: 'Learn how the Organic Reaction Atlas stores quiz progress, bookmarks and notes, and how optional sign-in and account deletion work.'
  };
  const originalPrivacy = await readFile(privacyPath, 'utf8');
  await writeFile(privacyPath, replaceInTemplate(originalPrivacy, /<title>[^<]+<\/title>/, metadata(privacy)));

  const entries = [workedRoutes.map(conversionEntry), namedExamples.map(namedEntry), published.map(mechanismEntry)];
  await Promise.all(guides.map(async (page, index) => {
    const folder = new URL(page.path, output);
    await mkdir(folder, {recursive: true});
    await writeFile(new URL('index.html', folder), guideHtml(page, entries[index]));
  }));
  const urls = [home, ...guides].map(page => `  <url><loc>${esc(site + page.path)}</loc></url>`).join('\n');
  await writeFile(new URL('sitemap.xml', output),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
  await writeFile(new URL('robots.txt', output), `User-agent: *\nAllow: /\nSitemap: ${site}sitemap.xml\n`);
}
