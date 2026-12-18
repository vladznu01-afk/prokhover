# Stage 18 - Spring Boot Integration Testing

An integration test exercises several components together. In an order service, the test can follow a JSON request through validation and persistence to a particular database row.

A controller test can pass against an in-memory database while the production migration fails on PostgreSQL. An integration test should demonstrate which database it reached.

![Stage 18 - Spring Boot Integration Testing](/it-assets/images/spring/diagrams/spring-testing-pyramid.avif)

## Did the test actually use PostgreSQL?

The container supplies a temporary PostgreSQL instance. With Spring Boot’s Testcontainers integration on the test classpath, ServiceConnection supplies the connection details. RANDOM_PORT starts the HTTP server on an available port.

```java
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@Testcontainers
class OrderApiIT {
    @Container
    @ServiceConnection
    static PostgreSQLContainer<?> db = new PostgreSQLContainer<>("postgres:16");

    @LocalServerPort int port;
    // Use this port for the test client.
}
```

Send an order to the assigned port, capture the ID from the response and read that row through the configured data source. Check the database product name as well. A request handled on another thread can commit independently of the test transaction, so isolate or clean up test data.
