# Primary Keys, Foreign Keys and Relationships

An order has its own identity and a link to the customer who placed it. A primary key protects the first fact, while a foreign key checks the second.

## Can an order point to a missing customer?

Assume users already contains customer 7. Orders 101 and 102 can both refer to 7 because the order IDs differ. Reusing order ID 101 violates the primary key. Referring to missing user 99 violates the foreign key.

```sql
CREATE TABLE orders (
    id BIGINT PRIMARY KEY,
    user_id BIGINT NOT NULL REFERENCES users(id)
);
```

Try leaving user_id empty in a test insert. NOT NULL rejects the missing relationship even if no user ID was supplied. Now consider deleting customer 7. With the default constraint and dependent orders still present, the deletion cannot complete. Decide how historical orders should be retained before changing that rule.
