# Собственные exceptions

Собственное исключение даёт доменному правилу имя, понятное остальному приложению. `RuntimeException` сообщает только о runtime-сбое, а `UserNotFoundException` объясняет, что именно service не смог найти. Благодаря этому global handler может выбрать стабильный HTTP status, не анализируя произвольный текст message.

![Ветви checked и unchecked в иерархии исключений](/it-assets/images/java/diagrams/exception-hierarchy.svg)

## Проектирование иерархии

Создавайте собственный exception, когда вызывающему коду нужно отдельно реагировать на конкретную бизнес-ошибку. В небольшом приложении можно завести базовый `BusinessException` и несколько более конкретных наследников. Иерархия должна оставаться неглубокой: наследование должно показывать отношение обработки, а не перечислять все существительные предметной области.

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

Для структурированных входных данных используйте конструктор, а не заставляйте каждый вызов собирать message вручную. Конструктор с `cause` нужен, когда вы оборачиваете низкоуровневую ошибку базы или файла. Не раскрывайте в публичном сообщении SQL, credentials и stack trace.

## Граница service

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

Service владеет правилом, потому что знает смысл отсутствия пользователя для конкретного use case. Controller не обязан проверять `Optional` или сравнивать строки. Позже `@RestControllerAdvice` сможет превратить `UserNotFoundException` в 404, а `ValidationException` — в 400.

| Exception | Смысл | Типичный API status |
|---|---|---|
| `UserNotFoundException` | Запрошенного пользователя нет | 404 Not Found |
| `ResourceNotFoundException` | Доменный ресурс отсутствует | 404 Not Found |
| `ValidationException` | Вход нарушает бизнес-правило | 400 Bad Request |
| `BusinessException` | Известная операция не может продолжиться | Зависит от наследника |

Не создавайте exception для каждой обычной ветки. «Поиск не вернул результатов» может быть успешным пустым списком. Создавайте exception, когда вызывающему коду нужно отличить ситуацию от успеха. Называйте тип по смыслу бизнес-ошибки, держите message безопасным и сохраняйте cause при переводе инфраструктурной ошибки.
