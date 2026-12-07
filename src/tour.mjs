import {chapters} from '../data/curriculum.mjs';

export function initializeTour({switchView, measureToolbar, syncViewURL}) {
  const dialog = document.querySelector('#tour-dialog');
  const guide = document.querySelector('#tour-guide');
  const title = document.querySelector('#tour-step-title');
  const description = document.querySelector('#tour-step-description');
  const progress = document.querySelector('#tour-progress');
  const back = document.querySelector('#tour-back');
  const next = document.querySelector('#tour-next');
  const key = 'atlas-tour-seen';
  const steps = [
    ['map', 'Tap a reagent label or arrow to open the full reaction. Tap a compound to explore its connections.'],
    ['route', 'Choose a starting compound and a product, then tap Find route. Open any step to see its reagents and conditions.'],
    ['quiz', 'Choose an exam and practise conversions. Open Missed questions to retry earlier mistakes.'],
    ['named', 'Search by reaction name, reagent or chapter. Open a reaction to see its conditions and examples.'],
    ['mechanisms', 'Open any mechanism to study its curved arrows and intermediates, or read the steps as text.'],
    ['tests', 'Use Compare two compounds to check which tests give different observations.'],
    ['compounds', 'Choose a compound and switch between Starts with it and Produces it to see reactions in both directions.'],
    ['index', 'Search by reagent, reaction name or formula. Filter by chapter to narrow the list.'],
    ['coverage', 'Look up textbook examples, special cases and worked conversions by section.'],
    ['chapter-12', 'Review organic nomenclature, electron movement, purification and analysis in Class 11.'],
    ['chapter-13', 'Review alkane, alkene, alkyne and aromatic reactions in Class 11.'],
    ['chapter-6', 'Search this chapter for substitutions, eliminations and reactions of haloarenes.'],
    ['chapter-7', 'Look up preparations and reactions of alcohols, phenols and ethers.'],
    ['chapter-8', 'Find carbonyl reactions, identification tests and carboxylic acid conversions.'],
    ['chapter-9', 'Explore amine preparations and reactions, including diazonium salt conversions.'],
    ['chapter-10', 'Find carbohydrate and protein reactions, along with the textbook notes.'],
    ['review', 'Open a reaction to bookmark it or attach a note. Your saved reactions and notes appear here.'],
  ];
  let step = 0;
  let highlighted;

  function renderStep(index) {
    step = index;
    const [view, text] = steps[step];
    highlighted?.removeAttribute('data-tour-current');
    highlighted = document.querySelector('#tab-' + view);
    highlighted.setAttribute('data-tour-current', '');
    title.textContent = highlighted.dataset.chapterView
      ? chapters[highlighted.dataset.chapterView] : highlighted.textContent.trim();
    description.textContent = text;
    progress.textContent = `Step ${step + 1} of ${steps.length}`;
    back.hidden = step === 0;
    next.textContent = step === steps.length - 1 ? 'Done' : 'Next tab';
  }

  function goToStep(index, focusHeading = false) {
    switchView(steps[index][0], false, false);
    measureToolbar();
    guide.scrollIntoView({block: 'start', behavior: 'instant'});
    if (focusHeading) title.focus({preventScroll: true});
  }

  function finishTour() {
    guide.hidden = true;
    highlighted.removeAttribute('data-tour-current');
    syncViewURL(steps[step][0]);
    highlighted.focus({preventScroll: true});
  }

  document.addEventListener('atlas-view-change', event => {
    if (guide.hidden) return;
    const index = steps.findIndex(([view]) => view === event.detail);
    if (index !== -1) renderStep(index);
  });
  document.querySelector('#tour-open').addEventListener('click', () => {
    if (guide.hidden) dialog.showModal();
    else goToStep(step, true);
  });
  document.querySelector('#tour-skip-intro').addEventListener('click', () => dialog.close());
  document.querySelector('#tour-start').addEventListener('click', () => {
    dialog.close();
    guide.hidden = false;
    goToStep(0, true);
  });
  dialog.addEventListener('close', () => {
    try { localStorage.setItem(key, '1'); } catch { /* Browser storage is optional. */ }
  });
  document.querySelector('#tour-skip').addEventListener('click', finishTour);
  guide.addEventListener('keydown', event => {
    if (event.key === 'Escape') finishTour();
  });
  back.addEventListener('click', () => goToStep(step - 1, step === 1));
  next.addEventListener('click', () => {
    if (step === steps.length - 1) finishTour();
    else goToStep(step + 1);
  });

  // Keep shared reactions, conversions, and sign-in returns immediately usable.
  const signIn = new URLSearchParams(location.search);
  if (location.protocol === 'file:' || location.hash || signIn.has('code') || signIn.has('error')) return;
  try {
    if (!localStorage.getItem(key)) dialog.showModal();
  } catch { /* Take the tour remains available in the header. */ }
}
