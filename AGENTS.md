# Prokhover

## Writing

- Follow [the editorial guide](docs/article-writing-core.md). Open with a familiar question or decision. Show the whole system, introduce parts and terms where needed, then trace one example from cause to result. Change one condition in the first comparison.
- Explain what a beginner can observe, predict or do. Keep essential measurements, units and safety limits. Explain any formula in words before calculating and interpret the result. Link to published lessons for background.
- For history, identify people, places and institutions on first mention. Date events, explain consequences and cite reliable sources next to the claims they support.
- Keep article metadata and unique position in `src/main/resources/content/articles/<slug>/article.yml`. The directory defines the URL. Keep existing translations in sync. Publish English at the default URL without language prefixes or parameters.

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
