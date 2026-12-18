# Lazy vs Eager Loading in JPA

## Why does opening an order run another query?

An order history screen shows only numbers and dates. Opening a receipt adds the products in that order. How can Hibernate load just the data each screen needs?

Hibernate maps database rows to Java objects. One order can have many line items. In this example the order is a PurchaseOrder object, and its items field holds the lines on the receipt.

```java
@OneToMany(fetch = FetchType.LAZY)
private List<OrderItem> items;
```

## Change only the fetch strategy

Load the same order in a fresh session each time. With LAZY, Hibernate can leave the collection unloaded. Reading the order date then needs no item rows. Iterating over the items for the receipt can trigger a second query that selects lines by order ID.

Change LAZY to EAGER. The provider must now fetch the collection when loading the order, even for the history screen. It can use a join or separate queries. [Jakarta Persistence](https://jakarta.ee/specifications/platform/10/apidocs/jakarta/persistence/FetchType.html) allows a provider to fetch lazy data early, so check the SQL log to see what happened.

## Count the queries for three orders

Suppose one query returns three orders. With an empty cache, no batching and a separate query for each unloaded collection, printing all three receipts takes four queries. This is the N+1 problem. One query finds the orders and another runs for each order.

For a single receipt, ask for the items explicitly in the JPQL query, which uses Java entity and field names.

```sql
select distinct o from PurchaseOrder o
left join fetch o.items where o.id = :id
```

The left join keeps the order even when its receipt has no lines. Test with an empty order and one with two lines. Check that both orders can be found and that reading the lines after the query triggers no further item lookup.

## What if the session has closed?

If the view first reads an unloaded collection after the session closes, Hibernate can throw [LazyInitializationException](https://docs.hibernate.org/orm/6.6/javadocs/org/hibernate/LazyInitializationException.html). Build the receipt while the session is open and pass the finished data to the view. Keep the history query limited to the fields that screen displays.
