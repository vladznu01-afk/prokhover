# Failed Pipeline: Finding the Problem

A pipeline reports a failed test, a missing JAR and an empty deployment directory. Check the order of the jobs. The test failure may have stopped the build before a JAR could exist.

## Which failure should you investigate first?

Find the first failing step and its first useful error. Check out the failed revision in a separate working directory and match the runner’s Java version. Run the named test alone to shorten the feedback loop.

```bash
./mvnw test -Dtest=OrderServiceTest
# reproduce the failing CI step locally
```

If the test passes alone, run the full suite. A failure only after another test suggests shared state. Try reversing their order and check for leftover rows, changed time zones or a clock that depends on the current date. Verify the fix with the original failing command.

[Related lesson — Running Tests in CI](/en/category/it-tech/articles/cicd-basics/tests-in-ci)
