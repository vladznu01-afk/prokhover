# Stage 12 - Transaction Boundaries

Transaction boundaries decide which operations are part of one database transaction. This is an architectural decision, not just an annotation detail. If the boundary is too small, related changes can commit separately and leave inconsistent data. If it is too large, locks live too long and unrelated work becomes harder to reason about.

![Stage 12 - Transaction Boundaries](/it-assets/images/architecture/transaction-boundaries.avif)

## When should a confirmation email leave the system?

A checkout emails the customer before the database commit. If the commit fails, the customer has a receipt for an order that never existed. Reversing the calls creates a different gap if the process stops immediately after committing.

```java
@Transactional
public void place(Order order) {
    orders.save(order);
    outbox.save(Confirmation.forOrder(order.id()));
}
```

Here the order already has an ID. The order and pending notification share one database transaction. A separate worker delivers committed notifications. If delivery succeeds but recording success fails, the worker may retry. Give the notification a stable key and arrange deduplication at the delivery boundary.

[Related lesson — Database Transactions](/en/category/it-tech/articles/database-advanced-basics/transactions)
