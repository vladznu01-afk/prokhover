# Prokhover

## Writing

- Follow [the editorial guide](docs/article-writing-core.md). Make the reader’s question or decision clear in the opening. A direct answer, an observation or a documented event can do this without a literal question. For mechanisms, show the whole system, introduce terms where needed and trace one example from cause to result. Change one condition in the first comparison.
- Explain what a beginner can observe, predict or do. Keep essential measurements, units and safety limits. Explain any formula in words before calculating and interpret the result. Link to published lessons for background.
- For history, identify people, places and institutions on first mention. Date events, explain consequences and cite reliable sources next to the claims they support.
- Keep article metadata and unique position in `src/main/resources/content/articles/<slug>/article.yml`. The directory defines the URL. Keep existing translations in sync. Publish English at the default URL without language prefixes or parameters.

## Magazine article review

Apply this review to every new or substantially revised magazine article. For a batch, compare drafts with each other too. Keep review notes in the handoff or PR, outside the published article.

### Before drafting

1. Write down the reader’s question, the short answer and one thing the reader will be able to explain, predict or do afterwards.
2. Search the archive under `src/main/resources/content/articles/` for the topic, synonyms, related people and examples. Read the closest articles and check related lessons. Compare their titles, excerpts, first paragraphs, heading order, central examples and conclusions. Include recent articles on unrelated subjects when checking for a repeated format.
3. Name the closest existing page and state exactly what the proposed page adds. If both answer the same question with the same evidence, improve the existing URL. A different keyword, year, list length or title alone does not justify another page. If a separate page is warranted, link to shared background where readers need it.
4. Choose the structure that best explains the evidence. A history might follow a disputed decision through its consequences. An identification guide might compare two observations side by side. A calculation might start with a receipt and trace a single charge. Use these as possibilities, never as a rotation schedule.

### Patterns to catch and rewrite

- **Interchangeable openings.** Replace “Have you ever wondered…”, “Since ancient times…” and “There is more to X than meets the eye” with the actual puzzle. For a pen, ask why pressing the tip makes a dot while dragging it makes a line. If swapping the subject still leaves a plausible lead, rewrite it.
- **Empty transitions and hype.** Check “It turns out”, “At the same time”, “one of the most famous”, “surprising facts”, “the secret of” and “from an unexpected side”. Delete filler. Where timing, rank or contrast matters, give the date, comparison group or observation. Keep precise language even when it recurs.
- **Repeated outlines.** Compare headings with topic words removed. Avoid cycling through definition, origins, facts, benefits and a generic conclusion regardless of subject. Number steps when order matters and lists when the count helps. Every section should resolve a question, show evidence or advance the example.
- **Decorative variation.** Changing synonyms, reordering paragraphs or adding an unrelated anecdote leaves a repeated explanation intact. Change the actual demonstration, evidence or decision. Preserve standard terminology, safety warnings and necessary definitions.
- **Unsupported authority.** Replace “scientists proved” and “studies show” with the specific finding, population, method and limits. Never invent first-hand experience, quotations, credentials or expert review. Distinguish an observed result from a model, forecast or hypothetical example.
- **Generic endings.** Remove “In conclusion”, repeated introductions and broad praise of the topic when they add nothing. Resolve the opening puzzle, interpret the result or give the reader a useful observation to try. Stop when the answer is complete.

### Before marking an article ready

1. Run `python3 scripts/check-duplicates.py --csv /tmp/prokhover-similarity.csv` from the repository root. Search **both** CSV path columns for the draft’s `/<slug>/en.md`. The console lists only the five highest pairs across the project. Inspect the strongest matches and any shared passages. The script compares five-word sequences in raw English source, including markup. Shared URLs can inflate overlap and paraphrases can evade it. Repeat the editorial comparison even when the CSV has no match. Never infer AI authorship or search ranking from a score.
2. Verify each material claim against the linked passage, table or record. Cite it near the claim. Check dates, names, geography, units, denominators, calculations and limits. Date changing counts and distinguish original records from later interpretations. Flag inaccessible evidence and find a verifiable replacement or narrow the claim. Avoid word, keyword and link quotas.
3. Read the title, excerpt and opening together. Give each a distinct purpose. Confirm the answer appears early, the main example supports it and the ending resolves it. Check natural phrasing in every existing locale. Confirm accurate bylines, visible labels for generated reconstructions, useful alt text and image provenance under **Assets**.
4. Check the unique position, slug, reading time and relevant internal links. Preserve publication dates and update `modified-on` only for substantive revisions. Run `./gradlew check bootJar` then `python3 scripts/check-site.py build/libs/prokhover.jar`. Inspect the rendered page on phone and desktop for one H1, the intended canonical URL, working links, readable tables and correctly paired captions.
5. Report **Ready**, **Revise** or **Blocked** per article. Include the closest page, the distinct reader benefit, repeated patterns corrected, checks run and any unresolved evidence or rendering issue. Fix and recheck overlap, unsupported claims and broken pages before marking ready. If a check cannot run, say which one and why.

## Learning Mode

- Store lessons under `explore-mode/src/main/resources/explore/`. Use the shared `templates/explore/lesson.html` and `static/css/learning.css` in that module. Choose headings and layouts for the topic.
- Use a white reading surface, dark text, restrained green accents and a readable text width (about 70–76ch). Keep Contents and the chapter link in the lesson header. Omit the Sections dropdown. Avoid duplicate link bars and decorative covers.
- Keep illustrations large, stationary and proportional. Show the whole subject. Place short explanations beside the relevant drawing and keep the caption with it. For comparisons, pair each panel with its own explanation. On narrow screens stack each image with its text in reading order.
- Keep instructions and sources in the text column. Group steps with the relevant illustration to avoid empty rows. Use a single column for long prose. Check that captions, links and labels stay clear at the start, middle and end of scrolling.
- Match labels, landmarks, angles, directions, quantities and units across prose, images, animation and tasks. Explain how each highlighted part affects the outcome. Connect close-ups to the full view.
- Preserve theory, looping animation and laboratory where available. Keep lazy loading and reduced-motion behavior. Verify section targets, keyboard navigation, adjacent lessons and image loading on desktop, tablet and phone, including 320px and layout breakpoints.

## Assets

- Keep article-specific `article.css`, scripts, `diagrams/` and `images/` in `src/main/resources/static/articles/<slug>/`. CSS loads automatically. Declare `script` and `shared-style` in article.yml. Put reused assets in `static/articles/shared/`, covers in `static/images/` and thumbnails in its `previews/`. Update references when moving files.
- Verify rights before publishing any visual, including SVGs, icons and previews. Record paths, source IDs, creation method and evidence in [the image register](docs/image-rights-audit.md). For generated images include the prompt or task and reference provenance. Check for copied elements, characters and watermarks.
- Verify third-party publication, commercial and modification rights on the original file page or with the rights holder. Credit author, title, source, license/version and changes visibly in each locale. Follow share-alike terms. Record owner confirmations with scope and mark unverifiable origins as unconfirmed.

## Laboratories

- Teach one observable skill per challenge. Start with a comparison, then ask for a prediction or practical decision. Give initial conditions and a reachable goal. Vary one control, check after release or a keyboard pause, give a useful hint on failure and advance automatically on success. Keep the explanation visible until the next attempt.
- Put `index.tsx` exporting `Lab`, a pure TypeScript model, scenes and `scenario.mjs` under `laboratory-ui/src/experiments/<discipline>/<slug>/`. Registration is automatic. Use `MechanicsLab` for mechanics. Keep topic logic out of site controllers and templates.
- Define `chapter` and ordered `challenges` in `mechanics-laboratory/src/main/resources/laboratory/experiments/<slug>.yml`. Include id, control, metric, target, optional tolerance or upper bound, localized title, question, hint and explanation. Use `{target}` for numeric goals with units.
- In `laboratory-ui/test/`, verify failure and success with the actual step size and final instrument precision. In the browser test supported locales, retries, automatic progression, replay, mobile and reduced motion.
