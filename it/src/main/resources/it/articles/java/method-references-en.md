# Java Method References and Lambda Expressions

When a Java method reference can replace a lambda and how to read the double colon syntax.

## Try the example in Java 17 or later

~~~java
import java.util.List;

class Example {
    public static void main(String[] args) {
        System.out.println(List.of("Ana", "Li").stream().map(String::length).toList());
    }
}
~~~

Expected output

~~~text
[3, 2]
~~~

## How the result is built

The reference String::length takes its receiver from the stream. For Ana, Java calls length() on the string Ana. The equivalent lambda is s -> s.length().

![Java streams and lambdas](/it-assets/images/java/diagrams/lambda-functional.avif)

## Change one thing

To add one to each length, use s -> s.length() + 1. The result becomes [4, 3]. A lambda lets you add the extra step directly.

[How Java Stream map() Transforms Elements](/en/category/it-tech/articles/java/map)
