# Stage 2 - Clean Architecture

Clean Architecture starts from one uncomfortable observation: frameworks change, databases change, delivery mechanisms change, but business rules should not be rewritten every time that happens. It places the core use cases and domain rules inside the system and pushes frameworks, web controllers, databases, and external services toward the outside.

![Stage 2 - Clean Architecture](/it-assets/images/architecture/clean-architecture.avif)

## Can the return policy run without a web server?

A shop accepts a return for 30 days after delivery. Both the website and a support tool must reach the same decision. Put the date comparison in a policy that takes ordinary values and returns a decision.

```java
boolean eligible(LocalDate delivered, LocalDate today) {
    return !today.isBefore(delivered)
        && !today.isAfter(delivered.plusDays(30));
}
```

The caller retrieves the delivery date and supplies today in the shop’s time zone. Test the delivery date, day 30 and day 31 without a database. Now replace the HTTP endpoint with a command-line tool. Only the code that gathers inputs and presents the answer should change.
