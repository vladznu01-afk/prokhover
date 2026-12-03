# `@ControllerAdvice` и `@RestControllerAdvice`

Когда нескольким controller нужен одинаковый ответ на exception, локальные `@ExceptionHandler` начинают дублироваться. `@ControllerAdvice` выносит обработчики в отдельный компонент, который Spring применяет к нескольким controller. `@RestControllerAdvice` — REST-вариант: результат handler по умолчанию записывается как response body.

![Поток исключения в Spring MVC](/it-assets/images/spring/diagrams/spring-mvc-validation-exception-flow.avif)

## Одна глобальная граница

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

Advice должен переводить ошибки, а не содержать бизнес-правила. Controller отвечает за mapping запроса, service принимает доменные решения, а advice формирует публичный формат ошибки. DTO можно сделать единым, но code и status выбираются по смыслу конкретного exception.

| Компонент | Ответственность |
|---|---|
| service | Обнаружить и назвать доменный сбой |
| controller | Передать корректный запрос в use case |
| `@RestControllerAdvice` | Перевести exception в безопасный JSON |
| logger | Сохранить диагностические детали внутри |

## Область и fallback

Advice может быть глобальным или ограниченным через `basePackages`, `assignableTypes` и annotations. Для небольшого приложения начните с одного global advice. Добавьте последний handler для неожиданных ошибок: он записывает полный cause в log и возвращает общий безопасный 500. Клиент не должен получать SQL, stack trace или имя класса.

Не создавайте несколько конкурирующих global advice без необходимости: их порядок может повлиять на выбранный handler. Формирование ответа должно быть единообразным, а проверять результат нужно на HTTP-границе, а не только прямым вызовом методов.
