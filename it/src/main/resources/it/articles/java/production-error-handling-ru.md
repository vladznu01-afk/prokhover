# Production-style обработка ошибок

Обработка ошибок в production — это контракт между приложением, операторами и клиентами. Корректная реализация возвращает осмысленный status, сохраняет достаточно диагностических данных, не раскрывает внутренности и даёт поддержку способ связать события одного запроса.

![Поток исключения в Spring MVC](/it-assets/images/spring/diagrams/spring-mvc-validation-exception-flow.avif)

## Status является частью API

Используйте `400 Bad Request`, когда клиент отправил неверные данные, `404 Not Found`, когда ресурс отсутствует, и `409 Conflict`, когда запрос противоречит текущему состоянию, например создаёт дубликат email. `500 Internal Server Error` оставьте для неожиданного server-сбоя. Не возвращайте 500 для каждого исключения только потому, что оно возникло в Java.

| Ситуация | Status | Публичный ответ |
|---|---:|---|
| неверный или неполный input | 400 | validation code и контекст поля |
| отсутствующий user или order | 404 | стабильный not-found code |
| дубликат или конфликт состояния | 409 | conflict code и безопасное сообщение |
| неожиданный дефект | 500 | общий error и request ID |

## Log и response предназначены разным людям

Log нужен оператору, а error response — клиенту. Записывайте тип exception, stack trace, операцию, разрешённый идентификатор пользователя и correlation/request ID. Никогда не логируйте пароли, access tokens, полные платёжные данные и чувствительные персональные данные. Публичный response может содержать стабильный code, безопасный message, path, timestamp и request ID.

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

Не возвращайте `ex.getMessage()` для неизвестного exception: там могут быть SQL, пути файлов или детали реализации. Error codes должны оставаться стабильными даже при изменении текста и локализации. Request ID позволяет оператору найти нужное событие на сервере, не раскрывая клиенту stack trace.

## Практический алгоритм

1. Классифицируйте сбой по нарушенному контракту.
2. Выберите HTTP status по видимому клиенту смыслу.
3. Назначьте стабильный error code.
4. Запишите техническую причину вместе с request ID.
5. Верните только безопасные публичные поля.
6. Проверьте status, body и отсутствие чувствительных данных.
