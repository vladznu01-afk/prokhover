# collect() and Collectors

Use collect() and Collectors to turn a stream into a list, set or map and group elements by a key.

## Try the example in Java 17 or later

~~~java
import java.util.List;
import java.util.stream.Collectors;

class Example {
    public static void main(String[] args) {
        System.out.println(List.of("Ada", "Li", "Jo").stream().collect(Collectors.groupingBy(String::length)));
    }
}
~~~

Expected output

~~~text
{2=[Li, Jo], 3=[Ada]}
~~~

## How the result is built

Each name supplies a key through its length. Li and Jo share the same key, so both go into one list. The map may print its keys in either order.

![Java streams and lambdas](/it-assets/images/java/diagrams/stream-pipeline.avif)

## Change one thing

Pass Collectors.counting() as the second argument to groupingBy. Key 2 now maps to the count 2 and key 3 to 1. Choose this when you only need group sizes.

[Summing Values with Java Stream reduce()](/en/category/it-tech/articles/java/reduce)
