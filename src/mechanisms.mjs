import {mechanisms} from '../data/mechanisms.mjs';
import {mechanismText} from '../data/mechanisms/text.mjs';
import {chemical} from './format.mjs';

const preview = new URLSearchParams(location.search).get('mechanisms') === 'preview';

function card({id, approved, ncert}) {
  const {title, example, height, steps, key, beyond} = mechanismText[id];
  const image = theme => `<img class="mechanism-${theme}" src="./data/mechanisms/${id}-${theme}.webp" width="720" height="${height}" loading="lazy" alt="${chemical(title)}. ${chemical(example)}. The steps are written out below.">`;
  const list = items => items.map(([name, text]) => `<li><strong>${chemical(name)}</strong>${text ? '. ' + chemical(text) : ''}</li>`).join('');
  return `<details class="mechanism-card" data-mechanism="${id}"><summary>Mechanism · ${chemical(title)}${approved ? '' : ' <span class="mechanism-draft">Awaiting review</span>'}</summary>
    ${image('light')}${image('dark')}
    <details class="mechanism-text"><summary>Read the steps as text</summary><p>${chemical(example)}</p><ol>${list(steps)}</ol><p>${chemical(key)}</p>${beyond.length ? `<p><strong>Beyond NCERT</strong></p><ul>${beyond.map(text => `<li>${chemical(text)}</li>`).join('')}</ul>` : ''}</details>
    ${ncert ? `<small>NCERT Class XII, Unit ${ncert.chapter}, ${ncert.pages}</small>` : ''}</details>`;
}

export function mechanismMarkup(reaction) {
  return mechanisms.filter(item => (item.approved || preview) && item.reactions.includes(reaction.id)).map(card).join('');
}
