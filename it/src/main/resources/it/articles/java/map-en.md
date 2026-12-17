# How Java Stream map() Transforms Elements

How map() transforms each element of a Java stream and why the output type can differ from the input type.

## Try the example in Java 17 or later

~~~java
import java.util.List;

class Example {
    public static void main(String[] args) {
        System.out.println(List.of("Ada", "Lin", "Jo").stream().map(String::length).toList());
    }
}
~~~

Expected output

~~~text
[3, 3, 2]
~~~

## How the result is built

Each name becomes its length. Ada and Lin both produce 3 and both results stay in the list. The stream changes from strings to integers.

![Java streams and lambdas](/it-assets/images/java/diagrams/stream-pipeline.avif)

## Change one thing

Replace String::length with String::toUpperCase. The result is [ADA, LIN, JO]. The number of elements stays the same even though the result type now stays String.

[Java Stream filter() and Predicate Examples](/en/category/it-tech/articles/java/filter)
