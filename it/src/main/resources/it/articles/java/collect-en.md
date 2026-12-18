# Grouping Books by Shelf with Java Stream collect()

A librarian has a pile of returns. Which books belong on each shelf? The key for each group is the shelf code. Several titles can share it, so each key needs room for a list.

## Group books and keep just the titles

~~~java
import java.util.List;
import java.util.stream.Collectors;

class ReturnDesk {
    public static void main(String[] args) {
        record Book(String shelf, String title) {}
        var returns = List.of(new Book("A", "Dune"), new Book("B", "Emma"),
                              new Book("A", "Solaris"));
        var shelves = returns.stream().collect(Collectors.groupingBy(
            Book::shelf, Collectors.mapping(Book::title, Collectors.toList())));
        System.out.println(shelves.get("A"));
    }
}
~~~

![Java streams and lambdas](/it-assets/images/java/diagrams/stream-pipeline.avif)

The first book starts a group for A. Emma starts another group for B. Solaris joins the existing A group. The inner collector extracts a title as each book enters its group. Looking up A gives a predictable reading order even if the map displays its keys in a different order.

~~~text
[Dune, Solaris]
~~~

## How many books need shelving?

Replace the entire `Collectors.mapping(...)` expression with `Collectors.counting()`. The same lookup now returns `2`. This version keeps a running count per shelf, saving the space used by the title lists.

If you need one total across all shelves, [combine values with reduce()](/en/category/it-tech/articles/java/reduce).
