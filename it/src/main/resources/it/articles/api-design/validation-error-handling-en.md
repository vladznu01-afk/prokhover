# Stage 9 - Validation and Error Handling

Validation and error handling are part of the API contract. Validation protects the application from invalid input before business logic starts. Error handling tells the client what failed, where it failed, and what can be corrected. A good API does not return a stack trace, random string, or HTML error page. It returns a stable JSON error format with a status, code, message, field errors when relevant, and a correlation id for support.

![Stage 9 - Validation and Error Handling](/it-assets/images/api-design/validation-error-handling.avif)

## Which form field should the client highlight?

A shopper submits a line item with quantity zero. A generic message such as “invalid order” gives the form no reliable way to locate the problem.

```text
HTTP/1.1 400 Bad Request
Content-Type: application/json

{"errors":[{"field":"items[0].quantity","code":"MINIMUM","minimum":1}]}
```

The client uses the field path to locate the first row and the code to choose translated text. Submit two invalid lines and verify that each path points to its own row. Keep the public codes stable and avoid echoing sensitive submitted values.

## Terms in the contract

| Concept | Meaning |
| --- | --- |
| validation | Checking request data |
| field error | Problem tied to one input field |
| error code | Stable machine-readable reason |
| correlation id | Identifier used to trace one request |

[Related lesson — Global Error Handling](/en/category/it-tech/articles/rest-api-spring-boot/global-error-handling)
