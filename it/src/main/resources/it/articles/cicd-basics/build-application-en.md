# Packaging a Java Application with Maven

The tests passed, but the release job cannot find a file to deploy. Check the output of the module that contains the application. In a Maven project with JAR packaging, the package phase runs earlier lifecycle phases, including unit tests, before assembling the archive.

## What did Maven actually build?

The wrapper selects the Maven version configured by the project. Look for the application JAR under that module’s target directory. A multi-module project may also produce libraries, source archives and test fixtures. Picking the first matching file can ship the wrong one.

```bash
./mvnw package
ls -lh target/*.jar
```

Record the expected filename and its checksum in the build job. After downloading the artifact in the next job, compare the checksum before running a smoke test. A mismatch tells you to investigate the handoff before debugging startup.
