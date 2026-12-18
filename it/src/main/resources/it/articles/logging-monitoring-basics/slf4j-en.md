# How SLF4J Connects Java Code to a Logger

SLF4J gives application code a logging interface. A provider such as Logback decides how enabled messages are formatted and where they go. This separation lets a library log an event without choosing the host application’s file layout.

## How does a Java message reach the console?

The logger name comes from UserService. The placeholder receives the ID when the message is formatted. With user 42, the message reads “User created id=42”. Keep the event text stable so operators can search across requests.

```java
private static final Logger log = LoggerFactory.getLogger(UserService.class);
log.info("User created id={}", user.getId());
```

Temporarily set the effective level to WARN. The INFO line disappears, but Java still evaluates the argument before the method call. Avoid expensive lookups inside logging arguments. If no events appear at any level, inspect the runtime provider and startup diagnostics.
