# How Java Optional Handles Missing Values

How Java’s Optional represents a missing value and how to choose a fallback when an Optional is empty.

## Try the example in Java 17 or later

~~~java
import java.util.Optional;

class Example {
    public static void main(String[] args) {
        System.out.println(Optional.ofNullable("  Ana  ").map(String::trim).orElse("guest"));
    }
}
~~~

Expected output

~~~text
Ana
~~~

## How the result is built

The value is present, so map removes surrounding spaces and orElse returns the trimmed name. Optional describes at most one value.

![Java streams and lambdas](/it-assets/images/java/diagrams/stream-pipeline.avif)

## Change one thing

Use (String) null instead of the name and the result becomes guest. A string of spaces gives an empty string after trimming. Add .filter(s -> !s.isEmpty()) after map to use the fallback in that case too.

[How Java Stream map() Transforms Elements](/en/category/it-tech/articles/java/map)
