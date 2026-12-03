# Custom Exceptions

A custom exception gives a domain rule a name that the rest of the application can understand. `RuntimeException` says only that execution failed at runtime; `UserNotFoundException` says what the service could not find. This distinction lets a global handler choose a stable HTTP status without inspecting arbitrary message text.

![Checked and unchecked branches of the exception hierarchy](/it-assets/images/java/diagrams/exception-hierarchy.svg)

## Designing the hierarchy

Create a custom exception when callers need to react differently to a particular business failure. A small application may have one base `BusinessException` and more specific types below it. Keep the hierarchy shallow. Inheritance should represent a meaningful handling relationship, not every possible noun in the domain.

```java
public class BusinessException extends RuntimeException {
    public BusinessException(String message) {
        super(message);
    }

    public BusinessException(String message, Throwable cause) {
        super(message, cause);
    }
}

public final class UserNotFoundException extends BusinessException {
    public UserNotFoundException(long userId) {
        super("User not found: " + userId);
    }
}
```

Use a constructor for structured inputs instead of forcing every caller to build a message. The `cause` constructor is for wrapping a lower-level failure, such as a database or file exception. Do not expose internal SQL, credentials, or stack traces through the public message.

## A service boundary

```java
@Service
public class UserService {
    private final UserRepository repository;

    public UserService(UserRepository repository) {
        this.repository = repository;
    }

    public User findUser(long id) {
        if (id <= 0) {
            throw new ValidationException("id must be positive");
        }
        return repository.findById(id)
            .orElseThrow(() -> new UserNotFoundException(id));
    }
}
```

The service owns the rule because it knows what “user not found” means for the use case. The controller does not need to inspect `Optional` or compare strings. Later, `@RestControllerAdvice` can map `UserNotFoundException` to 404 and `ValidationException` to 400.

| Exception | Meaning | Typical API status |
|---|---|---|
| `UserNotFoundException` | Requested user does not exist | 404 Not Found |
| `ResourceNotFoundException` | Requested domain resource does not exist | 404 Not Found |
| `ValidationException` | Input violates a business or request rule | 400 Bad Request |
| `BusinessException` | Known business operation cannot continue | Depends on subtype |

Do not create an exception for every ordinary branch. “No search results” may be a valid empty list. Do create one when the caller must distinguish the situation from success. Name the type after the failed business meaning, keep messages safe, and preserve causes when translating infrastructure failures.
