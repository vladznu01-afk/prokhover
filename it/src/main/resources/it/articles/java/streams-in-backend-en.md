# Stream API in Backend

How to use Java streams in backend code to select objects, transform data and prepare a response for the client.

## Try the example in Java 17 or later

~~~java
import java.util.List;

class Example {
    public static void main(String[] args) {
        record Order(long userId, String item) {}
        var orders = List.of(new Order(7, "pen"), new Order(8, "book"));
        System.out.println(orders.stream().filter(o -> o.userId() == 7).map(Order::item).toList());
    }
}
~~~

Expected output

~~~text
[pen]
~~~

## How the result is built

The first operation keeps the order for user 7. The second extracts its item. If you extract the item first, the following operation only sees a string and cannot check the user ID.

![Java streams and lambdas](/it-assets/images/java/diagrams/stream-pipeline.avif)

## Change one thing

Select user 9 instead. The list is empty because no order matches. This example operates on data already in memory. For a large table, apply the selection in the database query.

[Java Stream filter() and Predicate Examples](/en/category/it-tech/articles/java/filter)
