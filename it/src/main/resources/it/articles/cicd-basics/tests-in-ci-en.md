# Running Tests in CI

A failing test stops the normal sequence of steps. If report upload runs only after success, the very run you need to inspect has no downloadable results.

## Where did the failed assertion go?

In this Maven job, Surefire writes XML reports under target/surefire-reports. The upload step runs even after a test failure. A compile error can occur before any report exists, which explains the warning in that case.

```yaml
- name: Run unit tests
  run: ./mvnw test
- name: Publish test reports
  if: always()
  uses: actions/upload-artifact@v4
  with:
    name: surefire
    path: target/surefire-reports/*.xml
    retention-days: 3
```

Open the XML file for the failing class and compare the expected and actual values. The workflow should still be marked as failed. Check reports for sensitive test data and set a short retention period before enabling uploads.

[Related lesson — Failed Pipeline: Finding the Problem](/en/category/it-tech/articles/cicd-basics/failed-pipeline)
