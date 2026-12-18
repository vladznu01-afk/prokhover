# Why Logging Matters

A customer presses Sign up twice because the first request seems to hang. To find out what happened, separate the moment the server received the request from the moment the account became permanent.

## Did the registration finish?

Generate a request identifier at the edge and carry it through the operation. Write the completion event only after the account transaction commits. For a rejected attempt, record a safe reason code and the same request identifier.

```java
log.info("Registration started requestId={}", requestId);
// After the account transaction commits:
log.info("Registration complete requestId={}", requestId);
```

Look for the two attempts separately. A start without a finish might mean a crash, lost log records or a request still running. Check the stored account before retrying. You can reconstruct this sequence without including the customer’s email or password.

[Related lesson — Stage 17 - Logging and Correlation IDs](/en/category/it-tech/articles/spring/logging-correlation-ids)
