# Java Stream filter() and Predicate Examples

A party of four wants a table. Should a table with exactly four seats appear in the results? Express the booking rule as a predicate, a function that answers true or false for one table.

## Test the cutoff with three neighboring sizes

~~~java
import java.util.List;
import java.util.function.Predicate;

class SeatCheck {
    public static void main(String[] args) {
        int guests = 4;
        Predicate<Integer> fits = seats -> seats >= guests;
        var available = List.of(3, 4, 5, 4);
        var choices = available.stream().filter(fits).toList();
        System.out.println(choices);
    }
}
~~~

![Java streams and lambdas](/it-assets/images/java/diagrams/stream-pipeline.avif)

Three seats fall short. Four seats satisfy the equality part of `>=`, and five leave one spare. Both four-seat tables survive in the order they appeared.

~~~text
[4, 5, 4]
~~~

## Spot an off-by-one error

Try `seats > guests` with the same party. Only the five-seat table qualifies. Testing just three and five would have hidden the mistake.

To count suitable tables, use `available.stream().filter(fits).count()`. For a single yes-or-no availability check, `available.stream().anyMatch(fits)` can stop on the first suitable table.

Once you have the tables that fit, [convert each table to a display label with map()](/en/category/it-tech/articles/java/map).
