# Method References

## Зачем это нужно

Modern Java code often processes collections of objects such as users, orders, products, and query results. Lambdas and the Stream API describe what should happen to data without mixing business rules with manual indexes and temporary variables. This makes code compact, but requires a clear understanding of types, operation order, and evaluation timing.

This article moves from the basic term to a practical pipeline. A lambda is not a standalone data type; it becomes a value of a specific functional interface. A Stream does not store elements and does not replace a Collection: it is a computation pipeline that reads a source and builds a result.

![Java streams and lambdas](/it-assets/images/java/diagrams/lambda-functional.avif)

## Термины

The key concepts are: ::, static reference, instance reference, constructor reference.

When reading Stream code, find the source first, then intermediate operations, and finally the terminal operation. Intermediate operations usually return another Stream and are lazy. A terminal operation starts evaluation. A lambda defines a small rule: test, transform, consume, or create a value.

## Пример

```java
users.stream().map(User::getName).forEach(System.out::println);
```

Run the example with a User or Order class. Change the condition and result type, then explain which interface receives the lambda. Notice that calling stream() alone does not execute the pipeline.

## Таблица

| Tool | Purpose |
|---|---|
| Predicate | Describes a test that returns boolean |
| Function | Transforms one value into another |
| Consumer | Performs an action without returning a value |
| Stream | Lazy pipeline for processing elements |
| Collector | Rule for assembling elements into a result |

## Как выбирать операцию

Use filter and Predicate when elements must be kept or rejected. Use map and Function when each element becomes another object. Use Consumer for an effect such as logging, but do not turn an entire pipeline into side effects. Use reduce for one combined value and collect for a collection or grouping.

A Stream does not mutate its source Collection. It describes a computation, and the terminal operation reads the source. Order matters: filtering before mapping can reduce work, sorting compares elements, and limit can stop reading in a suitable pipeline. Do not make a long chain unreadable; extract complex rules into a named method.

## Практическая последовательность

1. Find an existing method with the required signature.
2. Replace a simple lambda with a reference.
3. Pass it to a Stream operation.
4. Check that readability improved.

## Итог

A lambda expresses a small rule, a functional interface defines its contract, and the Stream API composes those rules into a readable data-processing pipeline.
