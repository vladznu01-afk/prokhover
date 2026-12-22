# Prokhover

Prokhover is an English-language educational site about nature, science and culture. It combines articles with illustrated lessons and IT learning materials.

## Run locally

Use JDK 17 and the Gradle wrapper included in the repository.

```sh
./gradlew bootRun
```

Open [the home page](http://localhost:8080/). On Windows, run `gradlew.bat bootRun`.

## User accounts

Open `/login` to sign in or create a username and password. A private profile at `/profile` lets users edit their display name. Local runs and CI default to an in-memory H2 database that resets on restart. The [user module](user/) contains Spring Security, Google sign-in, profile views and persistence. Hibernate updates `site_users` and `article_authors` at startup.

Public profiles at `/authors/{id}` exist only for published authors. They use the independent public credit on the article assignment. The private display name accepts English letters with spaces, hyphens and apostrophes. Changing it leaves published credits intact. Profile donations and article support use the same Prokhover Whop checkout.

Counters start at zero. Signed-in article and lesson GET requests reaching the site increment personal totals. The article counter for authors excludes their own visits. Repeat visits count. These figures do not measure unique readers, completed lessons or anonymous traffic. No individual reading history is stored.

Production uses a dedicated PostgreSQL schema. Provide `SPRING_DATASOURCE_URL`, `SPRING_DATASOURCE_USERNAME`, `SPRING_DATASOURCE_PASSWORD` and `SERVER_SERVLET_SESSION_COOKIE_SECURE=true` through the root-only systemd environment file `/etc/prokhover/database.env`. Back up the database before schema changes.

Set `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` together in `/etc/prokhover/google.env` for Google sign-in. The web client callback is `https://prokhover.com/login/oauth2/code/google`. Leave these variables unset locally. Never commit the Google client JSON. The service reads the files on restart. Google and password accounts are separate. No password recovery or account linking is provided.

## Seasonal themes

Set `prokhover.theme` at startup to apply one theme across the site, including lessons and the 404 page. The default in `application.yml` is `new-year`. Set `prokhover.theme=none` for the standard design. Unknown names also use the standard design.

```sh
./gradlew bootRun --args="--prokhover.theme=christmas"
./gradlew bootRun --args="--prokhover.theme=halloween"
```

The New Year and Christmas snow control remembers the visitor’s preference. Reduced motion disables snowfall. Halloween uses no extra JavaScript.

To add a theme, create `src/main/resources/static/themes/<name>/theme.css` with the color variables and banner used by `themes/seasonal.css`. Keep artwork and optional scripts beside it. Register the name and any script in `templates/fragments/theme.html`.

## Project structure

| Directory | Contents |
| --- | --- |
| `src/` | Spring Boot application, site templates, articles, and tests |
| `explore-mode/` | Illustrated lessons, lesson catalog, and learning-mode templates |
| `mechanics-laboratory/` | Experiment definitions, challenge text, and server-rendered fallback |
| `laboratory-ui/` | React scenes, simulation models, and browser checks |
| `it/` | IT articles, course catalog, and related assets |

The application loads its content from Markdown and YAML bundled with the project.

## Adding content

### Magazine articles

Create `src/main/resources/content/articles/<slug>/` with `article.yml` and `en.md`. The folder name is the public slug. Keep it stable. Copy the [graph theory metadata](src/main/resources/content/articles/graph-theory/article.yml) and set the next global `position`, publication date, cover, category and subcategory once. Set the title, excerpt, reading time and cover description under `translations.en`. Use `geography-nature` (Nature), `science` (Science) or `culture` (Culture). The English catalogs define the available subcategories. Programming courses have a separate catalog linked from the footer.

Keep public assets under `src/main/resources/static/articles/<slug>/`. The page picks up `article.css` automatically. Set `script` to a local JS filename only for an interactive article. Set `shared-style` to a filename in `static/articles/shared/` for reused styles. Remove unused fields when copying metadata.

The homepage features the article with the latest publication date and uses `position` to break ties. IT articles use the default publication date in `it/catalog.yml` or an entry such as `"[svg/svg-introduction]": "2026-12-04"` under `article-published-on`.

For a substantial IT lesson revision, set its date in `article-modified-on` in the IT catalog. The lesson, structured data and sitemap use this date. Run `python3 scripts/check-duplicates.py --csv /tmp/similarity.csv` to review shared five-word sequences before publication.

Describe the cover in the `image-alt` field. After adding or replacing a magazine cover, run `python3 scripts/build-cover-previews.py` with ImageMagick installed and commit the resulting previews and manifest. Pages can fall back to the original cover.

### Explore lessons

Add a lesson directory under `explore-mode/src/main/resources/explore/`. Follow the [lesson guide](explore-mode/AGENTS.md). Gradle discovers YAML files in the module. Set the topic’s `lesson` and optional ordered `follow-up-lessons` in its catalog and remove `locked: true` to publish. Supply English Markdown and illustration descriptions using the `en` key.

### Laboratories and challenges

1. Use the published topic’s URL slug as the filename and experiment key in [laboratory/experiments](mechanics-laboratory/src/main/resources/laboratory/experiments/). Set the Explore chapter and optionally `demo-after` to a spread ID. By default the demo follows the last spread.
2. Add `laboratory-ui/src/experiments/<discipline>/<slug>/index.tsx` exporting `Demo` and `Lab`. Keep the model, scenes and test fixture `scenario.mjs` together. See [bicycle](laboratory-ui/src/experiments/mechanics/bicycle/). Vite discovers entries by path and loads the current experiment on demand. Slugs must be unique across disciplines.
3. For another task in an existing lab, append to [challenges](mechanics-laboratory/src/main/resources/laboratory/experiments/bicycle.yml). Give it a unique ID, a control, a measured metric, a target and English title, question, hint and explanation. Use `tolerance` for a range or `maximum: true` for an upper bound. The lever’s `firstAboveStep` accepts the first increment above equilibrium. The slider triggers a trial automatically. Solving a task advances to the next one in YAML order.
4. Add a reachable input keyed by task ID to the local `scenario.mjs`. Its `read` function should return the chosen measurement from the model. These fixtures run only in tests. Chrome checks failed and successful attempts, automatic progression, restart and script loading on narrow and wide screens.

## Test and build

```sh
./gradlew check bootJar
python3 scripts/check-duplicates.py
python3 scripts/check-site.py build/libs/prokhover.jar --browser
```

The runnable JAR is written to `build/libs/prokhover.jar`. The Gradle checks include the laboratory physics tests. The Python check starts the JAR locally and verifies published pages, descriptions, alt attributes and local links. The optional `--browser` step uses Node 22.23.5 and installed Google Chrome. GitHub Actions runs both checks for pull requests and pushes to `main`.

## Deploy to the VPS

Push changes to `main`, then deploy from your local terminal.

```sh
ssh prokhover-vps ./deploy.sh
```

The VPS keeps a Git checkout in `/opt/prokhover/source`. The script fast-forwards `main`, builds the JAR with a lower CPU scheduling weight than the live site, and restarts the systemd service. It checks the English homepage, the sitemap, an interactive lesson, and the main stylesheet. If the new version fails these checks, the script restores the previous running version. On the VPS, `journalctl -u prokhover -n 30 --no-pager` shows the latest application logs.

After the application passes health checks, the VPS compares each public magazine and IT article with the anonymous HTML served locally. This also runs when the requested revision is already active. A mismatch, unexpected redirect or cache override fails verification and leaves the healthy service running. Check the reported paths and the Cloudflare cache rules. Keep HTML on the origin’s no-store policy. Run `ssh prokhover-vps ./deploy.sh` again to verify after a fix. This check covers the Cloudflare location serving the VPS.

The systemd and Caddy configurations are in `deploy/`. Caddy serves the public HTTPS domain and forwards requests to Spring Boot on `127.0.0.1:8080`.
