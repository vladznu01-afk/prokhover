# How GitHub Actions Runs a Workflow on Push

A workflow can listen for both pushes and pull requests. A commit to a branch with an open pull request may satisfy both triggers. The event name in each run tells you which rule fired.

## Why did one change start two runs?

This workflow checks proposed changes on pull requests and checks the integrated revision when it reaches main. Each job gets a runner. Steps inside one job share its workspace, while separate jobs need an explicit way to exchange files.

```yaml
name: Verify
on:
  push:
    branches: [main]
  pull_request:
permissions:
  contents: read
jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - run: ./mvnw verify
```

Trace a feature branch through three events. A push before opening a pull request does not match the main filter. Opening the request schedules a check. Merging into main schedules another check against the resulting branch revision.
