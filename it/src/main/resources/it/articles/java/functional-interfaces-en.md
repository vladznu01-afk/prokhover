# Functional Interfaces in Java

A functional interface is an interface with exactly one abstract method. Its single method describes the operation a lambda must implement. Java may add default and static methods without breaking the rule. `@FunctionalInterface` asks the compiler to verify the contract.

![Functional interfaces connecting lambdas to Java operations](/it-assets/images/java/diagrams/lambda-functional.avif)

```java
@FunctionalInterface
interface IdFormatter {
    String format(long id);
}

IdFormatter formatter = id -> "user-" + id;
System.out.println(formatter.format(42));
```

The lambda is an object compatible with `IdFormatter`; it is not a free-standing function. The target interface determines parameter types and the return type. This is why `x -> x * 2` can mean different things in different contexts, such as `Function<Integer, Integer>` or `ToIntFunction<Integer>`.

| Interface | Method | Typical question |
|---|---|---|
| `Predicate<T>` | `boolean test(T)` | Does this value satisfy a condition? |
| `Function<T, R>` | `R apply(T)` | How is this value converted? |
| `Consumer<T>` | `void accept(T)` | What action should run? |
| `Supplier<T>` | `T get()` | How can a value be produced lazily? |

Choose the narrowest interface that describes the behavior. A predicate should not mutate an object; a consumer should not secretly calculate a result that callers need; a supplier should create or retrieve a value only when asked. Naming variables after their role makes pipelines easier to read: `activeUser`, `toDto`, `sendEmail`, and `newRequestId`.

```java
Predicate<User> activeUser = User::active;
Function<User, UserDto> toDto = user -> new UserDto(user.id(), user.name());
Consumer<User> audit = user -> log.info("user={}", user.id());
Supplier<UUID> newRequestId = UUID::randomUUID;
```

The standard interfaces are generic and reusable, but a domain-specific interface can be clearer when the operation has a meaningful business name or several domain constraints.
