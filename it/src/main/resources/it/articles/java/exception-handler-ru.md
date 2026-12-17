# Обработка ошибок в Spring MVC с помощью @ExceptionHandler

`@ExceptionHandler` связывает тип исключения с методом, который создаёт ответ. Аннотацию можно разместить в controller для локального поведения или в advice для общей обработки. Это механизм перевода ошибки, а не замена доменной модели: service по-прежнему выбрасывает понятный exception, а handler превращает его в web-контракт.

![Поток исключения в Spring MVC](/it-assets/images/spring/diagrams/spring-mvc-validation-exception-flow.avif)

## Локальный обработчик

```java
@ExceptionHandler(UserNotFoundException.class)
ResponseEntity<ErrorResponse> userNotFound(
        UserNotFoundException ex,
        HttpServletRequest request) {
    var body = new ErrorResponse(
        "USER_NOT_FOUND", ex.getMessage(), request.getRequestURI());
    return ResponseEntity.status(HttpStatus.NOT_FOUND).body(body);
}
```

Spring выбирает этот метод, если вызов controller завершился `UserNotFoundException`. Параметр exception даёт доступ к безопасному message, а request — к path запроса. `ResponseEntity` явно задаёт status и body. Вместо него можно возвращать DTO вместе с отдельной аннотацией статуса.

Обработчики должны быть конкретными. Метод для `UserNotFoundException` не должен одновременно решать, как выглядят validation, authentication и database ошибки. Определите единый формат ответа и стабильные error codes, чтобы клиент не анализировал текст на английском или русском.

| Вариант | Когда подходит |
|---|---|
| локальный `@ExceptionHandler` | Правило относится к одному controller |
| handler в advice | Несколько controller используют общий ответ |
| конкретный параметр exception | Известное соответствие и status |
| общий `Exception` handler | Последний защитный fallback для 500 |

## Порядок и fallback

Spring выбирает самый конкретный совместимый обработчик. Не создавайте пересекающиеся методы без причины: широкий handler для `Exception` может начать принимать решения, которые ему не принадлежат. Последний handler должен записать неожиданную ошибку в log и вернуть безопасный общий ответ. Не включайте `ex.getStackTrace()` в JSON.

Обработчик validation обычно отделён от доменного. `MethodArgumentNotValidException` содержит ошибки полей; преобразуйте их в предсказуемый список, а не отдавайте внутренние детали framework. Отсутствующий пользователь и неверный запрос — разные ошибки, даже если возникли в одном HTTP-вызове.
