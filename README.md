# Organic Reaction Atlas

An interactive reaction map, conversion finder, and quiz bank for Class 11 and 12 NCERT organic chemistry. The quizzes have separate CBSE, JEE Main, and BITSAT sections.

[Open the Atlas](https://thetarocks.github.io/organic-reaction-atlas/)

## Run and check the site

Use Node.js 22 or newer and Chrome or Chromium. The site and its checks have no npm dependencies.

```sh
npm run check
python3 -m http.server 8000 --directory dist
```

Open [localhost:8000](http://127.0.0.1:8000). Run `npm test` for the fast catalog and conversion checks. Set `CHROME_BIN` if Chromium is installed in a custom location. The browser tests use temporary profiles and a loopback server.

GitHub Actions runs the checks on pull requests and before publishing changes from `main` to GitHub Pages. `npm run build` writes the deployable site and the static study guides to `dist/` for preview or static hosting.

## Edit the source

| What you want to change | Where to edit |
| --- | --- |
| Tabs, layout, or page text | `index.html` |
| Shared styles and quiz styles | `styles/` |
| Compound names, structures, and reactions | `data/compounds.mjs` and `data/reactions.mjs` |
| NCERT references and worked routes | `data/curriculum.mjs` and `data/ncert-class11.mjs` |
| Which mechanism cards are published, and on which reactions | `data/mechanisms.mjs` |
| Mechanism drawings and wording | `scripts/mechanisms/cards.cjs`, then `node scripts/mechanisms/render.mjs` |
| Study guide examples, metadata, and sitemap | `scripts/seo.mjs` |
| Questions, explanations, and source links | `data/quiz.mjs` |
| Flowchart positions or short arrow labels | `src/map-layout.mjs` |
| Conversion search | `src/conversions.mjs` |
| Quiz, review, and tour behavior | `src/quiz.mjs`, `src/review.mjs`, and `src/tour.mjs` |
| Account and database integration | `sync/` |

For a reaction, use existing compound IDs or add the compounds first. Record any required substrate form and the product form if a later step depends on it. Set `exclude: true` for lookup-only reactions. Add an NCERT chapter and page when the textbook gives the method. Keep existing reaction IDs, endpoints, names, and reagent strings stable when editing around an entry. Bookmarks and notes use the endpoints, name, and reagent as their storage key.

Mechanism cards stay hidden until `approved` is `true` in `data/mechanisms.mjs`. To review drafts while serving the Atlas locally, add `?mechanisms=preview` to the localhost address before any `#`. Use `relatedReactions` for a different reaction that shares an intermediate or concept.

For a quiz question, add a unique, permanent ID and a matching entry in `references`. Keep existing IDs so attempts and unfinished rounds can load. The browser tests cover saved notes, quiz retries, shared links, the mobile layout, and quiz sync using a test account service.

The conversion finder searches the curated reaction graph for up to five steps. It checks the recorded substrate forms and favours fewer carbon-changing steps when routes are the same length. Use the step details to check substrate and reagent conditions for a specific molecule.

Study features work without an account. Supabase handles optional sign-in, syncing, and beta opt-ins. The database setup files are in `sync/`; the static build does not run them.

## Google Search Console

Add `https://thetarocks.github.io/organic-reaction-atlas/` as a URL-prefix property and select **HTML tag** verification. In the GitHub repository settings, add an Actions variable named `GOOGLE_SITE_VERIFICATION` containing the tag's `content` value. Run **Check and publish Atlas** from `main`, then verify the property in Search Console. Submit `sitemap.xml` under **Sitemaps** once verified.

The sitemap lists the homepage and the three crawlable study guides. Google reads robots directives at the GitHub Pages hostname root. Submit the sitemap directly in Search Console while the Atlas is hosted under the project path.
