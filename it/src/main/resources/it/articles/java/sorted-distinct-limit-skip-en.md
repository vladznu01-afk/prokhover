# Sorting and Paging Java Streams with sorted, distinct, skip and limit

A scoreboard shows two different scores per page. Two players share first place. Which scores should the second page show? Decide what counts as one row before calculating how many rows to skip.

## Page through distinct scores in descending order

~~~java
import java.util.Comparator;
import java.util.List;

class ScorePage {
    public static void main(String[] args) {
        var scores = List.of(70, 90, 80, 90, 60);
        int page = 2;
        int size = 2;
        var rows = scores.stream().distinct()
            .sorted(Comparator.reverseOrder())
            .skip((long) (page - 1) * size)
            .limit(size).toList();
        System.out.println(rows);
    }
}
~~~

![Java streams and lambdas](/it-assets/images/java/diagrams/stream-pipeline.avif)

Removing the tie and ordering the scores produces `[90, 80, 70, 60]`. Page one takes the first two rows. Skipping those two leaves the next pair.

~~~text
[70, 60]
~~~

## Why a score might appear twice

Move `distinct()` just after `skip(...)`. The first two raw entries in sorted order are both 90, so the second page now starts at 80. Page one also displays 80 because it removes the tie before taking two rows. Apply the same grouping and ordering rules to the complete input before cutting any page.

Trace [when a stream starts processing entries](/en/category/it-tech/articles/java/stream-api) to see why a terminal operation matters.
