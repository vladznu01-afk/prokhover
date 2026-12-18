# Global Error Handling

Both the profile screen and the order screen look up users. A missing user should give clients the same stable reason code regardless of which controller performed the lookup.

## Why did two missing users produce different errors?

Controller advice lets Spring route a matching exception to one method. This example returns 404 and a public error object. The client can act on USER_NOT_FOUND while the human-readable explanation can evolve independently.

```java
@RestControllerAdvice
class ApiErrors {
    @ExceptionHandler(UserNotFoundException.class)
    ResponseEntity<ErrorResponse> notFound(UserNotFoundException ex) {
        return ResponseEntity.status(404)
            .body(new ErrorResponse("USER_NOT_FOUND", "No matching user"));
    }
}
```

Call two routes with the same missing ID. Compare the status, content type and error code. Verify that neither body includes stack traces or database text. A temporary database outage needs a different response because retrying it may succeed.

[Related lesson — Stage 9 - Validation and Error Handling](/en/category/it-tech/articles/api-design/validation-error-handling)
