# How Flyway Tracks SQL Migrations

Two developers start with empty databases. They need the same table definition and a record of how it arrived. A versioned Flyway migration ties a SQL change to a position in the database’s history.

## Why keep the first migration unchanged?

The file V1__init.sql creates users. After a successful run, inspect Flyway’s schema history for the version and checksum. Running migrate again with the same files leaves this version in place.

```sql
-- V1__init.sql
CREATE TABLE users (id BIGINT PRIMARY KEY, email VARCHAR(255) NOT NULL);
```

Suppose the next feature needs a display name. Add V2__add_display_name.sql with an ALTER TABLE statement. Test a fresh installation and an upgrade from V1. Editing an applied V1 can cause checksum validation to fail and leaves existing installations without the intended upgrade.

[Related lesson — How Liquibase Applies Changesets from a Changelog](/en/category/it-tech/articles/database-advanced-basics/liquibase)
