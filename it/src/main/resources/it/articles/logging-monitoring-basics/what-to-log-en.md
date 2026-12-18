# What to Log

A shopper asks whether a purchase was accepted. Support needs to connect a request to an order and an outcome. Copying the full checkout payload into logs would also collect private details unrelated to that question.

## Can support trace an order without seeing its contents?

Record a stable event name and the minimum identifiers required to locate the transaction. Restrict access and retention even for identifiers. For failures, use an approved reason code and keep the request ID available for investigation.

```java
log.info("Order created orderId={} userId={}", orderId, userId);
// never log password, JWT, or card number
```

Try a test checkout containing a distinctive fake secret. Search application logs, exception output and the collector for that marker. If it appears, remove the source of the exposure and repeat the test. See the [OWASP logging guidance](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html).
