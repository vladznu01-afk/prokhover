# Health Checks with Spring Boot Actuator

Spring Boot Actuator exposes operational information. A load balancer checking whether traffic can reach an instance needs a small health response. An engineer investigating latency may also need measurements.

## Can the service answer a health check?

This configuration limits web exposure to health. With Actuator installed and default routing, check /actuator/health on the management interface. Endpoint exposure and access permissions are separate decisions. Keep detailed diagnostics restricted to authorized operators.

```properties
management.endpoints.web.exposure.include=health
```

Test from the monitoring network and from an ordinary client. Confirm that the probe receives the intended response and that the client cannot read sensitive details. Check [Spring Boot’s endpoint documentation](https://docs.spring.io/spring-boot/reference/actuator/endpoints.html) before exposing additional endpoints.

[Related lesson — Stage 20 - Production Checklist for Spring Boot APIs](/en/category/it-tech/articles/spring/production-checklist)
