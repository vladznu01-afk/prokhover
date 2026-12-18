# Request Parameters

A profile request needs an identity, a choice of detail level and a reference for tracing. Spring MVC reads these from three different parts of the HTTP request.

## Where should the user ID go?

For GET /api/users/15?details=true, the path variable is 15 and the query parameter is true. The required X-Request-ID header travels separately. The example assumes the controller has a class-level mapping for /api/users.

```java
@GetMapping("/{id}")
UserDto find(
    @PathVariable("id") long id,
    @RequestParam(name="details", defaultValue="false") boolean details,
    @RequestHeader("X-Request-ID") String requestId
) {
    return service.find(id, details);
}
```

Keep the header and remove details. The method receives false from its default. Then remove the header. With standard Spring MVC handling, binding fails before the service runs. Avoid making a tracing header mandatory unless clients really must provide it.
