# Functional Programming in Java

Functional programming is a way to describe computation as transformations of values and functions. Java remains an object-oriented language, but since Java 8 it can pass behavior as a value through lambda expressions and functional interfaces. This matters in backend code because filtering, mapping, validation, and aggregation can be expressed as small operations that compose into a readable pipeline.

![Functions and values flowing through a Java pipeline](/it-assets/images/java/diagrams/lambda-functional.avif)

## Imperative and declarative thinking

Imperative code explains how to perform each step: create a result list, iterate over users, check a condition, and add matching values. Declarative code explains what result is required: keep users whose age is at least eighteen and transform them into names. The runtime still performs loops, but the programmer describes the operation through a function.

```java
List<String> adultNames = users.stream()
    .filter(user -> user.age() >= 18)
    .map(User::name)
    .toList();
```

The pipeline does not mutate the original `users` collection. `filter` keeps elements that satisfy a predicate, `map` transforms each element, and `toList` materializes the result. Each operation has a clear input and output, which makes the code easier to test than a loop that mixes selection, transformation, and storage.

| Term | Meaning |
|---|---|
| function | A rule that receives input and produces a result or side effect |
| lambda | Compact syntax for an implementation of a function |
| declarative code | Describes the desired result rather than every control step |
| side effect | Observable change outside a function's returned value |
| pipeline | Composed sequence of data transformations |

## What a Java function looks like

Java does not use standalone function types. A function is represented by an object whose class implements a functional interface. `Predicate<T>` returns a boolean, `Function<T, R>` converts one value to another, and `Consumer<T>` performs an action without returning a value. The compiler can infer the target interface from the method argument.

Functional style does not mean “never use loops” or “make every expression shorter.” Use it when operations form a natural transformation pipeline. A loop can be clearer when it has complex branching, mutable state, checked exceptions, or early exit. The goal is explicit data flow, not fashionable syntax.
