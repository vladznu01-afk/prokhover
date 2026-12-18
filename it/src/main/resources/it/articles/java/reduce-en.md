# Summing Values with Java Stream reduce()

A cyclist records the distance of each ride. How far did they travel this week? With `reduce`, each ride updates one running total. The starting value also answers the question for a week without rides.

## Follow the total in kilometres

~~~java
import java.util.List;

class TripDistance {
    public static void main(String[] args) {
        var rides = List.of(8, 12, 5);
        int km = rides.stream().reduce(0, Integer::sum);
        System.out.println(km + " km");
    }
}
~~~

![Java streams and lambdas](/it-assets/images/java/diagrams/stream-pipeline.avif)

Starting at zero, add eight to reach eight, then twelve to reach twenty. The last five kilometres bring the total to twenty-five.

~~~text
25 km
~~~

## Why the starting value matters

Zero is the identity for addition because adding it preserves any distance. Try `List.<Integer>of()` for an empty week. The combining function never runs, so the answer is zero.

If the cyclist had already ridden ten kilometres before recording started, add ten **after** the reduction. A parallel reduction can start several partial totals, each with its own identity. Starting each at ten could count the earlier ride several times.

When no starting value makes sense, the single-argument call `rides.stream().reduce(Integer::sum)` returns an `Optional<Integer>`. Learn how to [handle an absent result](/en/category/it-tech/articles/java/optional).
