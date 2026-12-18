# How a Java Stream Pipeline Works

How many files does Java inspect to find the first photo in a folder? A stream lets you describe a search in stages. The list supplies the filenames, a filter checks each suffix, and a final operation asks for the first match.

## Trace the filenames as the search runs

~~~java
import java.util.List;

class FirstMatch {
    public static void main(String[] args) {
        var files = List.of("notes.txt", "lake.jpg", "hill.jpg");
        var photos = files.stream().filter(file -> {
            System.out.println("Checking " + file);
            return file.endsWith(".jpg");
        });
        System.out.println("Ready");
        System.out.println(photos.findFirst().orElse("No photo"));
    }
}
~~~

![Java streams and lambdas](/it-assets/images/java/diagrams/stream-pipeline.avif)

The order of these lines reveals when the work starts.

~~~text
Ready
Checking notes.txt
Checking lake.jpg
lake.jpg
~~~

Building the pipeline prints nothing. The call to `findFirst()` starts pulling names from the list. The text file fails the test. The next name passes, so this sequential search can stop before it reaches the hill photo.

## What if you need every match?

Replace the last line with `System.out.println(photos.toList());`. Both photos appear because building the list requires finishing the search. Choose one ending per run. A terminal operation consumes the stream, and a second search needs a fresh call to `files.stream()`.

Try a [boundary test for a filter](/en/category/it-tech/articles/java/filter) to see exactly which entries qualify.
