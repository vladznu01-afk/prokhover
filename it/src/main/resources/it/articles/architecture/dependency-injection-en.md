# Stage 11 - Dependency Injection

Dependency Injection means an object receives what it needs from the outside instead of constructing those dependencies itself. In Spring this usually happens through constructor injection. The idea is bigger than Spring: code becomes easier to test and change when dependencies are explicit.

![Stage 11 - Dependency Injection](/it-assets/images/architecture/dependency-injection.avif)

## How can a test choose the current time?

A voucher expires at midnight. A test that reads the machine clock might pass today and fail tomorrow. Passing a clock into the service gives the caller control over the source of time.

```java
record VoucherService(Clock clock) {
    boolean validUntil(Instant expiry) {
        return clock.instant().isBefore(expiry);
    }
}
```

Production can supply Clock.systemUTC(). A test can pass Clock.fixed with a known instant. Set the clock one second before expiry and then exactly at expiry. The second call returns false because the comparison is strict. Both calls use the same voucher code.

[Related lesson — Stage 2 — Spring Core: Bean First, Then IoC and DI](/en/category/it-tech/articles/spring/ioc-and-di-container)
