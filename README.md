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

## Test and build

```sh
./gradlew test bootJar
```

The runnable JAR is written to `build/libs/`.
