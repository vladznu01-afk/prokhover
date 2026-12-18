# Stage 3 - Dependency Management: Working with Java Libraries

A backend rarely uses only JDK classes. It uses Spring, a database driver, a JSON library, a test framework, logging, validation, and many smaller libraries pulled in indirectly.

A dependency is an external artifact your project needs to compile, run, or test. Build tools identify it by coordinates: `groupId`, `artifactId`, and `version`.

![Stage 3 - Dependency Management: Working with Java Libraries](/it-assets/images/build-tools/dependency-management.avif)

## Why this topic exists

Coordinates must be precise because many organizations publish artifacts with similar names. `groupId` identifies the group or company, `artifactId` identifies the library, and `version` identifies the exact release.

Scope controls where the dependency is visible. `compile` or Gradle `implementation` is used by production code. `provided` is available during compilation but supplied by the runtime environment. `runtime` is needed only when the app runs. `test` is available only for tests. `system` points to a local file and should almost never be used.

Transitive dependencies are dependencies of your dependencies. If you add Spring Web, you also get Jackson, logging libraries, validation integration, and servlet-related artifacts. This saves work, but it can also bring version conflicts.

A version conflict happens when two dependency paths request different versions of the same artifact. Build tools choose one version according to their resolution rules. You must still understand the tree because the chosen version may break runtime behavior.

Exclusions remove unwanted transitive dependencies. Version ranges allow flexible versions, but they reduce reproducibility and are usually avoided in application builds.

## Build flow

1. coordinates.
2. scopes.
3. transitive dependencies.
4. conflict resolution.
5. dependency tree.

## Concrete example

```xml
<dependency>
  <groupId>org.postgresql</groupId>
  <artifactId>postgresql</artifactId>
  <version>42.7.4</version>
  <scope>runtime</scope>
</dependency>
```

## Useful reference

| Concept | Meaning |
| --- | --- |
| compile / implementation | Needed by production code. |
| provided | Needed to compile, supplied by server/runtime. |
| runtime | Needed when the app starts, not for compilation. |
| test | Needed only for test code. |
| system | Local file dependency; avoid in normal projects. |

## How this is used in real projects

The best habit is to inspect the dependency tree before guessing. In Maven use `mvn dependency:tree`; in Gradle use `./gradlew dependencies` or `dependencyInsight`.

## Which dependency selected this version?

Imagine that two libraries bring different versions of the same JSON parser. The build succeeds, but a method expected by one library is missing at runtime. Start from the resolved graph and find every path to the parser.

In Maven, inspect dependency:tree with a filter for the parser. In Gradle, use dependencyInsight for the runtime classpath. After aligning versions, run a test that exercises the affected method. A successful compile alone may miss a runtime mismatch.
