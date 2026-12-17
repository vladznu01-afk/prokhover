# How a Java Stream Pipeline Works

How a Java Stream pipeline works and how intermediate operations differ from the terminal operation that triggers processing.

## Try the example in Java 17 or later

~~~java
import java.util.List;

class Example {
    public static void main(String[] args) {
        System.out.println(List.of("Ada", "Jo", "Lin").stream().filter(s -> s.length() == 3).count());
    }
}
~~~

Expected output

~~~text
2
~~~

## How the result is built

The list supplies three names. The filter describes which ones qualify. The terminal count operation starts evaluation and counts Ada and Lin. The source list still contains Jo.

![Java streams and lambdas](/it-assets/images/java/diagrams/stream-pipeline.avif)

## Change one thing

Replace count() with toList(). The same test now gives [Ada, Lin]. Create a fresh stream for a second terminal operation.

[Java Stream filter() and Predicate Examples](/en/category/it-tech/articles/java/filter)
