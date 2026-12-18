# How Java Stream map() Transforms Elements

A parcel desk needs one printable label per tracking number. Two parcels have the same destination. Will the label printer still get two entries? Java’s `map()` applies a conversion once per input element as the pipeline is consumed.

## Turn parcel records into printable strings

~~~java
import java.util.List;

class ParcelLabels {
    public static void main(String[] args) {
        record Parcel(int id, String city) {}
        var queue = List.of(new Parcel(41, "Brno"), new Parcel(42, "Brno"));
        List<String> labels = queue.stream()
            .map(p -> p.id() + " to " + p.city())
            .toList();
        System.out.println(labels);
    }
}
~~~

![Java streams and lambdas](/it-assets/images/java/diagrams/stream-pipeline.avif)

Read the expression inside `map` for parcel 41. The two accessors supply a number and a city. Joining them with text produces a string, so the next stage receives strings and the original queue still holds parcels.

~~~text
[41 to Brno, 42 to Brno]
~~~

## When different inputs give the same label

Change the conversion to `Parcel::city`. The output becomes `[Brno, Brno]`. Each parcel still contributes a label. For a list of destinations served today, add `distinct()` after the conversion. Removing duplicates earlier would keep both records because their IDs differ.

To leave parcels out of a print run, [apply a filter before generating labels](/en/category/it-tech/articles/java/filter).
