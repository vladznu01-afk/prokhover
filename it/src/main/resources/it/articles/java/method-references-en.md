# Java Method References and Lambda Expressions

How does Java know which object should receive a method call when you write `String::strip`? Expand the reference into a lambda and look for the value on the left of the dot.

## Compare a method on each code with a method on one list

~~~java
import java.util.List;

class TicketCodes {
    public static void main(String[] args) {
        var valid = List.of("A1", "B2");
        var scanned = List.of(" A1 ", "C3", "B2 ");
        scanned.stream()
            .map(String::strip)
            .filter(valid::contains)
            .forEachOrdered(System.out::println);
    }
}
~~~

![Java streams and lambdas](/it-assets/images/java/diagrams/lambda-functional.avif)

First, `String::strip` means `code -> code.strip()`. Each code supplies the object that receives the call. Next, `valid::contains` means `code -> valid.contains(code)`. The same list receives every call and the code becomes its argument.

~~~text
A1
B2
~~~

## Which reference can move?

Try moving the membership check ahead of trimming. Both valid codes now fail because the scanner added spaces. A reference describes a single call. When a rule combines several calls, a lambda such as `code -> valid.contains(code.strip())` makes that combination visible.

See how [a method reference changes the output of map()](/en/category/it-tech/articles/java/map) when a parcel becomes a city name.
