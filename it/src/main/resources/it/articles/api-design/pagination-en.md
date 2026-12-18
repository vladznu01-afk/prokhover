# Stage 3 - Pagination

Pagination exists because returning an unbounded list is dangerous. A table can grow from one hundred rows to ten million rows while the API contract still looks the same. Without pagination, one request can become slow, memory-heavy, and unstable for both server and client. Good pagination gives the client a predictable page size, a clear position in the result set, and enough metadata to request the next part without guessing.

![Stage 3 - Pagination](/it-assets/images/api-design/pagination.avif)

## Why did the same order appear on two pages?

The first page of a newest-first feed contains IDs 9 and 8. Someone inserts order 10 before the second request. An offset of two now skips 10 and 9, so the next page begins with 8 again.

```text
GET /orders?limit=2
GET /orders?limit=2&beforeId=8
```

With monotonically increasing IDs sorted descending, the second request selects IDs below 8. It returns 7 and 6 even after the insert. For ordering by time, a cursor must also distinguish equal timestamps. Document how the client knows it has reached the last page.

## Terms in the contract

| Concept | Meaning |
| --- | --- |
| page | Zero-based or one-based page number |
| size | Maximum items per page |
| totalElements | Number of matching records when known |
| next | Link or cursor for the next page |

[Related lesson — Stage 14 - Pagination, Sorting, and Filtering](/en/category/it-tech/articles/spring/pagination-sorting-filtering)
