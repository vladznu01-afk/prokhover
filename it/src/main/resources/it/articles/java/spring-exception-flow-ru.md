# Обработка исключений в Spring Boot

Spring MVC не превращает каждое Java-исключение в полезный API-ответ автоматически. Исключение проходит от controller через `DispatcherServlet`. Если ни один обработчик его не перехватил, Spring обычно возвращает общий ответ с HTTP 500. Нужно выбрать одну границу, на которой технический или доменный сбой становится стабильным HTTP-контрактом.

![Поток исключения в Spring MVC](/it-assets/images/spring/diagrams/spring-mvc-validation-exception-flow.avif)

## От сбоя метода к HTTP-ответу

Запрос сначала проходит filter chain, затем `DispatcherServlet` выбирает метод controller. Controller вызывает service, а service может выбросить доменный exception. Если controller его не обработал, исключение поднимается обратно через Spring MVC. Ловить его в каждом controller можно, но это создаёт дублирование и разные форматы JSON.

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

Возврат `null` из `findUser` не является обработкой ошибки. Controller или serializer вынуждены угадывать смысл отсутствия, а позднее может возникнуть `NullPointerException`. Service должен выразить отсутствие пользователя через `UserNotFoundException`, а web-граница — перевести его в 404.

| Слой | Ответственность | Пример сбоя |
|---|---|---|
| controller | Разобрать запрос и вызвать use case | неверный path variable |
| service | Проверить бизнес-правила | пользователь отсутствует |
| repository | Работать с persistence | база недоступна |
| граница ошибок | Создать публичный контракт | exception в status и JSON |

## DTO ошибки

Не отдавайте клиенту сам exception или stack trace. Определите небольшую модель ответа со стабильными полями:

```java
public record ErrorResponse(
    String code,
    String message,
    String path
) {}
```

`code` нужен клиенту и поддержке, `message` содержит безопасный контекст, а `path` показывает запрос. В production можно добавить request ID. Внутренний log должен содержать exception и cause, а клиент получает только поля, обещанные API.
