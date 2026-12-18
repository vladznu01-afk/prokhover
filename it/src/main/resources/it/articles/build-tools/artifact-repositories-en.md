# Stage 9 - Repositories: Storing and Distributing Artifacts

A dependency has to come from somewhere, and your own library has to be published somewhere if another project needs it. Artifact repositories solve that distribution problem.

A repository is storage for build artifacts and metadata. Maven, Gradle, and other tools use repositories to download dependencies and upload artifacts.

![Stage 9 - Repositories: Storing and Distributing Artifacts](/it-assets/images/build-tools/artifact-repositories.avif)

## Why this topic exists

The local Maven repository is usually `~/.m2/repository`. It is a cache and a local publishing target for `mvn install`. Gradle has its own caches, but it can also read Maven-style repositories.

Remote repositories are network locations. Maven Central is the public repository most Java projects use. A company often adds Nexus or Artifactory to proxy public dependencies and host private artifacts.

Nexus can work as proxy, hosted, or group repository. Proxy caches artifacts from Maven Central. Hosted stores company artifacts. Group gives developers one URL that aggregates several repositories.

Artifactory provides similar repository management and often broader package ecosystem support. The exact choice depends on company infrastructure, permissions, metadata needs, and package types.

Release artifacts are immutable versions like `1.2.0`. Snapshot artifacts like `1.2.1-SNAPSHOT` are changing development builds. Mixing snapshots into production builds is risky because reproducibility suffers.

## Build flow

1. local repository.
2. remote repository.
3. proxy/hosted repository.
4. release/snapshot artifacts.

## Concrete example

```xml
<repositories>
  <repository>
    <id>company-releases</id>
    <url>https://nexus.example.com/repository/maven-releases</url>
  </repository>
</repositories>
```

## Useful reference

| Concept | Meaning |
| --- | --- |
| Local repository | Developer machine cache, usually `~/.m2`. |
| Maven Central | Public repository for open-source Java artifacts. |
| Nexus proxy | Caches artifacts from upstream repositories. |
| Nexus hosted | Stores private company artifacts. |
| Artifactory | Repository manager with broad package support. |
| Snapshot | Changing development version. |

## How this is used in real projects

Treat repositories as part of the delivery chain. A clean build should be able to download dependencies from known repositories and publish artifacts with clear release or snapshot rules.

## Why does a dependency resolve on one laptop only?

A teammate can build an application with a private library, but a fresh runner cannot find it. Look up the exact group, artifact and version in the configured repository. A locally installed JAR can make an unpublished version appear available.

Try the build with an isolated dependency cache. A missing artifact points to publication or repository selection. An access error points to the runner’s permissions. Verify both before changing a version that works elsewhere.
