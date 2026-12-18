# First CI Pipeline

Start with a Maven project whose wrapper and tests are committed. A first pipeline should answer one question on every proposed change. Can a clean machine run this test suite?

## Will a broken test stop the build?

Save the workflow as .github/workflows/test.yml. Checkout supplies the files, setup-java selects the JDK, and the final command runs the project’s wrapper from the repository root.

```yaml
name: Test Java
on: pull_request
permissions:
  contents: read
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-java@v6
        with:
          distribution: temurin
          java-version: '21'
      - run: ./mvnw test
```

On a practice branch, change one expected value so a test fails. Open a pull request and find the assertion in the run log. Restore the expected value and compare the two runs. If both are green, check whether Maven discovered that test.
