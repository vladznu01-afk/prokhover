# Choosing a Composite Index for Order Searches

A customer opens a list of paid orders. Support staff also search across all orders by status. The same two columns appear in both screens, yet their lookup patterns differ.

## Which column should come first in an order index?

A composite B-tree orders entries by user and then by status within each user. With user 17 selected, the database can narrow the range to that user and then to paid rows. A search by status alone may have to visit many user groups.

```sql
CREATE INDEX idx_orders_user_status
ON orders(user_id, status);
```

Compare plans for a single customer, a customer plus status, and status alone on representative data. A small table may still favor a scan. Before adding another index, measure its storage and the extra work on inserts. See [PostgreSQL’s multicolumn index guide](https://www.postgresql.org/docs/current/indexes-multicolumn.html).

[Related lesson — Stage 6. Indexes: Why One Query Is Fast and Another Is Slow](/en/category/it-tech/articles/sql/indexes)
