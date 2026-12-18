# Stage 13 - Mapping Strategies and Lazy Loading

Mapping is where you decide what data the API really needs. If a mapper accidentally walks a lazy collection, one response can trigger dozens of SQL queries or fail after the transaction is closed.

The screen needs a customer name beside an order number. A generated mapper makes the nested property look like a simple assignment, yet reading customer.name can cross a lazy relationship.

![Stage 13 - Mapping Strategies and Lazy Loading](/it-assets/images/jpa/diagrams/fetch-types.avif)

## Can a generated mapper trigger a query?

The MapStruct annotation tells the generator which nested property to read. Inspect the generated Java to find the getter chain. The mapper can only work with the objects it receives, so plan the repository fetch for this view.

```java
@Mapper(componentModel = "spring")
interface OrderMapper {
    @Mapping(target = "customerName", source = "customer.name")
    OrderDetailsResponse toDetails(Order order);
}

// The query must fetch customer before this mapper reads customer.name.
```

Compare a single receipt and a list of twenty receipts in fresh persistence contexts. Count customer lookups during mapping. If they scale with the number of orders, fetch the needed association or select the two display fields in the query.

[Related lesson — Stage 10 - Mapper Strategies](/en/category/it-tech/articles/architecture/mapper-strategies)
