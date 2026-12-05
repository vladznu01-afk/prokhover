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

For a new magazine article, use the next global `position` in both language catalogs. The homepage features the article with the highest `position`.

## Test and build

```sh
./gradlew test bootJar
```

The runnable JAR is written to `build/libs/prokhover.jar`.

## Deploy to the VPS

Push changes to `main`, then deploy from your local terminal.

```sh
ssh prokhover-vps ./deploy.sh
```

The VPS keeps a Git checkout in `/opt/prokhover/source`. The script fast-forwards `main`, builds the JAR with a lower CPU scheduling weight than the live site, and restarts the systemd service. If the new version fails its HTTP check, the script restores the previous running version. On the VPS, `journalctl -u prokhover -n 30 --no-pager` shows the latest application logs.

The systemd and Caddy configurations are in `deploy/`. Caddy serves the public HTTPS domain and forwards requests to Spring Boot on `127.0.0.1:8080`.
