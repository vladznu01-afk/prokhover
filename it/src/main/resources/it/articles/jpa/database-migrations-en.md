# Stage 11 - Database Migrations with Flyway and Liquibase

Database schema is part of the application. If developers change tables manually, environments drift. Migrations make schema changes repeatable, reviewable, and tied to the code version.

A fresh database can hide a migration bug. The application also needs to load orders saved by the previous release, including rows that have no status.

![Stage 11 - Database Migrations with Flyway and Liquibase](/it-assets/images/jpa/diagrams/entity-table-mapping.avif)

## Will an old order survive a schema upgrade?

Flyway can apply the following SQL as a versioned file. With Liquibase, place the same change in a tracked changeset. Pick one tool to own this change. In this PostgreSQL migration, the default supplies NEW to historical rows. That makes the column readable, but it can mislabel orders that were already shipped. Confirm the meaning with real historical states before adopting a default.

```sql
-- V2__add_order_status.sql
ALTER TABLE orders ADD COLUMN status VARCHAR(30) NOT NULL DEFAULT 'NEW';
CREATE INDEX idx_orders_status_created_at ON orders(status, created_at);
```

Run an upgrade test with one shipped order and one pending order. Read both through the updated entity mapping. If their states collapse into NEW, plan a backfill from the shipment history before relying on the new filter.

[Related lesson — Database Migrations](/en/category/it-tech/articles/database-advanced-basics/database-migrations)
