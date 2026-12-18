# Sorting REST Results with Spring Pageable

A directory sorts by name, then by account creation time. If both values tie, a page boundary can split the tied rows differently on repeated reads.

## Why did two users with the same name swap places?

Spring Data can bind repeated sort parameters into an ordered list. Here the name is ascending and equal names use the newest creation time first. Append sort=id,asc to give tied accounts a unique final order.

```java
@GetMapping
Page<UserResponse> find(Pageable pageable) { return service.find(pageable); }
// /api/users?sort=name,asc&sort=createdAt,desc
```

Create two users named Sam with the same timestamp and IDs 8 and 12. With the final ascending key, 8 comes first. Check that the service accepts only supported public sort fields and that a missing sort still produces a stable default.

[Related lesson — Stage 4 - Sorting](/en/category/it-tech/articles/api-design/sorting)
