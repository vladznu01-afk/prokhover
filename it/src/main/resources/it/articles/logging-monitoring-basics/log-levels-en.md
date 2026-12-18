# Log Levels

A busy checkout receives thousands of requests. A developer debugging a query and the operator responding to a payment outage need different amounts of detail.

## Which message deserves an alert?

DEBUG records a diagnostic count. INFO marks an expected milestone. WARN flags an unusual condition the application handled. ERROR reports an operation that failed. Pick the level according to what happened to the operation, including any successful recovery.

```java
log.debug("Loaded {} products", count);
log.info("Checkout complete orderId={}", orderId);
log.warn("Retrying payment requestId={}", requestId);
log.error("Payment unavailable requestId={}", requestId);
```

Suppose the first provider times out and a second provider completes payment. A warning about the retry and a completion event explain the outcome. If both fail, record one terminal failure. Alert on repeated failures or customer impact rather than every retry.
