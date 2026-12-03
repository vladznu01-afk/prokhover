# What Is an Exception in Java

An exception is an object that represents an abnormal situation detected while a Java program is running. “Abnormal” does not necessarily mean that the JVM is broken. A file may be missing, a request may contain an invalid number, or a user may refer to an entity that does not exist. Java gives each situation a type, a message, and a place in the call stack so the program can decide what to do next.

![Exception propagation through method calls](/it-assets/images/java/diagrams/exception-propagation.svg)

## The execution model

When a method cannot complete its contract, it can create an exception object and throw it. The `throw` operation interrupts the normal path of the current method. Java then looks for a handler in that method. If there is no matching `catch`, the exception moves to the caller, then to the caller's caller. This is propagation through the call stack. The first matching handler can recover, translate the failure, or deliberately let it reach the application boundary.

`Throwable` is the root type for objects that can be thrown. Its two important branches are `Error` and `Exception`. `Error` usually describes a serious JVM or environment problem, such as `OutOfMemoryError`; application code normally does not try to recover from it. `Exception` describes failures that an application may handle. `RuntimeException` is a major unchecked branch of `Exception` and includes errors such as `NullPointerException` and `IllegalArgumentException`.

## A failure and its stack trace

```java
public final class PriceParser {
    public static int parse(String text) {
        return Integer.parseInt(text);
    }

    public static void main(String[] args) {
        int price = parse("12.50");
        System.out.println(price);
    }
}
```

`Integer.parseInt` expects a whole decimal number. The input violates that contract, so Java creates `NumberFormatException`. The program stops at the failing statement because there is no handler. A stack trace normally contains the exception type and message first, followed by frames. Read the first frame from your own package: it tells you where your code called the operation that failed. Frames above it describe how execution reached that point.

| Term | Meaning in a running program |
|---|---|
| exception object | A typed value describing a failure |
| `throw` | Transfers control from the normal path to exception handling |
| call stack | Active chain of method calls |
| stack trace | Snapshot of the calls that led to the failure |
| `Throwable` | Root class for throwable objects |

## `throw` and `throws` are different

`throw` is an executable statement: `throw new IllegalArgumentException("age must be positive");`. `throws` is part of a method declaration and documents checked exceptions that the caller must handle or declare again: `void load() throws IOException`. The JVM uses the thrown object at runtime; `throws` does not throw anything by itself.

## A repeatable debugging sequence

1. Run the smallest example that reproduces the failure.
2. Read the exception type and message, not only the last line.
3. Find the first stack-trace frame belonging to your package.
4. Inspect the values that violated the method's contract.
5. Decide which layer can recover or translate the failure.
6. Add a focused handler only when that layer has a meaningful decision.

Do not replace a failure with `null` or an empty result unless that is explicitly part of the method contract. Do not catch `Exception` merely to make the log disappear. A handler that cannot recover should preserve the cause and pass a clear failure to the next boundary. In a web application, the final boundary is usually a controller advice that turns a domain exception into a safe HTTP response.
