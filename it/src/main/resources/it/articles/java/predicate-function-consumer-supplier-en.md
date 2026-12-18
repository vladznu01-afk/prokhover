# Predicate, Function, Consumer and Supplier

Which Java interface fits a callback? Trace what crosses the boundary of the call. A print desk needs a job name, a decision about printing, a formatted label and a way to send it to the printer.

## Connect four callbacks for one job

~~~java
import java.util.function.*;

class PrintDesk {
    public static void main(String[] args) {
        Supplier<String> next = () -> "invoice";
        Predicate<String> ready = name -> !name.isBlank();
        Function<String, String> label = name -> "Print " + name;
        Consumer<String> printer = System.out::println;
        String job = next.get();
        if (ready.test(job)) {
            printer.accept(label.apply(job));
        }
    }
}
~~~

![Java streams and lambdas](/it-assets/images/java/diagrams/lambda-functional.avif)

The supplier takes no argument and returns the job. The predicate takes that name and returns a boolean. The function turns the name into a label. The consumer receives the label and prints it, returning no value.

~~~text
Print invoice
~~~

## Predict which calls disappear

Make the supplier return a single space. The predicate still runs, but the condition prevents both formatting and printing. If you later need a character count, declare `Function<String, Integer> size = String::length;`. A function can change the type of its input as well as its value.

Explore how [method references supply callbacks](/en/category/it-tech/articles/java/method-references) for checking and printing ticket codes.
