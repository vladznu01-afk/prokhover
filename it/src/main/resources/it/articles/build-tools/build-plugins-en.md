# Stage 5 - Plugins: Extending Maven and Gradle Builds

A build tool cannot hardcode every possible task. Projects need compilation, tests, integration tests, shading, Spring Boot packaging, code generation, publishing, Docker images, and quality checks.

A plugin is an extension that adds goals, tasks, conventions, or packaging behavior to the build. Build tools stay small at the core and grow through plugins.

![Stage 5 - Plugins: Extending Maven and Gradle Builds](/it-assets/images/build-tools/build-plugins.avif)

## Why this topic exists

Maven plugins expose goals. The compiler plugin compiles Java. Surefire runs unit tests. Failsafe runs integration tests. The jar, war, and shade plugins create different artifact shapes.

Plugin configuration decides how a plugin behaves: Java release, test include patterns, main class, generated source directory, or whether dependencies are packed into a fat JAR.

Execution connects a plugin goal to a lifecycle phase. For example, an integration-test goal can run during the `integration-test` phase, while verification can happen during `verify`.

Gradle plugins add tasks and conventions. The `java` plugin adds `compileJava`, `test`, and `jar`. The Spring Boot plugin adds `bootJar`, dependency management integration, and application packaging behavior.

Custom plugins exist when build logic is reused across many projects. A team may create a plugin that applies code style, testing defaults, publishing rules, and company repository settings.

## Build flow

1. build tool.
2. plugin.
3. configuration.
4. execution.
5. generated result.

## Concrete example

```xml
<plugin>
  <groupId>org.apache.maven.plugins</groupId>
  <artifactId>maven-compiler-plugin</artifactId>
  <configuration>
    <release>17</release>
  </configuration>
</plugin>
```

## Useful reference

| Concept | Meaning |
| --- | --- |
| compiler | Compiles Java source. |
| surefire | Runs unit tests. |
| failsafe | Runs integration tests. |
| jar | Creates a JAR artifact. |
| war | Creates a WAR artifact. |
| shade | Builds an archive with dependencies relocated or bundled. |

## How this is used in real projects

When a build does something surprising, look for plugin configuration first. Most build behavior is not magic; it comes from plugins and their executions.

## Where did the integration tests go?

A project has a unit test called PriceTest and an integration test called PriceIT. The team expects both to run, but the package job reports only one. Inspect which plugin owns each test and which phase runs its goal.

In a project configured with Surefire and Failsafe, compare the reports after package and verify. Integration tests bound to later phases can be absent from the package run. Confirm that a failing PriceIT makes verify fail before depending on that job for release.
