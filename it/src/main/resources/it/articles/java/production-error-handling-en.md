# Production-Style Error Handling

Production error handling is a contract between the application, its operators, and its clients. A correct implementation returns a meaningful status, logs enough diagnostic context, avoids leaking internals, and gives support a way to connect related events.

![Spring MVC exception flow](/it-assets/images/spring/diagrams/spring-mvc-validation-exception-flow.avif)

## Status is part of the API

Use `400 Bad Request` when the client sent invalid data, `404 Not Found` when a requested resource does not exist, and `409 Conflict` when the request conflicts with the current state, such as creating a duplicate email. Use `500 Internal Server Error` for an unexpected server failure. Do not return 500 for every exception simply because it was thrown in Java.

| Situation | Status | Public response |
|---|---:|---|
| malformed or invalid input | 400 | validation code and field context |
| missing user or order | 404 | stable not-found code |
| duplicate or conflicting state | 409 | conflict code and safe message |
| unexpected defect | 500 | generic error and request ID |

## Logs and responses have different audiences

A log is for operators; an error response is for the client. Log the exception type, stack trace, operation, authenticated subject when allowed, and a correlation/request ID. Never log passwords, access tokens, full payment data, or sensitive personal data. The public response should contain a stable code, safe message, path, timestamp if useful, and request ID.

```java
@ExceptionHandler(Exception.class)
ResponseEntity<ErrorResponse> unexpected(
        Exception ex, HttpServletRequest request) {
    String requestId = request.getHeader("X-Request-Id");
    log.error("Unhandled error requestId={} path={}",
        requestId, request.getRequestURI(), ex);
    return ResponseEntity.internalServerError()
        .body(new ErrorResponse(
            "INTERNAL_ERROR", "Unexpected server error", requestId));
}
```

Do not return `ex.getMessage()` for an unknown exception: it may contain SQL, file paths, or implementation details. Error codes should remain stable even when wording and localization change. A request ID lets an operator find the matching server event without exposing the full stack trace.

## A practical decision sequence

1. Classify the failure by the contract it violated.
2. Choose the HTTP status that describes the client-visible meaning.
3. Select a stable error code.
4. Log the technical cause with a request ID.
5. Return only safe public fields.
6. Test status, body, and absence of sensitive details.
