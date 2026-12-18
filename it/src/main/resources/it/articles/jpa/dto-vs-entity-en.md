# Stage 10 - DTO vs Entity in Backend APIs

A JPA entity describes persistence. A DTO describes the API. Returning entities directly can leak internal fields, trigger lazy loading, create circular JSON, and make database changes break clients.

A receipt should show an ID, a status and a total. A persistence entity also carries internal notes and a collection of line items. The response type is a useful place to limit what leaves the service.

![Stage 10 - DTO vs Entity in Backend APIs](/it-assets/images/jpa/diagrams/entity-table-mapping.avif)

## What gets loaded when a receipt becomes JSON?

The mapper copies a few values to a record. If total() traverses a lazy collection, that apparently simple call may still read the database. Compute the total while the required data is available or project an aggregate directly.

```java
@Entity
class OrderEntity {
    @OneToMany(fetch = FetchType.LAZY)
    private List<OrderLineEntity> lines;
    private String internalComment;
    // ID, status, accessors and total calculation omitted.
}

record OrderResponse(Long id, String status, BigDecimal total) {}

OrderResponse toResponse(OrderEntity entity) {
    return new OrderResponse(entity.getId(), entity.getStatus().name(), entity.total());
}
```

Capture both the JSON and the SQL for two orders with different line counts. Confirm that internalComment never appears, and count the queries triggered by calculating the totals. A small response can still be expensive to construct.

[Related lesson — Stage 9 - DTO Boundaries](/en/category/it-tech/articles/architecture/dto-boundaries)
