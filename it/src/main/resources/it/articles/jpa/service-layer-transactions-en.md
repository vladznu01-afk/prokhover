# Stage 12 - Transactions in the Service Layer

A transaction should wrap a complete business operation, not a random repository call. Creating an order may reserve stock, save the order, and write an audit event; those changes must commit or roll back together.

A checkout reserves a product, writes an order and records an audit event. The placement of the transaction determines which writes can survive if the final step fails.

![Stage 12 - Transactions in the Service Layer](/it-assets/images/jpa/diagrams/transaction-boundary.avif)

## Should an audit failure cancel an order?

Assume the service is invoked through a Spring proxy and all three repositories use one local transaction. An unchecked exception escaping the audit call normally prevents the order and stock change from committing.

```java
@Service
class OrderService {
    @Transactional
    OrderResponse create(CreateOrderRequest request) {
        productService.reserve(request.productId(), request.quantity());
        Order order = orderRepository.save(Order.create(request));
        auditRepository.save(AuditEvent.orderCreated(order.id()));
        return mapper.toResponse(order);
    }
}
```

In an integration test, force the audit write to fail and query the database from a new transaction. Check both stock and orders. If the reservation actually goes to another service, this test covers only local changes. Define how to release an external reservation separately.
