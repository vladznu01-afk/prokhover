# Stage 3. SELECT, Filtering, Sorting, and Result Shape

In this topic, syntax alone is not enough. You need execution logic. A read query works like a pipeline: choose columns, choose source table, filter rows, sort result, limit output size.

![SELECT flow diagram](/it-assets/images/sql/diagrams/select-filter-order.avif)

Base skeleton:

```sql
SELECT ...
FROM ...
WHERE ...
ORDER BY ...
LIMIT ...;
```

Below, each block is explained in detail.

## Block 1. `SELECT`: output shape and why it matters

`SELECT` defines the final response structure.

```sql
SELECT id, user_id, amount, status, created_at
FROM orders;
```

Why explicit columns matter:
1. Less unnecessary data transfer.
2. Clear API/report contract.
3. Lower risk of accidental sensitive-field exposure.

Common beginner mistake: using `SELECT *` everywhere. Acceptable for quick debugging, not ideal for production endpoints.

### Aliases in SELECT

```sql
SELECT
  id AS order_id,
  amount AS order_amount
FROM orders;
```

Aliases improve output readability for frontend and DTO mapping.

## Block 2. `WHERE`: what conditions are and how filtering works

`WHERE` filters rows and answers: “Which records should remain?”

```sql
SELECT id, amount, status
FROM orders
WHERE status = 'PAID';
```

Only paid orders remain.

### Combining conditions

```sql
SELECT id, user_id, amount, status, created_at
FROM orders
WHERE status = 'PAID'
  AND amount >= 500
  AND created_at >= DATE '2026-05-01';
```

All conditions must be true.

Alternative with `OR` and `IN`:

```sql
WHERE status = 'PAID' OR status = 'SHIPPED'
```

```sql
WHERE status IN ('PAID', 'SHIPPED')
```

### `WHERE` and `NULL`

```sql
-- wrong
WHERE paid_at = NULL

-- correct
WHERE paid_at IS NULL
```

`WHERE` runs before sorting and before `LIMIT`, so filtering strongly affects performance and result size.

## Block 3. `ORDER BY`: why sorting is critical

`ORDER BY` defines row order. Without it, order is not guaranteed.

```sql
SELECT id, amount, created_at
FROM orders
WHERE status = 'PAID'
ORDER BY created_at DESC;
```

`DESC` = newest first, `ASC` = oldest first.

### Why one sort key is often not enough

If several rows have the same `created_at`, order can be unstable. Add a tie-breaker:

```sql
ORDER BY created_at DESC, id DESC
```

This is essential for stable pagination.

## `LIMIT`: output size control

`LIMIT` caps number of returned rows.

```sql
SELECT id, user_id, amount, status, created_at
FROM orders
WHERE status = 'PAID'
ORDER BY created_at DESC, id DESC
LIMIT 5;
```

Why `LIMIT` is useful:
- protects API from oversized responses;
- reduces network and client load;
- keeps list behavior predictable.

## Full query walkthrough

```sql
SELECT id, user_id, amount, status, created_at
FROM orders
WHERE status = 'PAID'
ORDER BY created_at DESC, id DESC
LIMIT 5;
```

Logical execution:
1. Read from `orders`.
2. Keep only `PAID` rows.
3. Sort newest to oldest.
4. Break ties by `id`.
5. Return first 5 rows.

## Example output

| id | user_id | amount | status | created_at |
| --- | --- | --- | --- | --- |
| 15 | 2 | 900.00 | PAID | 2026-05-10 12:15 |
| 14 | 1 | 1200.00 | PAID | 2026-05-10 11:01 |
| 12 | 2 | 700.00 | PAID | 2026-05-10 10:40 |
| 9 | 1 | 450.00 | PAID | 2026-05-10 10:05 |
| 7 | 3 | 300.00 | PAID | 2026-05-10 09:58 |

## Common beginner mistakes

1. `SELECT *` instead of explicit columns.
2. No `ORDER BY` for user-facing lists.
3. Wrong `NULL` check (`= NULL` instead of `IS NULL`).
4. Too broad `WHERE` conditions.
5. Missing `LIMIT` on large datasets.
