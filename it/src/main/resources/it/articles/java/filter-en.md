# Java Stream filter() and Predicate Examples

How filter() tests each element of a Java stream and determines which objects reach the next stage.

## Try the example in Java 17 or later

~~~java
import java.util.List;

class Example {
    public static void main(String[] args) {
        System.out.println(List.of(17, 18, 21).stream().filter(age -> age >= 18).toList());
    }
}
~~~

Expected output

~~~text
[18, 21]
~~~

## How the result is built

The predicate receives one age at a time. It returns false for 17 and true for both 18 and 21. The result contains the original ages that passed the test.

![Java streams and lambdas](/it-assets/images/java/diagrams/stream-pipeline.avif)

## Change one thing

Change >= to >. Only 21 passes. A test with 17 and 21 alone would miss this change at the boundary.

[How Java Stream map() Transforms Elements](/en/category/it-tech/articles/java/map)
