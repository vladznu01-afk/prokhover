# JOIN Optimization Basics

An email lookup returns one customer. That tells us little about the cost of finding all their orders. Read the execution plan one input at a time.

## Why does finding one customer still scan orders?

The condition narrows users by email. The join then needs rows whose user_id equals the selected user’s id. An index on users.email can speed up the first search while leaving the second search unchanged.

```sql
EXPLAIN SELECT o.id, u.email
FROM orders o JOIN users u ON u.id = o.user_id
WHERE u.email = 'a@example.com';
```

In a test database, compare the plan before and after indexing orders.user_id. Look at scans on both tables, estimated rows and the join method. Repeat with a customer who owns half the orders. Reading much of the table sequentially may cost less than many indexed lookups.
