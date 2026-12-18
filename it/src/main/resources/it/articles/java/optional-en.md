# How Java Optional Handles Missing Values

What should a receipt print when a customer leaves the pickup note blank? An `Optional<String>` represents a value that may be missing. A string of spaces is still a value until you decide how to treat it.

## Handle a missing field and an empty message

~~~java
import java.util.Optional;

class PickupNote {
    public static void main(String[] args) {
        for (String note : new String[] {null, "   ", "  Side door "}) {
            String line = Optional.ofNullable(note)
                .map(String::strip)
                .filter(text -> !text.isEmpty())
                .orElse("Front desk");
            System.out.println(line);
        }
    }
}
~~~

![Java streams and lambdas](/it-assets/images/java/diagrams/stream-pipeline.avif)

Each receipt takes a slightly different route.

~~~text
Front desk
Front desk
Side door
~~~

For `null`, the optional starts empty and skips both operations. For spaces, trimming produces an empty string that fails the filter. The third note survives with the padding removed.

## When the fallback takes work

A literal like `"Front desk"` costs little. If you need a store lookup, `orElseGet(store::pickupPoint)` calls the lookup only when the optional is empty. With `orElse(store.pickupPoint())`, Java evaluates the argument even when the customer supplied a note.

Compare trimming one optional note with [transforming every element of a stream](/en/category/it-tech/articles/java/map).
