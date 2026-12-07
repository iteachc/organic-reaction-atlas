// One card can explain several reactions. `reactions` lists the IDs from reactions.mjs that show it.
// To publish a card, change its `approved` to true. Until then it shows only with ?mechanisms=preview in the address.
// Wording and pictures come from scripts/mechanisms/cards.cjs.
export const mechanisms = [
  {id: 'sn2', approved: false, reactions: [9, 11, 12, 15, 21, 55, 64, 163, 229, 231, 269, 271, 272, 339, 340], ncert: {chapter: 6, pages: 'pp. 171-173, 179'}},
  {id: 'sn1', approved: false, reactions: [8, 12, 13], ncert: {chapter: 6, pages: 'pp. 173-174, 179'}},
  {id: 'sn1-vs-sn2', approved: false, reactions: [11, 12, 13, 271], ncert: {chapter: 6, pages: 'pp. 171-174, 179'}},
  {id: 'e2', approved: false, reactions: [14], ncert: {chapter: 6, pages: 'pp. 179-180'}},
  {id: 'e1', approved: false, reactions: [38, 39], ncert: {chapter: 6, pages: 'pp. 179-180'}},
  {id: 'e1-vs-e2', approved: false, reactions: [14, 38, 39], ncert: {chapter: 6, pages: 'pp. 179-180'}},
  {id: 'dehydration', approved: false, reactions: [37, 38, 39, 249, 253], ncert: {chapter: 7, pages: 'pp. 208-209'}},
  {id: 'aldol', approved: false, reactions: [117, 118, 119, 120, 254, 255, 309, 351, 352], ncert: {chapter: 8, pages: 'pp. 241-242'}},
  {id: 'cannizzaro', approved: false, reactions: [121, 122], ncert: {chapter: 8, pages: 'p. 242'}},
  {id: 'reimer-tiemann', approved: false, reactions: [66], ncert: {chapter: 7, pages: 'p. 213'}},
  {id: 'br2-addition', approved: false, reactions: [3], ncert: null},
  {id: 'neighbouring-br', approved: false, reactions: [3], ncert: null},
];
