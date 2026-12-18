# Database Migrations

A new signup records its creation time. Older accounts have no timestamp. A migration that succeeds on an empty development database can fail on the first populated table.

## How do you add a required field to old rows?

Start with a nullable column so existing rows stay readable. Deploy code that writes timestamps for new accounts. Backfill older rows only where an authoritative record exists. Recording today’s date for every old account would distort retention reports.

```sql
-- V2__add_creation_time.sql
ALTER TABLE users ADD COLUMN created_at TIMESTAMP;
```

Count rows where created_at is null after the backfill. If some dates cannot be recovered, decide how the product should represent an unknown date. Enforce NOT NULL in a later migration only when all writers and stored rows meet the rule.

[Related lesson — Stage 11 - Database Migrations with Flyway and Liquibase](/en/category/it-tech/articles/jpa/database-migrations)
