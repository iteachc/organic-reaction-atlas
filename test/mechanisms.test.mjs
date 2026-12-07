import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import test from 'node:test';
import {mechanisms} from '../data/mechanisms.mjs';
import {mechanismText} from '../data/mechanisms/text.mjs';
import {reactions} from '../data/reactions.mjs';

test('mechanism cards have pictures, text and valid reactions', () => {
  assert.deepEqual(mechanisms.map(({id}) => id).sort(), Object.keys(mechanismText).sort());
  const reactionIds = new Set(reactions.map(({id}) => id));
  for (const {id, approved, reactions: ids, relatedReactions = [], reference} of mechanisms) {
    assert.equal(typeof approved, 'boolean', `Set approved for ${id}`);
    const mappings = [...ids, ...relatedReactions];
    assert(mappings.length && mappings.every(reaction => reactionIds.has(reaction)), `Unknown reaction in ${id}`);
    assert.equal(new Set(mappings).size, mappings.length, `Duplicate reaction in ${id}`);
    if (reference) assert.equal(new URL(reference[1]).protocol, 'https:');
    assert(mechanismText[id].steps.length, `No text steps for ${id}`);
    for (const theme of ['light', 'dark']) {
      assert(existsSync(new URL(`../data/mechanisms/${id}-${theme}.webp`, import.meta.url)), `Missing ${theme} picture for ${id}`);
    }
  }
});

test('the public site displays approved cards under their mapped reactions', async () => {
  globalThis.location = new URL('https://thetarocks.github.io/organic-reaction-atlas/');
  try {
    const publicSite = await import('../src/mechanisms.mjs?test=public');
    for (const reaction of reactions) {
      const expected = mechanisms.filter(({approved, reactions: direct, relatedReactions}) =>
        approved && (direct.includes(reaction.id) || relatedReactions?.includes(reaction.id)));
      const markup = publicSite.mechanismMarkup(reaction);
      const actual = Array.from(markup.matchAll(/data-mechanism="([^"]+)"/g), ([, id]) => id);
      assert.deepEqual(actual, expected.map(({id}) => id), `Reaction ${reaction.id}`);
      assert(!markup.includes('mechanism-draft'));
    }
    const bromination = publicSite.mechanismMarkup({id: 3});
    assert.match(bromination, /data-mechanism="br2-addition"><summary>Mechanism/);
    assert.match(bromination, /data-mechanism="neighbouring-br"><summary>Related mechanism/);
  } finally {
    delete globalThis.location;
  }
});
