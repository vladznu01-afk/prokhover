# Stage 9 - DTO Boundaries

A DTO, or Data Transfer Object, is a model used to move data across a boundary. In API design that boundary is often between the server and the client. DTOs are important because database entities are built for persistence, while API responses are built for clients, security, stability, and clear contracts.

![Stage 9 - DTO Boundaries](/it-assets/images/architecture/dto-boundaries.avif)

## Can a customer change an internal flag?

The account editor lets a customer change a display name. The database row also contains an ID and a staff flag. Design the edit request around the one permitted operation.

```java
record RenameRequest(String displayName) {}
record ProfileView(long id, String displayName) {}
```

Resolve the account from the signed-in session and copy the new name into that account only. The view returns the stable ID and updated name. Send a test request with an extra staff field and verify that it cannot grant privileges, whether the JSON parser rejects or ignores unknown fields.

[Related lesson — Stage 10 - DTO vs Entity in Backend APIs](/en/category/it-tech/articles/jpa/dto-vs-entity)
