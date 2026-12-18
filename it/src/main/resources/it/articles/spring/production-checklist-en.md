# Stage 20 - Production Checklist for Spring Boot APIs

A service is production-ready when it can be started, stopped, monitored, diagnosed, and rolled back without guesswork. The checklist turns hidden operational assumptions into visible requirements.

During a rolling release, one application instance stops while another starts. The key question is whether requests already in progress have enough time to finish.

![Stage 20 - Production Checklist for Spring Boot APIs](/it-assets/images/spring/diagrams/spring-application-context-beans.avif)

## Can an instance stop without losing a request?

The configuration enables health probes and requests graceful shutdown. The timeout applies to a shutdown phase. Coordinate it with the platform’s termination window and routing delay. Expose only the management information needed by the probe.

```properties
management.endpoint.health.probes.enabled=true
management.endpoints.web.exposure.include=health
server.shutdown=graceful
spring.lifecycle.timeout-per-shutdown-phase=30s
```

In staging, start a slow request, withdraw the instance from new traffic and request shutdown. Observe the response and process exit time. Repeat with a request longer than the timeout and verify that a retry cannot create a duplicate order.

[Related lesson — Health Checks with Spring Boot Actuator](/en/category/it-tech/articles/logging-monitoring-basics/actuator)
