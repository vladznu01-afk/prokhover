# How Liquibase Applies Changesets from a Changelog

A release adds a flag to existing accounts. Liquibase groups related changes into a changeset and records which changesets have already run.

## How does Liquibase recognize an applied change?

Place this XML fragment inside a databaseChangeLog. Liquibase identifies the changeset by its ID, author and file path, which can be set logically. It records the result in DATABASECHANGELOG. Keep that identity stable when reorganizing files.

```xml
<changeSet id="2" author="team">
    <addColumn tableName="users">
        <column name="active" type="boolean"/>
    </addColumn>
</changeSet>
```

After applying the change to a populated test table, inspect a preexisting row. The new column allows null, so an unknown state can differ from false. If the business rule requires a definite answer, define a backfill and constraint in a follow-up changeset.

[Related lesson — How Flyway Tracks SQL Migrations](/en/category/it-tech/articles/database-advanced-basics/flyway)
