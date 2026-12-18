# Stage 8 - Packaging: Creating JAR and WAR Applications

Compilation creates `.class` files, but deployment needs a deliverable artifact. Packaging decides what file is produced and how the runtime will start it.

Packaging is the step that turns compiled code and resources into an archive such as JAR, WAR, or, historically, EAR. For modern Spring Boot services, the most common result is an executable JAR.

![Stage 8 - Packaging: Creating JAR and WAR Applications](/it-assets/images/build-tools/packaging.avif)

## Why this topic exists

A JAR is a ZIP-like archive with classes, resources, and metadata. The manifest can define `Main-Class`, classpath details, and other metadata. A normal thin JAR may need external dependencies on the classpath.

A WAR is designed for deployment into a servlet container. It has a structure with `WEB-INF`, classes, libraries, and web resources. Older enterprise deployments often used WAR files deployed to external Tomcat or application servers.

EAR is an enterprise archive used to package several Java EE modules together. Modern Spring Boot backend work rarely starts with EAR, but it is useful to recognize the term in legacy systems.

A fat JAR bundles application code and dependencies into one archive. A thin JAR contains mainly application code and expects dependencies elsewhere. Spring Boot executable JARs have a special layout and launcher so `java -jar app.jar` works.

Choose JAR for most standalone Spring Boot services and containerized deployments. Choose WAR when an organization requires deployment to an existing servlet container.

## Build flow

1. compiled classes.
2. resources.
3. manifest.
4. jar/war.
5. runtime.

## Concrete example

```bash
mvn package
java -jar target/orders-1.0.0.jar

./gradlew bootJar
java -jar build/libs/orders.jar
```

## Useful reference

| Concept | Meaning |
| --- | --- |
| JAR | General Java archive; common for libraries and standalone apps. |
| Executable JAR | JAR that can start with `java -jar`. |
| WAR | Web archive for servlet containers. |
| EAR | Enterprise archive for legacy Java EE packaging. |
| Fat JAR | Archive that includes dependencies. |
| Thin JAR | Archive that expects dependencies outside. |

## How this is used in real projects

Packaging is not a cosmetic choice. It defines how the application is launched, where dependencies live, and what infrastructure is required.

## Why does java -jar fail after a successful build?

Compilation can succeed even when a JAR has no executable entry point. Inspect the manifest in the archive that the deployment job actually selected. A library may have no Main-Class at all.

A missing main manifest attribute suggests the wrong packaging goal or artifact. A missing class after startup suggests an incomplete runtime classpath. Compare the ordinary archive and the executable archive in a Spring Boot build before changing the application code.
