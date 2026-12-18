# Pagination with Pageable

A directory contains 13 users and the client requests ten at a time. Spring Data’s default page numbering begins at zero, so page 1 starts after the first ten rows.

## Why does the second page contain only three users?

Supply a Pageable with page number 1, size 10 and a stable order by ID. The repository returns a Page containing the final three records. Mapping it to response objects preserves the page metadata.

```java
Pageable pageable = PageRequest.of(1, 10, Sort.by("id"));
Page<UserResponse> result = repository.findAll(pageable).map(mapper::toResponse);
```

Check that the content size is 3, totalElements is 13 and totalPages is 2. A Page may require a count query. If the interface only needs to know whether another batch exists, investigate a Slice and compare the SQL.
