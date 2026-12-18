# Stage 6 - API Versioning

Versioning exists because clients and servers are deployed independently. A mobile app, partner integration, or frontend release can continue calling an older contract long after the backend has changed. Versioning should protect clients from breaking changes, not become a place to hide every small edit. Additive changes usually do not need a new version. Removing fields, changing meaning, renaming parameters, or changing error shape usually does.

![Stage 6 - API Versioning](/it-assets/images/api-design/api-versioning.avif)

## Can an older client still display the total?

An installed mobile app treats total as an integer number of cents. A proposed release changes it to a decimal number of dollars. Even if both values are JSON numbers, the client can show a price one hundred times too small.

```text
GET /v1/orders/7  →  {"total":1250}
GET /v2/orders/7  →  {"amount":"12.50","currency":"USD"}
```

Run an old client fixture against the first response and a new one against the second. Both should display the same price. Document the units and a migration window. Track which clients still call v1 before scheduling removal.
