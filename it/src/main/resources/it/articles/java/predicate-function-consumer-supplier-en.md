# Predicate, Function, Consumer and Supplier

Choose a Java functional interface for testing a condition, transforming input, performing an action or supplying a value.

## Try the example in Java 17 or later

~~~java
import java.util.function.*;

class Example {
    public static void main(String[] args) {
        Supplier<String> source = () -> "Ada";
        Predicate<String> keep = s -> !s.isEmpty();
        Function<String, Integer> size = String::length;
        Consumer<Integer> show = System.out::println;
        String name = source.get();
        if (keep.test(name)) show.accept(size.apply(name));
    }
}
~~~

Expected output

~~~text
3
~~~

## How the result is built

The supplier provides a name with no input. The predicate tests it. The function converts it into an integer. The consumer prints that integer and returns no value.

![Java streams and lambdas](/it-assets/images/java/diagrams/lambda-functional.avif)

## Change one thing

Return an empty string from the supplier. The test fails and nothing prints. A function applied directly to that string would have returned zero.

[Java Method References and Lambda Expressions](/en/category/it-tech/articles/java/method-references)
