# Stage 4 - Sorting

Sorting looks simple until two rows have the same value. If an API sorts orders only by `createdAt`, rows created at the same second can move between pages. Stable sorting means the order is deterministic. A common pattern is to sort by the requested field and then by a unique field such as `id`. The API should also restrict sortable fields, because sorting by every database column can expose internal model details and create slow queries.

![Stage 4 - Sorting](/it-assets/images/api-design/sorting.avif)

## How should equal prices be ordered?

A comparison screen shows the cheapest product first. Two products cost the same. Without a second sorting rule their order may change between requests.

```text
GET /products?sort=price,asc&sort=id,asc
Expected IDs for prices {4:10, 2:10, 8:12} → 2, 4, 8
```

The first key orders by price. The next key resolves a tie using the smaller ID. Reverse only the price direction. The result becomes 8, 2, 4 because the secondary direction stays ascending. Document supported fields, default order and treatment of missing prices.

## Terms in the contract

| Concept | Meaning |
| --- | --- |
| sort field | Allowed field used for ordering |
| direction | asc or desc |
| tie-breaker | Extra field that makes order stable |
| default sort | Server choice when client omits sorting |

[Related lesson — Sorting REST Results with Spring Pageable](/en/category/it-tech/articles/rest-api-spring-boot/sorting)
