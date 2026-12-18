# Stage 10 - Mapper Strategies

A mapper converts data between models: entity to DTO, request DTO to command, domain object to response, or external API payload to internal model. Mapping looks boring until it leaks lazy-loading problems, security fields, null semantics, or accidental changes from one layer into another.

![Stage 10 - Mapper Strategies](/it-assets/images/architecture/mapper-strategies.avif)

## Where should a price change units?

The database stores cents. A reporting API needs a decimal amount. A mapper makes the conversion visible and gives reviewers one place to inspect the unit change.

```java
record PriceView(BigDecimal amount, String currency) {}
PriceView usd(long cents) {
    return new PriceView(BigDecimal.valueOf(cents, 2), "USD");
}
```

For 105 cents the output is 1.05 USD. Check 1, 100 and 105 cents. Integer division by 100 would silently discard the fraction. A generated mapper can handle fields with identical meanings, while an explicit conversion keeps the monetary assumption easy to test.

[Related lesson — Stage 13 - Mapping Strategies and Lazy Loading](/en/category/it-tech/articles/jpa/mapping-strategies)
