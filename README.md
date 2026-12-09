# Prokhover

Prokhover is a bilingual educational site about nature, science, culture, everyday life, and technology. It combines articles with illustrated lessons and IT learning materials.

## Run locally

Use JDK 17 and the Gradle wrapper included in the repository.

```sh
./gradlew bootRun
```

Open [the home page](http://localhost:8080/) or [the English edition](http://localhost:8080/en/). On Windows, run `gradlew.bat bootRun`.

## Project structure

| Directory | Contents |
| --- | --- |
| `src/` | Spring Boot application, site templates, articles, and tests |
| `explore-mode/` | Illustrated lessons, lesson catalog, and learning-mode templates |
| `it/` | IT articles, course catalog, and related assets |

The application loads its content from Markdown and YAML bundled with the project.

For a new magazine article, set the same `published-on` date (YYYY-MM-DD) and next global `position` in both language catalogs. The homepage features the article with the latest publication date and uses `position` to break ties. IT articles use the default publication date in `it/catalog.yml` or an entry such as `"[svg/svg-introduction]": "2026-12-04"` under `article-published-on`.

Describe the cover in each language's `image-alt` field. After adding or replacing a magazine cover, run `python3 scripts/build-cover-previews.py` with ImageMagick installed and commit the resulting previews and manifest. Pages can fall back to the original cover.

## Test and build

```sh
./gradlew check bootJar
python3 scripts/check-site.py build/libs/prokhover.jar
```

The runnable JAR is written to `build/libs/prokhover.jar`. The Gradle checks include the laboratory physics tests. The Python check starts the JAR locally and verifies published pages and their local links. GitHub Actions runs both checks for pull requests and pushes to `main`.

## Deploy to the VPS

Push changes to `main`, then deploy from your local terminal.

```sh
ssh prokhover-vps ./deploy.sh
```

The VPS keeps a Git checkout in `/opt/prokhover/source`. The script fast-forwards `main`, builds the JAR with a lower CPU scheduling weight than the live site, and restarts the systemd service. It checks both homepages, the sitemap, an interactive lesson, and the main stylesheet. If the new version fails these checks, the script restores the previous running version. On the VPS, `journalctl -u prokhover -n 30 --no-pager` shows the latest application logs.

The systemd and Caddy configurations are in `deploy/`. Caddy serves the public HTTPS domain and forwards requests to Spring Boot on `127.0.0.1:8080`.
