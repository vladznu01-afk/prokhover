# Secrets and Environment Variables

A database integration test needs a connection string. A formatter in the same workflow has no reason to receive it. Limit the lifetime and scope of the value by attaching it to the step that opens the connection.

## Which step needs the credential?

Configure a dedicated test database credential in the repository or environment secret store. The runner resolves the expression when it prepares the step. The application reads DATABASE_URL from its environment. Keep real credentials out of workflow files and output.

```yaml
- name: Test database integration
  env:
    DATABASE_URL: ${{ secrets.TEST_DATABASE_URL }}
  run: |
    test -n "$DATABASE_URL"
    ./mvnw verify
```

To diagnose a missing value, test whether the variable is empty without printing it. Untrusted fork runs may lack repository secrets. Keep ordinary tests independent of credentials and run privileged checks only in a trusted context. See [GitHub’s guidance on secrets](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets).
