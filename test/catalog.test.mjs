import assert from 'node:assert/strict';
import test from 'node:test';
import {compounds} from '../data/compounds.mjs';
import {reactions} from '../data/reactions.mjs';
import {chapters, chapterUrl, coverageNotes, routeExamples} from '../data/curriculum.mjs';
import {quizData} from '../data/quiz.mjs';
import {skeletalArt} from '../data/skeletal-art.mjs';
import {isCompatibleRoute} from '../src/conversions.mjs';

const compoundIds = new Set(compounds.map(compound => compound.id));

test('reaction references, chapter links, and bookmark keys are valid', () => {
  assert.equal(compoundIds.size, compounds.length);
  const bookmarks = new Set();
  for (const [index, reaction] of reactions.entries()) {
    const {id, from, to, chapter, name, reagent, note} = reaction;
    assert.equal(id, index, 'Reaction buttons use the published numeric IDs');
    assert(compoundIds.has(from), `Unknown starting compound for reaction ${id}`);
    assert(compoundIds.has(to), `Unknown product for reaction ${id}`);
    assert(chapters[chapter] && name && reagent && note, `Incomplete reaction ${id}`);
    const key = JSON.stringify([from, to, name, reagent]);
    assert(!bookmarks.has(key), `Duplicate bookmark key ${key}`);
    bookmarks.add(key);
  }
  assert.deepEqual([...new Set(reactions.flatMap(({from, to}) => [from, to]))].sort(),
    [...compoundIds].sort());
  for (const chapter of Object.keys(chapters)) {
    assert.equal(chapterUrl(chapter), `https://ncert.nic.in/textbook/pdf/lech20${chapter - 5}.pdf`);
  }
});

test('curated examples keep the same compound between adjacent steps', () => {
  const examples = [...Object.entries(routeExamples), ...coverageNotes.flatMap(({ref, points}) =>
    points.filter(point => point.steps).map(point => [ref, point.steps]))];
  assert(examples.length > 0);
  for (const [label, steps] of examples) {
    const route = steps.map(id => reactions[id]);
    assert(route.every(Boolean), `Unknown reaction in ${label}`);
    assert(isCompatibleRoute(route), `Incompatible intermediate in ${label}`);
  }
  assert.deepEqual(routeExamples['ket/croton'].map(id => reactions[id].to),
    ['diacetone_alcohol', 'mesityl_oxide']);
});

test('quiz IDs, answers, sources and linked reactions are valid', () => {
  const ids = new Set();
  for (const question of quizData.questions) {
    const {id, exam, topic, options, answer, scheme, reaction} = question;
    assert(!ids.has(id), `Duplicate quiz ID ${id}`);
    ids.add(id);
    assert(quizData.exams[exam] && quizData.topics[topic], `Invalid quiz group for ${id}`);
    assert(question.prompt && question.explanation, `Incomplete question ${id}`);
    assert.match(quizData.references[id]?.url ?? '', /^https:\/\//, `Missing source for ${id}`);
    if (options.length) assert(Object.hasOwn(options, answer), `Invalid answer for ${id}`);
    else assert(String(answer).trim(), `Missing answer for ${id}`);
    if (reaction !== undefined) assert(reactions[reaction], `Invalid linked reaction for ${id}`);
    if (scheme) assert([scheme[0], scheme[2]].every(compound => !compound || compoundIds.has(compound)),
      `Invalid compound in ${id}`);
  }
  assert.deepEqual([...ids].sort(), Object.keys(quizData.references).sort());
});

test('primary haloalkane elimination depicts the terminal product it supplies', () => {
  const reaction = reactions.find(item => item.from === 'halo' && item.to === 'alkene' && item.requires === 'primary');
  assert.equal(reaction.produces, 'terminal');
  assert.deepEqual(reaction.scheme, ['R–CH2–CH2–X', 'R–CH=CH2']);
  assert(reaction.scheme.every(formula => skeletalArt[formula]), 'Both structures have skeletal drawings');
});
