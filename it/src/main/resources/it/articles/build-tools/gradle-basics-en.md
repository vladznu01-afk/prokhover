# Stage 2 - Gradle: A Modern Build System

Maven is predictable, but some teams need a build that is easier to program, faster for large projects, and flexible enough for custom automation. Gradle was designed for that space.

Gradle is a build automation system based on tasks and a programmable DSL. Instead of describing everything as XML, a Gradle build is written in Groovy DSL or Kotlin DSL.

![Stage 2 - Gradle: A Modern Build System](/it-assets/images/build-tools/gradle-basics.avif)

## Why this topic exists

The main difference from Maven is the mental model. Maven starts from fixed lifecycles and binds plugins to phases. Gradle starts from a task graph. A task can compile code, run tests, copy files, generate sources, build a Docker image, or publish an artifact.

Groovy DSL uses `build.gradle`; Kotlin DSL usually uses `build.gradle.kts`. Kotlin DSL is more type-safe and has better IDE completion. Groovy DSL is shorter and very common in older projects.

A Gradle build has `plugins`, `repositories`, and `dependencies`. Plugins add tasks and conventions. Repositories tell Gradle where to download artifacts. Dependencies declare libraries needed for production code, runtime, or tests.

The Wrapper is a practical production feature. Files `gradlew`, `gradlew.bat`, and `gradle/wrapper` let every developer and CI server use the same Gradle version without installing it manually.

Incremental build is one of Gradle's main strengths. If inputs and outputs did not change, Gradle can skip work. In large projects this saves a lot of time, but only if tasks are configured correctly.

## Build flow

1. build.gradle.
2. plugins.
3. tasks.
4. incremental build.
5. artifact.

## Concrete example

```groovy
plugins {
    id 'java'
}

repositories {
    mavenCentral()
}

dependencies {
    implementation 'org.springframework.boot:spring-boot-starter-web'
    testImplementation 'org.junit.jupiter:junit-jupiter'
}
```

## Useful reference

| Concept | Meaning |
| --- | --- |
| `./gradlew build` | Compiles, tests, and assembles the project. |
| `./gradlew clean` | Deletes build output. |
| `./gradlew test` | Runs tests. |
| `./gradlew dependencies` | Prints dependency graphs. |
| `./gradlew tasks` | Lists available tasks. |

## How this is used in real projects

Choose Gradle when build performance, custom automation, and flexible multi-project builds matter. Choose Maven when convention, simplicity, and team familiarity matter more.

## Why did the second build skip compilation?

Run the same wrapper task twice without editing the project. With correctly declared inputs and outputs, Gradle can mark an unchanged compilation task UP-TO-DATE. The previous output still satisfies the task.

Change a Java method body and run the task again. Compilation should respond to the source change. If a custom generator ignores a changed template, inspect whether the template is registered as an input. Cleaning every build can hide this mistake.
