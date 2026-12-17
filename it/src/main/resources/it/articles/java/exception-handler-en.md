# Handling Spring MVC Errors with @ExceptionHandler

`@ExceptionHandler` connects an exception type with a method that creates a response. The annotation can be placed in a controller for local behavior or in advice for shared behavior. It is a mapping mechanism, not a replacement for domain design: the service still throws a meaningful exception, and the handler translates it at the web boundary.

![Spring MVC exception flow](/it-assets/images/spring/diagrams/spring-mvc-validation-exception-flow.avif)

## A local handler

```java
@ExceptionHandler(UserNotFoundException.class)
ResponseEntity<ErrorResponse> userNotFound(
        UserNotFoundException ex,
        HttpServletRequest request) {
    var body = new ErrorResponse(
        "USER_NOT_FOUND", ex.getMessage(), request.getRequestURI());
    return ResponseEntity.status(HttpStatus.NOT_FOUND).body(body);
}
```

Spring selects this method when the controller invocation throws `UserNotFoundException`. The exception parameter gives access to the safe message; the request gives context such as the path. Returning `ResponseEntity` makes the status and body explicit. A handler may also return a DTO directly when a separate response status annotation is used.

Handlers should be specific. A method for `UserNotFoundException` should not also decide how validation, authentication, and database failures are represented. Define one response shape and stable error codes so clients do not need to parse English or Russian messages.

| Handler choice | When it is appropriate |
|---|---|
| controller-local `@ExceptionHandler` | Only one controller owns the rule |
| advice handler | Several controllers share the response |
| specific exception parameter | One known mapping and status |
| broad `Exception` handler | Last safety net with generic 500 |

## Ordering and fallback

Spring resolves the most specific compatible handler. Do not create overlapping methods casually; a broad `Exception` handler can become a confusing fallback if it performs business decisions. Use a final handler to log an unexpected failure and return a generic safe response. Never include `ex.getStackTrace()` in that response.

A validation handler is often separate from a domain handler. `MethodArgumentNotValidException` contains field errors; convert them into a predictable list rather than returning framework internals. A missing user and invalid request are different failures even if both originate during one HTTP call.
