# Stage 6 - KISS Principle

KISS means Keep It Simple. In backend architecture this does not mean writing careless code. It means choosing the simplest design that clearly handles today's requirements. A simple design has fewer moving parts, fewer hidden rules, and fewer places where a new developer has to ask why something exists.

![Stage 6 - KISS Principle](/it-assets/images/architecture/kiss-principle.avif)

## How many moving parts does a delivery estimate need?

A local shop ships in two days and adds one day for remote addresses. There are exactly two outcomes. A direct expression makes both visible during review.

```java
int deliveryDays(boolean remote) {
    return remote ? 3 : 2;
}
```

Write down the two cases before adding a rule engine. Now suppose Sundays do not count. The question has changed from a duration to a calendar date. Introduce a calendar calculation with explicit weekend examples when that requirement arrives. Keep the original estimate easy to verify.
