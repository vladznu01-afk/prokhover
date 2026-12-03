# Exception Handling in Spring Boot

Spring MVC does not turn every Java exception into a useful API response automatically. An exception travels from the controller through the dispatcher servlet. If no application handler claims it, Spring returns a generic error response, commonly HTTP 500. The goal is to choose one boundary where technical failures become a stable HTTP contract.

![Spring MVC exception flow](/it-assets/images/spring/diagrams/spring-mvc-validation-exception-flow.avif)

## From method failure to HTTP response

A request first enters the servlet filter chain, then `DispatcherServlet` selects a controller method. The controller calls a service, and the service may throw a domain exception. If the controller does not catch it, the exception propagates back through Spring MVC. Catching it in every controller is possible but creates duplication and inconsistent JSON.

```java
@RestController
@RequestMapping("/users")
class UserController {
    private final UserService service;

    @GetMapping("/{id}")
    UserResponse find(@PathVariable long id) {
        return UserResponse.from(service.findUser(id));
    }
}
```

Returning `null` from `findUser` is not error handling. It forces the controller or serializer to guess what absence means and may create a later `NullPointerException`. A service should express a missing user with `UserNotFoundException`; a web boundary should map that exception to 404.

| Layer | Responsibility | Example failure |
|---|---|---|
| controller | Parse request and call the use case | malformed path variable |
| service | Enforce business rules | user does not exist |
| repository | Access persistence | database unavailable |
| exception boundary | Map failure to public contract | exception to HTTP status and JSON |

## Error response DTO

Do not expose an exception object or stack trace directly to a client. Define a small response model with stable fields:

```java
public record ErrorResponse(
    String code,
    String message,
    String path
) {}
```

The code is useful for clients and support; the message is safe human context; the path identifies the request. A production response may also contain a request ID. Internal logs should contain the exception and cause, while the client receives only the fields promised by the API.
