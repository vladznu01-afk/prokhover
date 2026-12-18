# @RestController and Mappings

A browser requests one user as JSON. Spring MVC combines a controller’s base path with a method mapping to decide where the request goes.

## How does a URL reach a Java method?

For GET /api/users/15 the class contributes /api/users and the method captures 15. Spring converts the path segment to a long. The injected service returns a UserDto, and a configured JSON converter writes it to the response body.

```java
@RestController
@RequestMapping("/api/users")
class UserController {
    private final UserService service;
    UserController(UserService service) { this.service = service; }

    @GetMapping("/{id}")
    UserDto find(@PathVariable long id) { return service.find(id); }
}
```

Try the same URL with a nonnumeric final segment. The conversion fails before a lookup. Now try a valid number that has no matching user. That reaches the service and needs a missing-resource response. The two failures belong to different stages.

[Related lesson — Stage 10 - Spring Boot REST API Architecture](/en/category/it-tech/articles/spring/rest-api-architecture)
