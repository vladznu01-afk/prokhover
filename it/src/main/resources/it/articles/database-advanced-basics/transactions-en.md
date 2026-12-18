# Database Transactions

A checkout writes an order and reduces stock. Either both changes must survive or neither should. First establish whether both operations share one database transaction.

## What happens if inventory runs out after an order is saved?

Assume an external caller enters this Spring-managed method through its proxy. The reservation writes to the same database and throws an unchecked exception on insufficient stock. If the exception escapes, Spring’s default rollback rules undo the order write too.

```java
@Transactional
public void placeOrder(Order order) {
    orderRepository.save(order);
    inventory.reserve(order.items());
}
```

Test the failure using a separate read after the transaction ends. Catching and swallowing the exception can change the outcome. A remote warehouse API also needs its own recovery protocol because a local rollback cannot reverse a remote reservation. See [Spring’s rollback rules](https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative/rolling-back.html).

[Related lesson — Stage 12 - Transaction Boundaries](/en/category/it-tech/articles/architecture/transaction-boundaries)
