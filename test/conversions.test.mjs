import assert from 'node:assert/strict';
import test from 'node:test';
import {reactions} from '../data/reactions.mjs';
import {findRoutes, isCompatibleRoute, routeStepLimit} from '../src/conversions.mjs';

function indexByReactant(edges) {
  const adjacency = new Map();
  for (const edge of edges) {
    if (!adjacency.has(edge.from)) adjacency.set(edge.from, []);
    adjacency.get(edge.from).push(edge);
  }
  return adjacency;
}
const adjacency = indexByReactant(reactions);

test('propanone reactions carry the same molecule through each step', () => {
  const [aldol] = findRoutes('acetone', 'mesityl_oxide', {adjacency});
  assert.deepEqual(aldol.map(({to}) => to), ['diacetone_alcohol', 'mesityl_oxide']);
  for (const target of ['propanone_oxime', 'acetone_cyanohydrin']) {
    assert.equal(findRoutes('acetone', target, {adjacency})[0].length, 1);
  }
  assert.deepEqual(findRoutes('acetone', 'crotonic', {adjacency}), []);
});

test('only applies substrate-specific reactions to known compatible intermediates', () => {
  const edges = [
    {from: 'start', to: 'alkene', produces: 'unknown'},
    {from: 'start', to: 'alkene', produces: 'terminal'},
    {from: 'alkene', to: 'halo', requires: 'terminal', produces: 'primary'},
    {from: 'halo', to: 'target', requires: 'secondary'},
    {from: 'halo', to: 'target', requires: 'primary', onlyFirst: true},
    {from: 'halo', to: 'target', requires: 'primary', exclude: true},
    {from: 'halo', to: 'target', requires: 'primary'},
  ];
  assert.deepEqual(findRoutes('start', 'target', {adjacency: indexByReactant(edges)}), [[edges[1], edges[2], edges[6]]]);
  assert(!isCompatibleRoute([edges[0], edges[2], edges[6]]));
  assert(!isCompatibleRoute([edges[1], edges[2], edges[3]]));
  assert(!isCompatibleRoute([edges[1], edges[6]]));
});

test('limits search depth and favours carbon preservation for equal-length routes', () => {
  const chain = Array.from({length: routeStepLimit + 1}, (_, i) => ({from: `node-${i}`, to: `node-${i + 1}`}));
  const graph = indexByReactant(chain);
  assert.equal(findRoutes('node-0', `node-${routeStepLimit}`, {adjacency: graph})[0].length, routeStepLimit);
  assert.deepEqual(findRoutes('node-0', `node-${chain.length}`, {adjacency: graph}), []);
  const paths = [
    {from: 'a', to: 'b', carbonChange: 1}, {from: 'b', to: 'd'},
    {from: 'a', to: 'c'}, {from: 'c', to: 'd'},
  ];
  assert.deepEqual(findRoutes('a', 'd', {adjacency: indexByReactant(paths)})[0], paths.slice(2));
});
