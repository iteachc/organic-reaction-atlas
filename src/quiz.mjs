import {chapterUrl} from '../data/curriculum.mjs';
import {quizData} from '../data/quiz.mjs';
import {chemical, esc, formatStructure, norm} from './format.mjs';

export function initializeQuiz({ui, byId, atlasToolbar, structureImage, reactionSource, syncViewURL}) {
  const round = ui['quiz-round'];
  const topic = ui['quiz-topic'];
  const mode = ui['quiz-mode'];
  const pool = ui['quiz-pool'];
  const quizTitle = id => quizData.topics[id];
  const questionById = new Map(quizData.questions.map(question => [question.id, question]));
  const storagePrefix = 'atlas-quiz-v1:';
  const scope = owner => storagePrefix + (owner ? 'account:' + owner + ':' : '');
  const attemptKey = (id, owner = cloudAccount?.id) => scope(owner) + 'attempt:' + id;
  const roundKey = (exam, owner = cloudAccount?.id) => scope(owner) + 'round:' + exam;
  const pendingPrefix = owner => scope(owner) + 'pending:';
  const guestClaim = storagePrefix + 'guest-import';
  const sessions = new Map();
  const attempts = new Map();
  const memoryStorage = new Map();
  let cloudAccount;
  let syncTask;
  let syncTimer;
  let refreshQueued = false;
  let storageUnavailable = false;
  let exam;
  let view = 'practice';
  let questions = [];
  let position = 0;
  let results = [];
  let review = false;
  let pending = null;

  function readSaved(key) {
    if (memoryStorage.has(key)) return memoryStorage.get(key);
    try {
      return JSON.parse(localStorage.getItem(key));
    } catch {
      return null;
    }
  }

  function save(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      memoryStorage.delete(key);
    } catch {
      memoryStorage.set(key, value);
      storageUnavailable = true;
      if (!cloudAccount) setSyncStatus('Progress will last while this page is open.');
    }
  }

  function forget(key) {
    memoryStorage.delete(key);
    try { localStorage.removeItem(key); } catch { /* This key was kept in memory. */ }
  }

  function savedKeys(prefix) {
    const keys = new Set(memoryStorage.keys());
    try {
      for (let index = 0; index < localStorage.length; index++) keys.add(localStorage.key(index));
    } catch { /* Continue with the in-memory copy. */ }
    return [...keys].filter(key => key?.startsWith(prefix));
  }

  function loadAttempt(id, owner = cloudAccount?.id) {
    const entry = readSaved(attemptKey(id, owner));
    return entry && typeof entry.answer === 'string' && typeof entry.correct === 'boolean'
      && Number.isInteger(entry.count) && entry.count > 0 && Number.isFinite(entry.updatedAt)
      && (entry.lastMiss === null || typeof entry.lastMiss === 'string') ? entry : null;
  }

  function saveRound() {
    const state = {
      ids: questions.map(question => question.id), position, review, pending,
      results: results.map(({answer, correct}) => ({answer, correct})),
      topic: topic.value, mode: mode.value
    };
    const key = roundKey(exam);
    const previous = readSaved(key);
    save(key, {state, updatedAt: Math.max(Date.now(), (previous?.updatedAt ?? 0) + 1),
      version: crypto.randomUUID(), queued: Boolean(cloudAccount)});
    scheduleSync();
  }

  function loadRound() {
    const record = readSaved(roundKey(exam));
    const saved = record?.state ?? record;
    if (!Array.isArray(saved?.ids) || !Array.isArray(saved.results)) return;
    const deck = saved.ids.map(id => questionById.get(id));
    if (!deck.length || deck.some(question => question?.exam !== exam)) return;
    if (!Number.isInteger(saved.position) || saved.position < 0 || saved.position > deck.length
      || saved.results.length < saved.position || saved.results.length > Math.min(deck.length, saved.position + 1)
      || saved.results.some(result => typeof result?.answer !== 'string' || typeof result.correct !== 'boolean')) return;
    return {...saved, questions: deck, results: saved.results.map((result, index) => ({...result, question: deck[index]}))};
  }

  function newer(entry, previous) {
    return !previous || entry.updatedAt > previous.updatedAt
      || (entry.updatedAt === previous.updatedAt && entry.version > (previous.version ?? ''));
  }

  function combineAttempt(previous, event) {
    const isLatest = newer(event, previous);
    return {
      ...(isLatest ? event : previous), count: (previous?.count ?? 0) + event.count,
      lastMiss: isLatest ? event.lastMiss ?? previous?.lastMiss ?? null : previous.lastMiss ?? event.lastMiss
    };
  }

  function grade(question, answer, correct) {
    results.push({question, answer, correct});
    pending = null;
    saveRound();
    const previous = loadAttempt(question.id) || attempts.get(question.id);
    const event = {id: question.id, answer, correct, count: 1,
      updatedAt: Math.max(Date.now(), (previous?.updatedAt ?? 0) + 1),
      lastMiss: correct ? null : answer, version: crypto.randomUUID()};
    if (cloudAccount) save(pendingPrefix(cloudAccount.id) + event.version, event);
    const entry = combineAttempt(previous, event);
    attempts.set(question.id, entry);
    save(attemptKey(question.id), entry);
    renderHistory();
  }

  function setSyncStatus(message, retry = false) {
    ui['quiz-storage-note'].textContent = message;
    ui['quiz-sync-retry'].hidden = !retry;
  }

  function guestProgress(owner) {
    const claim = readSaved(guestClaim) || {owner, attempts: {}, rounds: {}};
    if (claim.owner !== owner) return;
    const entries = [...questionById.keys()].map(id => [id, loadAttempt(id, null)])
      .filter(([id, entry]) => entry && entry.count > (claim.attempts[id]?.count ?? 0));
    const guestRounds = Object.keys(quizData.exams).map(exam => [exam, readSaved(roundKey(exam, null))])
      .filter(([exam, record]) => record && claim.rounds[exam] !== (record.version ?? 'legacy'));
    if (!entries.length && !guestRounds.length) return;
    for (const [id, entry] of entries) {
      const previous = claim.attempts[id];
      const event = {...entry, id, version: crypto.randomUUID(), count: entry.count - (previous?.count ?? 0),
        lastMiss: entry.correct && previous?.lastMiss === entry.lastMiss ? null : entry.lastMiss};
      save(pendingPrefix(owner) + event.version, event);
      const key = attemptKey(id, owner);
      save(key, combineAttempt(loadAttempt(id, owner), event));
      claim.attempts[id] = {count: entry.count, lastMiss: entry.lastMiss};
    }
    for (const [exam, record] of guestRounds) {
      const key = roundKey(exam, owner);
      // Legacy rounds had no edit timestamp. Use them only if the account has no newer round.
      const migrated = record.state ? {...record, queued: true} :
        {state: record, updatedAt: 1, version: crypto.randomUUID(), queued: true};
      if (newer(migrated, readSaved(key))) save(key, migrated);
      claim.rounds[exam] = record.version ?? 'legacy';
    }
    save(guestClaim, claim);
  }

  async function syncAccount(account) {
    const owner = account.id;
    const prefix = pendingPrefix(owner);
    const pendingKeys = savedKeys(prefix);
    const changes = pendingKeys.map(readSaved).filter(Boolean);
    const rounds = Object.keys(quizData.exams).map(exam => [exam, readSaved(roundKey(exam, owner))])
      .filter(([, row]) => row?.queued);
    await account.saveQuizAttempts(changes);
    for (const key of pendingKeys) forget(key);
    await Promise.all(rounds.map(async ([exam, row]) => {
      await account.saveQuizRound(exam, row);
      const key = roundKey(exam, owner);
      if (readSaved(key)?.version === row.version) save(key, {...row, queued: false});
    }));
    const [progress, cloudRounds] = await Promise.all([account.quizProgress(), account.quizRounds()]);
    if (cloudAccount !== account) return;
    const merged = new Map(progress.map(entry => [entry.id, entry]));
    for (const key of savedKeys(prefix)) {
      const event = readSaved(key);
      if (event) merged.set(event.id, combineAttempt(merged.get(event.id), event));
    }
    for (const id of questionById.keys()) {
      const key = attemptKey(id, owner);
      if (merged.has(id)) save(key, merged.get(id));
      else forget(key);
    }
    for (const entry of cloudRounds) {
      if (!Object.hasOwn(quizData.exams, entry.exam) || !entry.state?.ids) continue;
      const key = roundKey(entry.exam, owner);
      if (!newer(entry, readSaved(key))) continue;
      // Keep a student's unsent answer intact. The newer round can load on the next refresh.
      if (entry.exam === exam && document.activeElement?.closest('#quiz-answer')) continue;
      save(key, entry);
      sessions.delete(entry.exam);
      if (entry.exam === exam) restoreRound(loadRound());
    }
    refreshAttempts();
    renderHistory();
    setSyncStatus('Quiz progress is synced to your account.');
  }

  function syncNow() {
    if (!cloudAccount) return Promise.resolve();
    if (syncTask?.account === cloudAccount) return syncTask.promise;
    clearTimeout(syncTimer);
    const account = cloudAccount;
    setSyncStatus('Syncing quiz progress…');
    const promise = syncAccount(account).catch(error => {
      if (cloudAccount === account) setSyncStatus(storageUnavailable ?
        'Quiz sync is paused. Progress will last while this page is open.' :
        'Quiz sync is paused. Progress is saved in this browser.', true);
      throw error;
    }).finally(() => {
      if (syncTask?.promise !== promise) return;
      syncTask = null;
      if (refreshQueued) {
        refreshQueued = false;
        scheduleSync();
      }
    });
    syncTask = {account, promise};
    return promise;
  }

  function scheduleSync() {
    if (!cloudAccount) return;
    if (syncTask?.account === cloudAccount) {
      refreshQueued = true;
      return;
    }
    clearTimeout(syncTimer);
    syncTimer = setTimeout(() => void syncNow().catch(() => {}), 180);
  }

  function available() {
    return quizData.questions.filter(question => {
      if (question.exam !== exam || (topic.value && topic.value !== question.topic)) return false;
      if (mode.value === 'extension') return question.extension;
      return mode.value === 'all' || question.edgeCase;
    });
  }

  function shuffle(values) {
    const shuffled = [...values];
    for (let index = shuffled.length - 1; index > 0; index--) {
      const other = Math.floor(Math.random() * (index + 1));
      [shuffled[index], shuffled[other]] = [shuffled[other], shuffled[index]];
    }
    return shuffled;
  }

  function start(selected, isReview = false) {
    if (!selected.length) return;
    questions = selected;
    position = 0;
    results = [];
    review = isReview;
    pending = null;
    round.hidden = false;
    saveRound();
    renderQuestion();
  }

  function focusQuestion() {
    const heading = round.querySelector('.quiz-prompt');
    const bounds = heading.getBoundingClientRect();
    if (bounds.top < atlasToolbar.getBoundingClientRect().bottom || bounds.bottom > window.innerHeight - 25) {
      heading.scrollIntoView({block: 'start', behavior: 'instant'});
    }
    heading.focus({preventScroll: true});
  }

  function molecule(id) {
    const group = byId[id];
    if (!group) return '<span class="quiz-molecule" aria-label="Unknown compound">?</span>';
    return `<span class="quiz-molecule">${structureImage(group, group.structure, true)}<strong>${esc(group.name)}</strong><span class="formula">${formatStructure(group.structure)}</span></span>`;
  }

  function scheme(question) {
    if (!question.scheme) return '';
    const [left, reagent, right] = question.scheme;
    return `<div class="quiz-scheme" role="group" aria-label="Conversion given in the question">${molecule(left)}<div class="quiz-arrow-label"><span>${chemical(reagent)}</span><span aria-hidden="true">⟶</span></div>${molecule(right)}</div>`;
  }

  function referenceLinks(question) {
    const source = quizData.references[question.id];
    const links = [`<a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer">${esc(source.kind || 'Related PYQ')} · ${esc(source.label)} ↗</a>`];
    if (source?.paper) links.push(`<a href="${esc(source.paper)}" target="_blank" rel="noopener noreferrer">NTA paper ↗</a>`);
    if (question.chapter) {
      const [chapter, page] = question.chapter.split('#');
      const url = chapter === '13' ? reactionSource({class11: true}) : chapterUrl(Number(chapter));
      links.push(`<a href="${url}${page ? `#page=${page}` : ''}" target="_blank" rel="noopener noreferrer">NCERT background · ${chapter === '13' ? 'Hydrocarbons' : 'Ch. ' + chapter} ↗</a>`);
    }
    return `<div class="quiz-references">${links.join('')}</div>`;
  }

  function renderQuestion(moveFocus = true) {
    const question = questions[position];
    const source = quizData.references[question.id];
    let response;
    if (question.options.length) {
      response = `<fieldset class="quiz-options" aria-labelledby="quiz-question">${shuffle(question.options.map((choice, index) => ({choice, index}))).map(({choice, index}) => `<label class="quiz-option"><input type="radio" name="answer" required value="${index}"><span>${chemical(choice)}</span></label>`).join('')}</fieldset>`;
    } else if (question.written) {
      response = '<label class="quiz-written">Your answer<textarea name="answer" rows="3" maxlength="4000" required placeholder="Include reagents and conditions."></textarea></label>';
    } else {
      response = '<label class="quiz-number">Your answer <input type="number" required step="1" min="0" inputmode="numeric" name="answer"></label>';
    }
    round.innerHTML = `<article class="quiz-card">
      <div class="quiz-progress quiz-meta"><span>${review ? 'Retry · ' : ''}Question ${position + 1} of ${questions.length}</span><span>${esc(quizTitle(question.topic))}${question.extension ? ' · JEE extension' : question.edgeCase ? ' · Edge case' : ''}</span></div>
      <h3 class="quiz-prompt" id="quiz-question" tabindex="-1">${chemical(question.prompt)}</h3>
      <p class="quiz-meta quiz-source-line">${esc(source.kind || 'Related PYQ')} · ${esc(source.label)}</p>
      ${scheme(question)}
      <form id="quiz-answer">${response}<div class="quiz-actions"><button type="submit" class="primary">${question.written ? 'Show model answer' : 'Check answer'}</button></div></form>
      <div id="quiz-feedback" class="quiz-feedback" hidden></div>
      <div class="quiz-actions"><button type="button" class="primary" id="quiz-next" hidden>${position + 1 === questions.length ? 'See results' : 'Next question'}</button></div>
    </article>`;
    const form = round.querySelector('#quiz-answer');
    form.addEventListener('submit', event => {
      event.preventDefault();
      const value = new FormData(form).get('answer')?.trim();
      if (!value || results[position] || pending !== null) return;
      const answer = question.options.length ? question.options[Number(value)] : value;
      if (answer === undefined) return;
      if (question.written) {
        pending = answer;
        saveRound();
      } else {
        grade(question, answer, Number(value) === question.answer);
      }
      renderFeedback(question, answer, results[position]?.correct, true);
    });
    round.querySelector('#quiz-next').addEventListener('click', () => {
      position++;
      saveRound();
      if (position === questions.length) renderResults();
      else renderQuestion();
    });
    const savedAnswer = results[position]?.answer ?? pending;
    if (savedAnswer !== null) renderFeedback(question, savedAnswer, results[position]?.correct);
    if (moveFocus) focusQuestion();
  }

  function renderFeedback(question, answer, correct, moveFocus = false) {
    const form = round.querySelector('#quiz-answer');
    const feedback = round.querySelector('#quiz-feedback');
    const next = round.querySelector('#quiz-next');
    if (question.options.length) {
      for (const input of form.querySelectorAll('input')) {
        const label = input.closest('label');
        input.checked = question.options[Number(input.value)] === answer;
        input.disabled = true;
        if (Number(input.value) === question.answer) {
          label.dataset.quizCorrect = '';
          label.lastElementChild.insertAdjacentHTML('beforeend', '<small class="quiz-answer-mark">Correct answer</small>');
        } else if (input.checked) {
          label.lastElementChild.insertAdjacentHTML('beforeend', '<small class="quiz-answer-mark">Your answer</small>');
        }
      }
    } else {
      form.elements.answer.value = answer;
      form.elements.answer.readOnly = true;
    }
    form.querySelector('.quiz-actions').hidden = true;
    const solution = question.options.length ? question.options[question.answer] : String(question.answer);
    feedback.innerHTML = `<h4 class="quiz-prompt" tabindex="-1">${question.written ? 'Model answer' : correct ? 'Correct' : 'Answer'}</h4><p class="quiz-solution">${chemical(solution)}</p>
      <p>${chemical(question.explanation)}</p>${question.edge ? `<p class="quiz-exception"><strong>Watch for</strong> ${chemical(question.edge)}</p>` : ''}${referenceLinks(question)}${question.reaction === undefined ? '' : `<div class="quiz-actions"><button type="button" class="more" data-reaction="${question.reaction}">Open reaction in Atlas</button></div>`}`;
    feedback.hidden = false;
    next.hidden = correct === undefined;
    if (question.written && correct === undefined) {
      feedback.insertAdjacentHTML('beforeend', '<div class="quiz-actions" id="quiz-self-check"><button class="more" type="button" value="yes">I got it</button><button class="more" type="button" value="no">Review this one</button></div>');
      const selfCheck = feedback.querySelector('#quiz-self-check');
      selfCheck.addEventListener('click', event => {
        const button = event.target.closest('button');
        if (!button || results[position]) return;
        grade(question, answer, button.value === 'yes');
        selfCheck.hidden = true;
        next.hidden = false;
        next.focus();
      });
    }
    if (moveFocus) feedback.querySelector('h4').focus();
  }

  function reviewQuestions(selected) {
    showMode('practice', true);
    start(selected, true);
  }

  function renderResults(moveFocus = true) {
    const missed = results.filter(result => !result.correct).map(result => result.question);
    round.innerHTML = `<article class="quiz-card">
      <h3 class="quiz-prompt" tabindex="-1">${questions.length - missed.length} of ${questions.length} correct</h3>
      ${missed.length ? `<p>Revisit these conversions</p><ul class="quiz-missed">${missed.map(question => `<li>${esc(question.title)}</li>`).join('')}</ul>` : '<p>You got every question in this round.</p>'}
      <div class="quiz-actions">${missed.length ? '<button type="button" class="primary" id="quiz-retry">Retry missed questions</button>' : ''}<button type="button" class="more" id="quiz-again">New round</button></div>
    </article>`;
    round.querySelector('#quiz-retry')?.addEventListener('click', () => start(shuffle(missed), true));
    round.querySelector('#quiz-again').addEventListener('click', () => ui['quiz-settings'].requestSubmit());
    if (moveFocus) focusQuestion();
  }

  function updatePool() {
    const total = available().length;
    pool.textContent = total ? `${total} available · ${Math.min(total, 10)} per round` : 'No questions match these filters.';
    ui['quiz-start'].disabled = !total;
  }

  function examAttempts() {
    return [...attempts].filter(([id]) => questionById.get(id).exam === exam)
      .sort(([, a], [, b]) => b.updatedAt - a.updatedAt);
  }

  function renderHistory() {
    const history = examAttempts();
    const missed = history.filter(([, entry]) => !entry.correct);
    ui['quiz-missed-tab'].textContent = missed.length ? `Missed questions (${missed.length})` : 'Missed questions';
    ui['quiz-history-summary'].textContent = `${history.length} attempted · ${missed.length} to retry`;
    ui['quiz-history-title'].textContent = `Attempt history (${history.length})`;
    ui['quiz-retry-saved'].hidden = !missed.length;
    ui['quiz-history'].hidden = !history.length;
    ui['quiz-missed-list'].innerHTML = missed.length ? missed.map(([id]) => `<li>
      <div><strong>${esc(questionById.get(id).title)}</strong><small>${esc(quizTitle(questionById.get(id).topic))}</small></div>
      <button type="button" class="more" data-quiz-retry="${esc(id)}" aria-label="Retry ${esc(questionById.get(id).title)}">Retry</button>
    </li>`).join('') : '';
    ui['quiz-missed-empty'].hidden = Boolean(missed.length);
    ui['quiz-missed-empty'].textContent = history.length ? 'You’ve cleared your missed questions.' : 'Questions you miss will appear here.';
    ui['quiz-history-list'].innerHTML = history.map(([id, entry]) => `<li>
      <details><summary>${esc(questionById.get(id).title)} <small>${entry.correct ? (entry.lastMiss !== null ? 'Corrected' : 'Correct') : 'To retry'} · ${entry.count} ${entry.count === 1 ? 'attempt' : 'attempts'}</small></summary>
      <p><strong>Latest answer</strong> ${chemical(entry.answer)}</p>
      ${entry.correct && entry.lastMiss !== null ? `<p><strong>Last missed answer</strong> ${chemical(entry.lastMiss)}</p>` : ''}
      </details>
    </li>`).join('');
  }

  function renderGuide() {
    const query = norm(ui['quiz-guide-search'].value);
    const selectedTopic = ui['quiz-guide-topic'].value;
    const exceptions = quizData.questions.filter(question => question.exam === exam && question.edgeCase
      && (!selectedTopic || selectedTopic === question.topic)
      && norm([question.title, question.edge, question.explanation, quizTitle(question.topic),
        question.extension ? 'JEE extension' : ''].join(' ')).includes(query));
    ui['quiz-guide-results'].innerHTML = exceptions.length ? exceptions.map(question => `<details class="quiz-guide-card">
      <summary>${esc(question.title)}${question.extension ? ' <small>JEE extension</small>' : ''}</summary><p>${chemical(question.edge)}</p>${referenceLinks(question)}
      <button type="button" class="more" data-quiz-question="${esc(question.id)}">Practise this reaction</button></details>`).join('') : '<p class="empty">No exceptions match that search.</p>';
  }

  function showMode(next, updateURL = false) {
    view = next;
    ui['view-quiz'].dataset.quizMode = view;
    for (const button of ui['view-quiz'].querySelectorAll('[data-quiz-mode]')) {
      const name = button.dataset.quizMode;
      button.setAttribute('aria-pressed', String(name === view));
      ui['quiz-' + name].hidden = name !== view;
    }
    if (updateURL) syncViewURL('quiz');
  }

  function renderSources() {
    ui['quiz-source-title'].textContent = {
      jee: 'PYQ coverage and sources', cbse: 'CBSE papers and marking references', bitsat: 'BITSAT syllabus and source notes'
    }[exam];
    const {years, summary, method, patterns, links} = exam === 'jee' ? quizData.audit : quizData.examSources[exam];
    ui['quiz-source-body'].innerHTML = `<p>${esc(summary)}</p><p>${esc(method)}</p>${years ? `
      <p><strong>Common patterns in the archive</strong> ${esc(patterns)}</p>
      <table class="quiz-coverage-table"><thead><tr><th scope="col">Year</th><th scope="col">Papers screened</th><th scope="col">Chemistry items</th><th scope="col">Reaction candidates</th></tr></thead>
      <tbody>${years.map(([year, papers, total, candidates]) => `<tr><th scope="row">${year}</th><td>${papers}</td><td>${total}</td><td>${candidates}</td></tr>`).join('')}</tbody></table>` : ''}
      <div class="quiz-references">${links.map(([label, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`).join('')}</div>`;
  }

  function selectExam(next) {
    if (!Object.hasOwn(quizData.exams, next)) next = 'jee';
    if (next === exam) return;
    if (exam) sessions.set(exam, {questions, position, results, review, pending, nodes: [...round.childNodes],
      topic: topic.value, mode: mode.value});
    exam = next;
    const saved = sessions.get(exam) || loadRound();
    ui['view-quiz'].dataset.exam = exam;
    ui['quiz-intro'].textContent = quizData.exams[exam];
    for (const button of ui['view-quiz'].querySelectorAll('[data-quiz-exam]')) {
      button.setAttribute('aria-pressed', String(button.dataset.quizExam === exam));
    }
    const examTopics = new Set(quizData.questions.filter(question => question.exam === exam).map(question => question.topic));
    topic.innerHTML = '<option value="">All topics</option>' + Object.entries(quizData.topics)
      .filter(([id]) => examTopics.has(id)).map(([id, label]) => `<option value="${esc(id)}">${esc(label)}</option>`).join('');
    ui['quiz-guide-topic'].innerHTML = topic.innerHTML;
    ui['quiz-guide-search'].value = '';
    mode.querySelector('[value="extension"]').hidden = exam !== 'jee';
    restoreRound(saved);
    showMode(view === 'missed' ? 'missed' : 'practice');
    renderHistory();
    renderGuide();
    renderSources();
  }

  function restoreRound(saved) {
    questions = saved?.questions ?? [];
    position = saved?.position ?? 0;
    results = saved?.results ?? [];
    review = saved?.review ?? false;
    pending = typeof saved?.pending === 'string' && questions[position]?.written
      && !results[position] ? saved.pending : null;
    round.replaceChildren(...(saved?.nodes ?? []));
    round.hidden = !questions.length;
    topic.value = saved?.topic ?? '';
    mode.value = saved?.mode ?? 'all';
    if (questions.length && !saved?.nodes) {
      if (position === questions.length) renderResults(false);
      else renderQuestion(false);
    }
    updatePool();
  }

  ui['quiz-settings'].addEventListener('submit', event => {
    event.preventDefault();
    start(shuffle(available()).slice(0, 10));
  });
  for (const select of [topic, mode]) select.addEventListener('change', () => {
    updatePool();
    if (questions.length) saveRound();
  });
  ui['quiz-retry-saved'].addEventListener('click', () => reviewQuestions(
    examAttempts().filter(([, entry]) => !entry.correct).slice(0, 10).map(([id]) => questionById.get(id))
  ));
  ui['quiz-sync-retry'].addEventListener('click', () => void syncNow().catch(() => {}));
  ui['quiz-guide-search'].addEventListener('input', renderGuide);
  ui['quiz-guide-topic'].addEventListener('change', renderGuide);
  ui['view-quiz'].addEventListener('click', event => {
    const examButton = event.target.closest('[data-quiz-exam]');
    if (examButton) {
      selectExam(examButton.dataset.quizExam);
      syncViewURL('quiz');
    }
    const toggle = event.target.closest('[data-quiz-mode]');
    if (toggle) showMode(toggle.dataset.quizMode, true);
    const retry = event.target.closest('[data-quiz-retry]');
    if (retry) reviewQuestions([questionById.get(retry.dataset.quizRetry)]);
    const example = event.target.closest('[data-quiz-question]');
    if (example) {
      showMode('practice', true);
      start([questionById.get(example.dataset.quizQuestion)]);
    }
  });
  function refreshAttempts() {
    for (const id of questionById.keys()) {
      const saved = loadAttempt(id);
      if (saved) attempts.set(id, saved);
      else attempts.delete(id);
    }
  }

  window.addEventListener('storage', event => {
    if (event.key === null || event.key.startsWith(scope(cloudAccount?.id) + 'attempt:')) {
      refreshAttempts();
      renderHistory();
    }
  });
  window.addEventListener('focus', scheduleSync);
  window.addEventListener('online', scheduleSync);
  document.addEventListener('atlas-quiz-restore', event => {
    selectExam(event.detail.exam);
    showMode(event.detail.view === 'missed' ? 'missed' : 'practice');
  });
  refreshAttempts();
  selectExam('jee');
  return {
    switchAccount(account) {
      if (cloudAccount === account || (!cloudAccount && !account)) return;
      const previousOwner = cloudAccount?.id;
      clearTimeout(syncTimer);
      refreshQueued = false;
      cloudAccount = account;
      if (account) guestProgress(account.id);
      if (previousOwner !== account?.id) {
        const selected = exam;
        sessions.clear();
        exam = undefined;
        refreshAttempts();
        selectExam(selected);
      }
      setSyncStatus(account ? 'Syncing quiz progress…' : storageUnavailable ?
        'Progress will last while this page is open.' : 'Progress is saved in this browser. Sign in to sync across devices.');
      if (account) void syncNow().catch(() => {});
    },
    scheduleSync,
    async finish() {
      const account = cloudAccount;
      if (!account) return;
      await syncNow();
      while (cloudAccount === account && (savedKeys(pendingPrefix(account.id)).length
        || Object.keys(quizData.exams).some(exam => readSaved(roundKey(exam))?.queued))) await syncNow();
    }
  };
}
