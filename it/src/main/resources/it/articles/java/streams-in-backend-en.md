# Building a Backend Response with Java Streams

An order screen needs item names and quantities for the signed-in customer. The internal records also contain customer IDs and warehouse notes. How can a service keep those fields out of its response?

## Build a separate response record in Java 17

~~~java
import java.util.List;

class OrderSummary {
    public static void main(String[] args) {
        record Order(int owner, String item, int qty, String bin) {}
        record Line(String item, int qty) {}
        var orders = List.of(new Order(7, "Pen", 2, "A5"),
                             new Order(8, "Pad", 1, "B1"));
        int customer = 7;
        List<Line> response = orders.stream()
            .filter(order -> order.owner() == customer)
            .map(order -> new Line(order.item(), order.qty()))
            .toList();
        System.out.println(response);
    }
}
~~~

![Java streams and lambdas](/it-assets/images/java/diagrams/stream-pipeline.avif)

The ownership check needs the original record. Once that check passes, constructing a `Line` limits the fields available to the response serializer. Java prints this diagnostic representation of the list.

~~~text
[Line[item=Pen, qty=2]]
~~~

## Check an account with no orders

Set the customer to 9. The result should be an empty list. In a real service, obtain the customer identity from the authenticated session and enforce access when querying the database. Fetch only the required fields for that customer. Filtering an already loaded list here illustrates the order of operations.

Practice [writing a predicate that keeps only matching records](/en/category/it-tech/articles/java/filter) before constructing the response.
