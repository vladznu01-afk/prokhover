# How Lambda Expressions Work in Java

A lambda expression is an anonymous implementation of a functional interface. It lets Java treat a small piece of behavior as a value that can be passed to a method, stored in a variable, or composed with another operation. A lambda has no independent type: its target type comes from the context where it is used.

![Lambda expressions as functions in a Java pipeline](/it-assets/images/java/diagrams/lambda-functional.avif)

## Syntax and target type

The basic form is `(parameters) -> expression`. Parentheses may be omitted for one inferred parameter. A block body uses braces and needs `return` when it produces a value.

```java
Function<Integer, Integer> doubleValue = x -> x * 2;
BiFunction<Integer, Integer, Integer> add = (left, right) -> left + right;
Supplier<String> greeting = () -> "Hello";
Function<String, String> normalize = text -> {
    String trimmed = text.trim();
    return trimmed.toLowerCase();
};
```

The compiler infers parameter types from `Function`, `BiFunction`, or another target interface. You can write explicit types when clarity requires them: `(String text) -> text.trim()`. Do not mix inferred and explicit types in one parameter list.

| Form | Example | Use |
|---|---|---|
| one expression | `x -> x * 2` | Result is returned implicitly |
| several parameters | `(a, b) -> a + b` | Use parentheses |
| no parameters | `() -> clock.instant()` | Empty parameter list is required |
| block body | `x -> { log(x); return x; }` | Several statements or local variables |

## Captured variables

A lambda may read local variables only when they are final or effectively final. This restriction prevents a lambda from observing an uncontrolled mutable local variable after the enclosing method has moved on.

```java
String prefix = "user:";
Function<Long, String> key = id -> prefix + id;
```

`prefix` is effectively final because it is assigned once. A lambda can mutate an object referenced by a captured variable, but that does not make the design safe for concurrent code. Prefer a lambda that depends on its parameters and has no hidden state.

## Method references and readability

Use a lambda when it explains a small rule. Use a method reference when an existing method already expresses the rule: `users.stream().map(User::name)`. Avoid deeply nested lambdas and side effects such as modifying a shared list inside `forEach`; they make order and failure behavior harder to see.
