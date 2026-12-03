# Stage 11 - Database Migrations with Flyway and Liquibase

Backend code becomes hard to maintain when important behavior is hidden in random controller methods. This article focuses on versioned database migrations. The topic looks technical, but the real question is practical: what happens when a real client sends a real request and something is incomplete, too large, forbidden, slow, or inconsistent?

Database schema is part of the application. If developers change tables manually, environments drift. Migrations make schema changes repeatable, reviewable, and tied to the code version.

![Stage 11 - Database Migrations with Flyway and Liquibase](/it-assets/images/jpa/diagrams/entity-table-mapping.avif)

## The picture to keep in your head

Think about a small online shop. A user opens the frontend, clicks a button, and the browser calls the backend. The backend receives HTTP data, converts it into Java objects, checks rules, touches the database, and returns JSON. If each step has a clear owner, the system is understandable. If every step is mixed in one method, the first production incident becomes painful.

For this topic the sequence is:

1. V1 creates table.
2. V2 adds column.
3. V3 inserts seed data.
4. Flyway runs in order.

| Part | Responsibility |
| --- | --- |
| Entity | Persistence object managed by Hibernate. |
| Transaction | Boundary where database changes commit or roll back together. |
| Mapper | Converts persistence shape into API shape. |
| Migration | Versioned database change stored with application code. |

## Concrete Spring example

```
-- V2__add_order_status.sql
ALTER TABLE orders ADD COLUMN status VARCHAR(30) NOT NULL DEFAULT 'NEW';
CREATE INDEX idx_orders_status_created_at ON orders(status, created_at);

-- V3__seed_admin_role.sql
INSERT INTO roles(name) VALUES ('ADMIN') ON CONFLICT DO NOTHING;
```

The code is intentionally small because the important part is the boundary. The controller should not quietly decide business rules that belong in the service. The service should not depend on servlet objects. The repository should not know which JSON field name the frontend expects. When the boundary is clean, the same behavior can be documented, tested, and changed without touching every layer.

## Why it matters

In a demo project, many shortcuts look harmless. Returning all records is fine when there are five rows. Returning an entity is fine until it contains a hidden field. Logging without a request id is fine until several users fail at the same time. Running against a manually created database is fine until staging has a different schema. Production work is mostly about removing these hidden assumptions before they become incidents.

The simplest useful rule is this: make the behavior explicit at the edge, enforce it in the right layer, and keep the public contract stable. If the frontend knows the request format, response format, and error behavior, it can work confidently. If tests exercise the same contract, refactoring becomes safer. If logs and configuration reflect the same design, operations become less dependent on guesswork.

## Common mistakes

- Putting the whole use case into a controller method.
- Letting persistence details leak into the API contract.
- Handling the happy path but leaving failure behavior undefined.
- Using a local shortcut that cannot work in staging or production.
