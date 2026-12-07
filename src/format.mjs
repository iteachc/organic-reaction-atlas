const esc = value => String(value).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const sub = '₀₁₂₃₄₅₆₇₈₉';
const chemical = value => esc(String(value).replace(/(?<=[A-Za-z)\]])(\d+)(?![\d.])/g, n=>[...n].map(d=>sub[Number(d)]).join('')));
const greekNames={α:'alpha',β:'beta',γ:'gamma',δ:'delta'};
const norm = value => String(value).toLowerCase().normalize('NFKC')
 .replace(/[αβγδ]/g,letter=>' '+greekNames[letter]+' ')
 .replace(/[^a-z0-9]+/g,' ').trim()
 .replace(/\b(?:reimmer|reimmen|riemer)\b/g,'reimer')
 .replace(/\b(?:tiemenn|tiemmen|tieman)\b/g,'tiemann')
 .replace(/\b(?:karkovnikov|markownikoff|markovnikoff)\b/g,'markovnikov');
const matches = (query, text) => {
 const haystack=norm(text);
 const compact=haystack.replace(/ /g,'');
 return norm(query).split(/\s+/).every(part=>haystack.includes(part)||compact.includes(part));
};

function formatStructure(value){
 return chemical(value).replace(/[–+]/g,bond=>bond+'<wbr>');
}

export {esc, chemical, norm, matches, formatStructure};
