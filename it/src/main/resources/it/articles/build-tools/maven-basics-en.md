# Stage 1 - Maven: The Foundation of Java Project Builds

A Java project stops being simple as soon as it has several packages, resources, tests, external libraries, and a final file that must run on another machine. At that moment `javac Main.java` is no longer a realistic build process.

A build tool is a program that turns source code into a predictable artifact. It compiles code, copies resources, runs tests, downloads dependencies, creates a JAR or WAR, and can publish the result.

![Stage 1 - Maven: The Foundation of Java Project Builds](/it-assets/images/build-tools/maven-basics.avif)

## Why this topic exists

Maven appeared to solve the chaos of custom Ant scripts and different project layouts. Its main idea is Convention over Configuration: if a project follows standard conventions, Maven already knows where production code, resources, tests, and output should live.

The standard layout is part of the contract. `src/main/java` contains application Java code. `src/main/resources` contains files that must be available on the runtime classpath. `src/test/java` contains test code. `target` is generated output and should not be committed.

`pom.xml` means Project Object Model. It describes project coordinates, Java version, dependencies, plugins, packaging type, and sometimes parent or module relationships. A minimal POM is enough for Maven to understand how to compile and package a project.

The lifecycle is a chain of phases. `validate` checks basic project correctness. `compile` compiles main code. `test` runs tests. `package` creates the artifact. `verify` runs extra checks. `install` puts the artifact into the local repository. `deploy` uploads it to a remote repository.

A goal is a concrete plugin action, such as `compiler:compile` or `dependency:tree`. A phase is a lifecycle checkpoint. When you run `mvn package`, Maven executes all previous phases and invokes the plugin goals bound to them.

## Build flow

1. source code.
2. pom.xml.
3. lifecycle phase.
4. plugin goals.
5. artifact.

## Concrete example

```xml
<project>
  <modelVersion>4.0.0</modelVersion>
  <groupId>com.academy</groupId>
  <artifactId>orders</artifactId>
  <version>1.0.0</version>
  <properties>
    <maven.compiler.release>17</maven.compiler.release>
  </properties>
</project>
```

## Useful reference

| Concept | Meaning |
| --- | --- |
| `mvn clean` | Deletes `target` so the next build starts from a clean output directory. |
| `mvn compile` | Compiles production source code. |
| `mvn package` | Runs previous phases and creates the JAR or WAR. |
| `mvn install` | Stores the artifact in `~/.m2` for local reuse. |
| `mvn dependency:tree` | Shows the full dependency graph. |
| `mvn dependency:analyze` | Finds declared-but-unused and used-but-undeclared dependencies. |

## How this is used in real projects

Use Maven when you want a stable, widely understood Java build with strong conventions and predictable dependency management. Its XML can feel verbose, but the tradeoff is that most Java developers can open a Maven project and immediately understand the build.

## What changes between test and package?

Start in a practice project with an empty target directory. Run the Maven wrapper with test. Look for compiled classes and the test report. Then run package and inspect the new files in target.

For a conventional JAR project, package includes the earlier phases and adds an archive. Running test separately beforehand can therefore run the same tests twice. Choose the latest phase required by the job and inspect any additional plugin executions.
