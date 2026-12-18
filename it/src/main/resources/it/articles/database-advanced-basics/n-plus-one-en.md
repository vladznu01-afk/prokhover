# N+1 Problem

The order list loads in one query. Printing each receipt then reads its line items. With ten unloaded collections and a separate query per collection, the printer makes eleven trips to the database.

## How many queries print ten receipts?

This JPQL example requests the lines with their orders. A left fetch join includes an empty order. The database still produces a row for each matching line, so fewer queries can mean more data per query.

```java
@Query("select distinct o from PurchaseOrder o " +
       "left join fetch o.items where o.user.id = :userId")
List<PurchaseOrder> findWithItems(@Param("userId") long userId);
```

Record the SQL count for one order and then for ten in fresh sessions. Include a receipt with no items and another with five. Confirm that both appear once. For a paged list, consider paging order IDs first and fetching lines for only those IDs.

[Related lesson — Lazy vs Eager Loading in JPA](/en/category/it-tech/articles/database-advanced-basics/lazy-eager)
