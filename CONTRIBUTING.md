# Contributing to Organic Reaction Atlas

The Atlas helps students study Class 12 NCERT organic chemistry and practise for CBSE, JEE Main, and BITSAT. Read the [README](README.md) for the project layout and local setup.

## Reaction mechanisms

- Start with the reaction's existing `id` in [`data/reactions.mjs`](data/reactions.mjs). Include its name, starting compound, product, and reagents in the pull request. Find compound records in [`data/compounds.mjs`](data/compounds.mjs).
- Submit an original diagram and a short explanation of each step. Draw curved arrows from the electron source to the destination. Show relevant charges, intermediates, leaving groups, and stereochemistry. Label each step with its reagents and workup where they matter.
- Label a figure that shows only starting materials, reagents, and products as a **worked conversion**. Use [`data/curriculum.mjs`](data/curriculum.mjs) for textbook examples, references, and worked routes.
- Keep diagrams readable on a phone. Provide a short text explanation so that students can follow the chemistry without relying on colour.

## Reaction and compound IDs

- Reuse existing IDs. Reaction IDs are numeric and match the entry's position in `data/reactions.mjs`. Append new entries with the next ID. Preserve the order and IDs of published entries.
- Use existing compound IDs for `from` and `to` when the structures match. Add a new compound record when its structure differs.
- Saved reaction notes and bookmarks use `from`, `to`, `name`, and `reagent` as the storage key. Flag corrections to any of these fields in the pull request so their effect on saved data can be reviewed.
- Keep quiz question IDs stable when changing an explanation or source. New questions need a unique ID and a matching entry in `references` in [`data/quiz.mjs`](data/quiz.mjs).

## Chemical accuracy and sources

- Check structures, atom counts, formal charges, and the positions of new bonds. For multistep routes, carry the same intermediate between steps and verify that it meets the next reaction's substrate requirements.
- State conditions that affect the product, such as solvent, temperature, workup, or whether the substrate has an α-hydrogen. Identify major products, mixtures, or exceptions where applicable. Use `requires` and `produces` for relevant substrate and product forms. Use `exclude: true` for lookup-only entries that should be left out of automatic conversions.
- Give an NCERT chapter, section or page, and edition or reprint when known. For a paper or textbook, include the title and a DOI or stable link to the relevant section. For an exam question, give the exam, year, shift or paper, and question number when available. Label recalled or adapted questions accordingly.
- Cite the source for the specific claim or step it supports. Review generated explanations and diagrams against the cited material, especially proposed mechanisms and exam answer explanations.
- Submit original material you can share under the [MIT License](LICENSE). For third-party figures or excerpts, check that their terms allow redistribution and credit the creator and source. Preserve any required notices.

## Testing and pull requests

1. Fork the repository and create a branch for your change.
2. Run `npm test` for the catalog and route checks. Run `npm run check` for the full suite, including the static build and Chromium tests. Use Node.js 22 or newer and set `CHROME_BIN` if Chrome or Chromium is installed in a custom location.
3. Preview the changed reaction, worked route, or quiz locally. For diagrams and other visual changes, check readability at desktop and phone widths.
4. Open a pull request targeting `main`. Describe what changed, give the affected IDs and sources, and report the checks you ran. Include a screenshot when the change affects what students see. Flag uncertainties so they can be reviewed before merging.

GitHub Actions runs the full checks on pull requests and before publishing from `main`.
