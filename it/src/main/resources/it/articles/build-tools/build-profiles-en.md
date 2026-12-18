# Stage 6 - Profiles: Different Build Configurations

The same code may need different build settings in development, CI, a legacy JDK, or an operating-system-specific environment. Profiles let a build switch selected configuration deliberately.

A profile is a named set of build configuration that can change properties, dependencies, plugin settings, or repositories. It should not be used to hide random differences between machines.

![Stage 6 - Profiles: Different Build Configurations](/it-assets/images/build-tools/build-profiles.avif)

## Why this topic exists

Maven profiles can be activated manually with `-P`, by operating system, by JDK version, by property, or by environment variable. Manual activation is explicit and easiest to reason about.

A profile can add a dependency only needed for a certain build, change a property such as `skipITs`, or configure a plugin differently. This is useful, but it can also make builds hard to reproduce if overused.

Gradle does not have Maven profiles as a first-class identical feature. Similar behavior is usually implemented through project properties, environment variables, separate tasks, convention plugins, or different source sets.

The main rule is to keep runtime environment configuration out of the build profile when possible. Database passwords, service URLs, and feature flags usually belong in application configuration, not in the build file.

Profiles are best for build-time differences: run integration tests or not, include a generated client, use a special publishing repository, or activate a native-image build.

## Build flow

1. profile activation.
2. properties.
3. dependencies/plugins.
4. selected build behavior.

## Concrete example

```xml
<profile>
  <id>ci</id>
  <properties>
    <skipITs>false</skipITs>
  </properties>
</profile>
```

## Useful reference

| Concept | Meaning |
| --- | --- |
| Manual | `mvn package -Pci` |
| OS | Activate only on Linux, macOS, or Windows. |
| JDK | Activate for a specific JDK version. |
| Property | Activate when a Maven property is present. |
| Environment | Activate based on an environment variable. |

## How this is used in real projects

Use profiles sparingly and document them. A build that changes silently depending on a developer machine is a production incident waiting to happen.

## Which profile selected the staging endpoint?

A Maven build reads a profile from the project and another setting from a developer’s machine. Run the wrapper with help:active-profiles locally and in CI. Compare the active names and where each profile came from.

Inspect the effective POM in a private environment, taking care to keep credentials out of build logs. If only a service URL changes between staging and production, consider supplying it at runtime so both environments can use the same tested artifact.
