# Summing Values with Java Stream reduce()

How reduce() combines Java stream elements into one result and how the identity value and accumulator work together.

## Try the example in Java 17 or later

~~~java
import java.util.List;

class Example {
    public static void main(String[] args) {
        System.out.println(List.of(4, 7, 2).stream().reduce(0, Integer::sum));
    }
}
~~~

Expected output

~~~text
13
~~~

## How the result is built

The accumulator starts at zero. Adding 4, then 7, then 2 gives the successive totals 4, 11 and 13. Zero is the identity because adding it leaves a number unchanged.

![Java streams and lambdas](/it-assets/images/java/diagrams/stream-pipeline.avif)

## Change one thing

Use List.<Integer>of() as the source. No addition takes place and the result is 0. The overload without an identity returns an empty Optional for an empty stream.

[How Java Optional Handles Missing Values](/en/category/it-tech/articles/java/optional)
