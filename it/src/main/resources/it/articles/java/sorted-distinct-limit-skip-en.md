# Sorting and Paging Java Streams with sorted, distinct, skip and limit

Sort a Java stream, remove duplicates and select a slice of elements. See why the order of skip() and limit() matters.

## Try the example in Java 17 or later

~~~java
import java.util.List;

class Example {
    public static void main(String[] args) {
        System.out.println(List.of(4, 2, 4, 1, 3).stream().distinct().sorted().skip(1).limit(2).toList());
    }
}
~~~

Expected output

~~~text
[2, 3]
~~~

## How the result is built

Removing duplicates and sorting gives [1, 2, 3, 4]. Skipping the first number leaves [2, 3, 4]. The limit keeps the first two of those.

![Java streams and lambdas](/it-assets/images/java/diagrams/stream-pipeline.avif)

## Change one thing

Swap skip and limit. The limit first selects [1, 2], so skipping one leaves only [2]. For a page of two items, skip the offset before applying the page size.

[How a Java Stream Pipeline Works](/en/category/it-tech/articles/java/stream-api)
