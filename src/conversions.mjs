export const routeStepLimit = 5;
const routeResultLimit = 4;

function acceptsSubstrate(reaction, form, firstStep) {
  if (reaction.exclude || (reaction.onlyFirst && !firstStep)) return false;
  return !reaction.requires || firstStep || reaction.requires === form;
}

function productForm(reaction) {
  return reaction.produces ?? 'unknown';
}

export function isCompatibleRoute(steps) {
  if (!steps.length) return false;
  return steps.every((reaction, index) => {
    const previous = steps[index - 1];
    return (!previous || previous.to === reaction.from) &&
      acceptsSubstrate(reaction, previous && productForm(previous), index === 0);
  });
}

export function findRoutes(from, to, {adjacency, prefer = () => false}) {
  if (from === to) return [];
  const start = from + '|any';
  const queue = [start];
  const depths = new Map([[start, 0]]);
  const previous = new Map();
  const targets = [];
  let targetDepth = routeStepLimit;

  for (const key of queue) {
    const [current, form] = key.split('|');
    const depth = depths.get(key) + 1;
    if (depth > targetDepth) break;
    for (const reaction of adjacency.get(current) ?? []) {
      if (!acceptsSubstrate(reaction, form, depth === 1)) continue;
      const next = reaction.to + '|' + productForm(reaction);
      if (!depths.has(next)) {
        depths.set(next, depth);
        previous.set(next, []);
        queue.push(next);
        if (reaction.to === to) {
          targetDepth = depth;
          targets.push(next);
        }
      }
      if (depths.get(next) === depth) previous.get(next).push({key, reaction});
    }
  }

  const byPreference = (left, right) =>
    left.carbonChanges - right.carbonChanges || right.preferredSteps - left.preferredSteps;
  const ranked = new Map([[start, [{steps: [], carbonChanges: 0, preferredSteps: 0}]]]);

  function bestRoutesTo(key) {
    if (ranked.has(key)) return ranked.get(key);
    // All predecessors are a step closer to the start. Keep only the best prefixes for this state.
    const candidates = previous.get(key).flatMap(({key: parent, reaction}) =>
      bestRoutesTo(parent).map(route => ({
        steps: [...route.steps, reaction],
        carbonChanges: route.carbonChanges + Number(Boolean(reaction.carbonChange)),
        preferredSteps: route.preferredSteps + Number(prefer(reaction)),
      })),
    );
    const best = candidates.sort(byPreference).slice(0, routeResultLimit);
    ranked.set(key, best);
    return best;
  }

  return targets.flatMap(bestRoutesTo).sort(byPreference).slice(0, routeResultLimit)
    .map(route => route.steps);
}
