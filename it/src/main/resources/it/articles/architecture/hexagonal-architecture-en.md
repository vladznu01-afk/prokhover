# Stage 3 - Hexagonal Architecture

Hexagonal Architecture, also called Ports and Adapters, treats the application as a core surrounded by replaceable adapters. The core exposes ports: interfaces that describe what it needs or what it offers. Adapters implement those ports for HTTP, databases, message brokers, payment providers, files, or tests.

![Stage 3 - Hexagonal Architecture](/it-assets/images/architecture/hexagonal-architecture.avif)

## What if the parcel carrier is unavailable during a test?

The dispatch use case needs a tracking number. A port expresses that need in the shop’s vocabulary. An adapter translates it into the carrier’s request and extracts the answer.

```java
interface DispatchPort { String ship(long orderId); }
DispatchPort fakeCarrier = id -> "TEST-" + id;
```

With the fake adapter, order 42 should store TEST-42. A second fake can simulate a timeout. Check that the order stays pending until the outcome is known. Separately test the real adapter against the carrier’s sandbox so a changed response field cannot silently remove the tracking number.
