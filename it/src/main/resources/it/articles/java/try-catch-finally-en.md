# try, catch, finally and try-with-resources

`try`, `catch`, and `finally` describe what Java should do when an operation may fail. The important idea is not the keywords themselves, but the control-flow decision: keep the normal result, recover from a known failure, or clean up a resource before leaving the method.

![Exception propagation through method calls](/it-assets/images/java/diagrams/exception-propagation.svg)

## Basic control flow

Code inside `try` runs first. If it completes, Java skips the `catch` blocks and then executes `finally`. If an exception is thrown, Java searches the `catch` blocks from top to bottom. A matching block handles the exception, and `finally` still runs afterward. If no block matches, `finally` runs and the exception continues to the caller.

```java
static int parseAge(String text) {
    try {
        return Integer.parseInt(text);
    } catch (NumberFormatException ex) {
        return 0; // the chosen fallback for this example
    } finally {
        System.out.println("parse attempt finished");
    }
}
```

Catch the most specific type that you can handle. In a multi-catch, types must be unrelated siblings: `catch (IOException | SecurityException ex)`. The variable has a common static type, so use multi-catch only when the response is genuinely the same. Put `catch (IOException)` before `catch (Exception)`; otherwise the broad block makes the specific one unreachable.

## `finally` and return

`finally` is intended for cleanup, not for changing a method result. It runs even when `try` or `catch` returns, but a `return` inside `finally` overrides the earlier return and hides an exception. This is why production code should never return from `finally`.

```java
static int example() {
    try {
        return 1;
    } finally {
        // return 2; // do not do this
        System.out.println("cleanup");
    }
}
```

## Resources and try-with-resources

A resource is an object that must be closed, such as `InputStream`, `Reader`, or a JDBC statement. `try-with-resources` closes every declared `AutoCloseable` resource automatically, including when reading throws. Resources close in reverse declaration order. If both the body and `close()` fail, Java keeps the body exception and attaches the close failure as a suppressed exception.

```java
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

static String readConfig(Path path) throws IOException {
    try (var reader = Files.newBufferedReader(path)) {
        return reader.readLine();
    }
}
```

| Situation | Result |
|---|---|
| `try` succeeds | `catch` is skipped; `finally` runs |
| matching exception | matching `catch` runs; `finally` runs |
| no matching `catch` | `finally` runs; exception propagates |
| resource in try-with-resources | resource closes automatically |
| failure during close | close failure becomes suppressed when another failure exists |

Do not use an empty catch block. If the current layer cannot recover, add context and rethrow or let a higher layer handle the exception. Never close the same resource manually inside try-with-resources unless the API explicitly requires it.
