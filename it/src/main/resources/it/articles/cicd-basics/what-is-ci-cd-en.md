# What Is CI/CD?

A developer fixes the price of an order. The team needs to know whether the change works with the rest of the application and when customers will see it. Those are two separate decisions.

## Can a passing build still be waiting for release?

Continuous integration checks the change alongside the shared code. In this example a push to a practice branch triggers compilation and tests. The successful run publishes a versioned package for the next stage.

```bash
git switch -c practice/price-fix
# Edit the calculation and its test, then commit both.
git push -u origin practice/price-fix
```

With continuous delivery, the tested package is ready for an authorized release. Continuous deployment also automates that last decision when the required checks pass. Look at the running version after a green build. If the old version remains live, find the approval or deployment step.
