// The real account UI and study bridge talked to through a local, disposable account.
import {connectAccountUI} from './account.mjs';

async function cloud(resource, value) {
  const response = await fetch(new URL(resource, new URL('../__test-account/', import.meta.url)),
    value === undefined ? undefined : {method: 'POST', body: JSON.stringify(value)});
  if (!response.ok) throw new Error('Test account service failed');
  return response.json();
}

export function startAtlasAccount(bridge) {
  connectAccountUI(bridge, {
    provider: 'google',
    onSession(callback) { callback({id: 'atlas-test-account', email: 'atlas@example.test'}); },
    account(user) {
      return {
        id: user.id,
        dispose() {},
        entries: async () => [],
        hasTesterInterest: async () => false,
        quizProgress: () => cloud('attempts'),
        quizRounds: () => cloud('rounds'),
        saveQuizAttempts: changes => cloud('attempts', changes),
        saveQuizRound: (exam, row) => cloud('rounds', {exam, ...row}),
      };
    },
  });
}
