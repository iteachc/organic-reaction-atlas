import {config} from './config.mjs';
import {createAtlasService} from './service.mjs?v=quiz-sync-1';

const testingIntentKey = 'atlas-testing-after-sign-in';

function rememberTestingIntent(testing) {
  try {
    if (testing) sessionStorage.setItem(testingIntentKey, '1');
    else sessionStorage.removeItem(testingIntentKey);
  } catch { /* Sign-in still works when session storage is unavailable. */ }
}

function takeTestingIntent(isCallback) {
  if (!isCallback) return false;
  try {
    const testing = sessionStorage.getItem(testingIntentKey) === '1';
    rememberTestingIntent(false);
    return testing;
  } catch {
    return false;
  }
}

export async function startAtlasAccount(bridge) {
  if (!config?.enabled || !config.url || !config.publishableKey) {
    document.querySelector('#account-testing').hidden = true;
    return;
  }
  const authParams = new URLSearchParams(location.search);
  const signInError = authParams.has('error');
  const {createClient} = await import('./supabase-client.mjs');
  const returningToTesting = takeTestingIntent(signInError || authParams.has('code'));
  const supabase = createClient(config.url, config.publishableKey, {auth: {flowType: 'pkce'}});
  connectAccountUI(bridge, createAtlasService(supabase, config.provider), {signInError, returningToTesting});
}

export function connectAccountUI(bridge, service, {signInError = false, returningToTesting = false} = {}) {
  const ui = Object.fromEntries([...document.querySelectorAll('[id^="account-"]')].map(el => [el.id, el]));
  const panel = ui['account-dialog'];
  const open = ui['account-open'];
  const authForm = ui['account-auth'];
  const sessionPanel = ui['account-session'];
  const codeField = ui['account-code-field'];
  const email = ui['account-email'];
  const code = ui['account-code'];
  const submit = ui['account-submit'];
  const interest = ui['account-interest'];
  const accountActions = ui['account-actions'];
  const sync = ui['account-import'];
  const retry = ui['account-retry'];
  const status = ui['account-status'];
  let session;
  let pendingEmail;
  let busy = false;
  let testing = false;
  let loadVersion = 0;

  function update() {
    open.hidden = false;
    open.textContent = session ? 'Account' : 'Sign in to sync';
    if (ui['account-review']) ui['account-review'].hidden = false;
    ui['account-testing'].hidden = false;
    ui['account-title'].textContent = testing ? 'Sign up for Atlas testing' : 'Sync your Atlas';
    const testingIntro = session ? 'Choose whether to receive invitations to test new Atlas features.'
      : 'Sign in to choose whether to receive testing invitations.';
    ui['account-intro'].textContent = testing
      ? testingIntro
      : 'Sync your notes, bookmarks, pictures, and quiz progress across devices.';
    ui['account-import-options'].hidden = testing;
    authForm.hidden = Boolean(session) || service.provider === 'google';
    ui['account-google'].hidden = Boolean(session) || service.provider !== 'google';
    ui['account-google'].disabled = busy;
    sessionPanel.hidden = !session;
    codeField.hidden = !pendingEmail;
    code.disabled = !pendingEmail || busy;
    code.required = Boolean(pendingEmail);
    email.readOnly = Boolean(pendingEmail) || busy;
    submit.disabled = busy;
    submit.textContent = pendingEmail ? 'Verify code' : 'Email me a sign-in code';
    ui['account-change-email'].hidden = !pendingEmail;
    ui['account-change-email'].disabled = busy;
    for (const control of [sync, interest, retry, ui['account-sign-out']]) control.disabled = busy;
  }
  function focusTestingOption() {
    if (testing && panel.open && session && !accountActions.hidden && !busy) {
      interest.focus({preventScroll: true});
    }
  }
  function openAccount(testingMode = false) {
    if (testing !== testingMode && !busy && retry.hidden) status.textContent = '';
    testing = testingMode;
    update();
    if (!panel.open) panel.showModal();
    if (session) focusTestingOption();
    else if (service.provider === 'google') ui['account-google'].focus();
    else if (!pendingEmail) email.focus();
  }
  async function action(callback, errorMessage) {
    if (busy) return;
    busy = true;
    status.textContent = '';
    update();
    try {
      await callback();
    } catch {
      status.textContent = errorMessage;
    } finally {
      busy = false;
      update();
    }
  }
  async function loadAccount(user) {
    if ((user?.id ?? null) === (session?.id ?? null)) return;
    const version = ++loadVersion;
    session = user;
    pendingEmail = undefined;
    ui['account-current-email'].textContent = user?.email || '';
    ui['account-storage'].textContent = user ? 'Notes and bookmarks sync to your account.' :
      'Saved in this browser. Sign in to sync across devices.';
    interest.checked = false;
    retry.hidden = true;
    accountActions.hidden = true;
    update();
    if (!user) {
      await bridge.switchAccount(null);
      status.textContent = '';
      return;
    }
    const account = service.account(user, () => bridge.scheduleRefresh(), () => bridge.scheduleQuizRefresh());
    status.textContent = 'Loading your account…';
    try {
      await bridge.switchAccount(account);
      if (version !== loadVersion) return;
      interest.checked = await account.hasTesterInterest();
      if (version !== loadVersion) return;
      accountActions.hidden = false;
      status.textContent = '';
    } catch {
      if (version !== loadVersion) return;
      retry.hidden = false;
      status.textContent = 'Could not load your account. Try again.';
    }
    update();
    focusTestingOption();
  }
  open.addEventListener('click', () => openAccount());
  ui['account-review'].addEventListener('click', () => openAccount());
  ui['account-testing'].addEventListener('click', () => openAccount(true));
  ui['account-testing'].disabled = false;
  ui['account-google'].addEventListener('click', () => {
    void action(async () => {
      await bridge.finishDrafts();
      rememberTestingIntent(testing);
      try {
        await service.signInWithGoogle();
      } catch (error) {
        rememberTestingIntent(false);
        throw error;
      }
    }, 'Could not start Google sign-in. Try again.');
  });
  ui['account-close'].addEventListener('click', () => panel.close());
  authForm.addEventListener('submit', event => {
    event.preventDefault();
    if (pendingEmail) {
      void action(async () => {
        await service.verifyCode(pendingEmail, code.value.trim());
        code.value = '';
      }, 'That code could not be verified. Check it or request a new one.');
    } else {
      void action(async () => {
        pendingEmail = email.value.trim();
        try {
          await service.sendCode(pendingEmail);
        } catch (error) {
          pendingEmail = undefined;
          throw error;
        }
        status.textContent = 'Check your email for a one-time code.';
      }, 'A sign-in code could not be sent. Try again in a moment.').then(() => {
        if (pendingEmail) code.focus();
      });
    }
  });
  ui['account-change-email'].addEventListener('click', () => {
    pendingEmail = undefined;
    code.value = '';
    status.textContent = '';
    update();
    email.focus();
  });
  ui['account-sign-out'].addEventListener('click', () => {
    void action(async () => {
      await bridge.finishDrafts();
      await service.signOut();
    }, 'Your changes could not finish syncing. Please try again.');
  });
  retry.addEventListener('click', () => {
    const user = session;
    session = null;
    void loadAccount(user);
  });
  sync.addEventListener('click', () => {
    void action(async () => {
      status.textContent = 'Copying your browser notes and bookmarks…';
      const copied = await bridge.importGuest();
      status.textContent = copied ? 'Copied your browser entries. Existing account notes and pictures were kept.' :
        'There are no browser entries to copy.';
    }, 'Could not finish copying. You can retry without replacing your account notes.');
  });
  interest.addEventListener('change', () => {
    const state = interest.checked;
    void action(async () => {
      try {
        await bridge.setTesterInterest(state);
      } catch (error) {
        interest.checked = !state;
        throw error;
      }
      status.textContent = state ? 'You’re on the testing list.' : 'You’re off the testing list.';
    }, 'Could not update your testing preference. Try again.');
  });
  service.onSession(user => void loadAccount(user));
  update();
  if (returningToTesting || signInError) openAccount(returningToTesting);
  if (signInError) {
    const url = new URL(location.href);
    for (const name of ['error', 'error_code', 'error_description']) url.searchParams.delete(name);
    history.replaceState(history.state, '', url);
    status.textContent = 'Google sign-in did not finish. You can try again or continue as a guest.';
  }
}
