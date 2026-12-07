import {mechanisms} from '../data/mechanisms.mjs';
import {mechanismText} from '../data/mechanisms/text.mjs';
import {chapterUrl} from '../data/curriculum.mjs';
import {chemical, esc} from './format.mjs';

const preview = ['localhost', '127.0.0.1', '[::1]'].includes(globalThis.location?.hostname) &&
  new URLSearchParams(globalThis.location.search).get('mechanisms') === 'preview';

function card({id, approved, ncert, reference, scope}, label = '') {
  const {title, example, height, steps, key, beyond} = mechanismText[id];
  const image = theme => `<img class="mechanism-${theme}" src="./data/mechanisms/${esc(id)}-${theme}.webp" width="720" height="${esc(height)}" loading="lazy" alt="${chemical(title)}. ${chemical(example)}. The steps are written out below.">`;
  const list = items => items.map(([name, text]) => `<li><strong>${chemical(name)}</strong>${text ? '. ' + chemical(text) : ''}</li>`).join('');
  const citations = [
    ncert && [`NCERT ${ncert.chapter === 13 ? 'Class XI, Hydrocarbons' : 'Class XII, Unit ' + ncert.chapter}, ${ncert.pages}`, chapterUrl(ncert.chapter) + '#page=' + ncert.pdfPage],
    reference
  ].filter(Boolean);
  const sources = citations.map(([label, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`).join(' · ');
  return `<details class="mechanism-card" data-mechanism="${esc(id)}"><summary>${label ? label + ' · ' : ''}${chemical(title)}${approved ? '' : ' <span class="mechanism-draft">Awaiting review</span>'}</summary>
    ${scope ? `<p class="mechanism-scope">${chemical(scope)}</p>` : ''}
    ${image('light')}${image('dark')}
    <details class="mechanism-text"><summary>Read the steps as text</summary><p>${chemical(example)}</p><ol>${list(steps)}</ol><p>${chemical(key)}</p>${beyond.length ? `<p><strong>Beyond NCERT</strong></p><ul>${beyond.map(text => `<li>${chemical(text)}</li>`).join('')}</ul>` : ''}</details>
    ${sources ? `<small>${sources}</small>` : ''}</details>`;
}

export function mechanismMarkup(reaction) {
  return mechanisms.filter(item => item.approved || preview).map(item => {
    if (item.reactions.includes(reaction.id)) return card(item, 'Mechanism');
    if (item.relatedReactions?.includes(reaction.id)) return card(item, 'Related mechanism');
    return '';
  }).join('');
}

export function mechanismLibraryMarkup({publishedOnly = false} = {}) {
  return mechanisms.filter(item => item.approved || (!publishedOnly && preview)).map(item => card(item)).join('') ||
    '<p class="empty">No mechanisms are available yet.</p>';
}
