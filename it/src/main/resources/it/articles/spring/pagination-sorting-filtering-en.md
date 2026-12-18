# Stage 14 - Pagination, Sorting, and Filtering

Returning all rows works with ten records and fails with ten million. A backend list endpoint needs page size limits, stable sorting, and explicit filters that match indexed database access patterns.

A dashboard promises the latest twenty paid orders. Loading twenty orders and then discarding unpaid rows can leave empty space even when many older paid orders exist.

![Stage 14 - Pagination, Sorting, and Filtering](/it-assets/images/spring/diagrams/spring-layered-application-flow.avif)

## Why is the first page missing paid orders?

The controller receives a status and a page request. The service must apply the status constraint in the database before limiting the rows. Sort by creation time and add a unique ID as a tie-breaker.

```java
@GetMapping("/api/orders")
Page<OrderResponse> list(
    @RequestParam(required = false) OrderStatus status,
    @PageableDefault(size = 20, sort = "createdAt", direction = Sort.Direction.DESC) Pageable pageable
) {
    return orderService.list(status, pageable);
}
```

Seed 25 paid orders and 10 newer unpaid ones. The first filtered page should contain 20 paid orders and the second five. Check that the total count is 25. An unfiltered count can create a misleading extra page.

[Related lesson — Stage 3 - Pagination](/en/category/it-tech/articles/api-design/pagination)
