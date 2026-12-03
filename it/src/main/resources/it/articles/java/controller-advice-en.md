# `@ControllerAdvice` and `@RestControllerAdvice`

When several controllers need the same exception response, local `@ExceptionHandler` methods create duplication. `@ControllerAdvice` moves those handlers into a separate component that Spring applies across controllers. `@RestControllerAdvice` is the REST-oriented variant: its handler results are written as response bodies by default.

![Spring MVC exception flow](/it-assets/images/spring/diagrams/spring-mvc-validation-exception-flow.avif)

## One global boundary

```java
@RestControllerAdvice
public class GlobalExceptionHandler {
    @ExceptionHandler(UserNotFoundException.class)
    ResponseEntity<ErrorResponse> notFound(
            UserNotFoundException ex, HttpServletRequest request) {
        return response(HttpStatus.NOT_FOUND, "USER_NOT_FOUND", ex, request);
    }

    @ExceptionHandler(ValidationException.class)
    ResponseEntity<ErrorResponse> validation(
            ValidationException ex, HttpServletRequest request) {
        return response(HttpStatus.BAD_REQUEST, "VALIDATION_ERROR", ex, request);
    }

    private ResponseEntity<ErrorResponse> response(
            HttpStatus status, String code, Exception ex, HttpServletRequest request) {
        return ResponseEntity.status(status)
            .body(new ErrorResponse(code, ex.getMessage(), request.getRequestURI()));
    }
}
```

The advice should translate errors, not contain business rules. Controllers stay focused on request mapping, services own domain decisions, and advice owns the public error format. Use one DTO shape for all handlers, but choose codes and statuses according to the meaning of each exception.

| Component | Responsibility |
|---|---|
| service | Detect and name a domain failure |
| controller | Map a valid request to a use case |
| `@RestControllerAdvice` | Map exceptions to safe JSON |
| logger | Preserve diagnostic details internally |

## Scope and fallback

An advice can be global or limited with `basePackages`, `assignableTypes`, or annotations. Start with one global advice for a small application. Add a final handler for unexpected exceptions that logs the full cause and returns a generic 500 response. The client must not learn the SQL statement, stack trace, or class name.

Do not create several competing global advices without a reason. Their order can affect which handler runs. Keep response construction consistent and test the result at the HTTP boundary, not only by calling handler methods directly.
