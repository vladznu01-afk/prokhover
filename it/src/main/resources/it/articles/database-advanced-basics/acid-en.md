# ACID Properties Explained with a SQL Transaction

A warehouse moves three boxes between shelves. How do the four ACID properties protect a SQL transaction if the move is interrupted?

## A transfer in PostgreSQL

Use a fresh session for this example. The temporary table lasts only for this session. We start with ten boxes on shelf 1 and four on shelf 2.

~~~sql
CREATE TEMP TABLE stock (
    id int PRIMARY KEY,
    quantity int NOT NULL CHECK (quantity >= 0)
);
INSERT INTO stock VALUES (1, 10), (2, 4);

BEGIN;
UPDATE stock SET quantity = quantity - 3 WHERE id = 1;
UPDATE stock SET quantity = quantity + 3 WHERE id = 2;
COMMIT;

SELECT * FROM stock ORDER BY id;
~~~

The result is 7 and 7. Both shelves together still hold 14 boxes.

## What does each property protect?

* **Atomicity.** Replace COMMIT with ROLLBACK in a fresh run. Both updates disappear together and the balances stay at 10 and 4.
* **Consistency.** The check constraint rejects a negative quantity. It cannot catch a missing destination row. A real transfer must verify that each update affected exactly one row before committing.
* **Isolation.** With a shared table under PostgreSQL’s default Read Committed isolation, another session reading both rows in one query cannot see the uncommitted subtraction. The temporary table here is private, so it cannot demonstrate concurrent reads.
* **Durability.** For an ordinary logged table with synchronous local commits, a confirmed commit survives a database restart. A temporary table disappears when its session ends, so use a persistent test table to explore durability.

## What if shelf 2 is missing?

Change the second UPDATE to target shelf 3. PostgreSQL updates zero rows without raising an error. If you commit, the total drops to 11. The database applied both statements exactly as written. Your application must detect the missing shelf and roll back. [PostgreSQL tutorial on transactions](https://www.postgresql.org/docs/current/tutorial-transactions.html)
