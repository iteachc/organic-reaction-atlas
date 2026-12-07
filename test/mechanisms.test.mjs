import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import test from 'node:test';
import {mechanisms} from '../data/mechanisms.mjs';
import {mechanismText} from '../data/mechanisms/text.mjs';
import {reactions} from '../data/reactions.mjs';

test('mechanism cards have pictures, text and valid reactions', () => {
  assert.deepEqual(mechanisms.map(({id}) => id).sort(), Object.keys(mechanismText).sort());
  for (const {id, approved, reactions: ids} of mechanisms) {
    assert.equal(typeof approved, 'boolean', `Set approved for ${id}`);
    assert(ids.length && ids.every(reaction => reactions[reaction]), `Unknown reaction in ${id}`);
    assert(mechanismText[id].steps.length, `No text steps for ${id}`);
    for (const theme of ['light', 'dark']) {
      assert(existsSync(new URL(`../data/mechanisms/${id}-${theme}.webp`, import.meta.url)), `Missing ${theme} picture for ${id}`);
    }
  }
});
