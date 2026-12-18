# Stage 8 - Swagger Documentation

Swagger UI is the interactive face of an OpenAPI contract. It lets a developer read endpoints, inspect schemas, fill parameters, send a request, and see the response. This is useful during development, onboarding, and support, but it is not a replacement for a clean API design. Swagger shows the contract; it does not fix vague names, overloaded endpoints, missing validation, or inconsistent errors.

![Stage 8 - Swagger Documentation](/it-assets/images/api-design/swagger-documentation.avif)

## What does the Try it out button actually send?

A user selects an order operation in Swagger UI and enters 42. Before submitting, inspect the selected server and ensure it is a disposable test environment. Interactive documentation can send real requests.

```text
Selected server   https://sandbox.example/api
Operation         GET /orders/{id}
Parameter         id = 42
Request URL       https://sandbox.example/api/orders/42
```

Compare the generated request URL with the server route. A duplicated /api prefix can come from defining it in both the server URL and the path. Review the network response alongside the documented example. A static example does not prove that the endpoint currently returns it.

## Terms in the contract

| Concept | Meaning |
| --- | --- |
| Swagger UI | Interactive browser documentation |
| Try it out | Manual request execution |
| schema view | Readable model description |
| auth button | Place to provide credentials |
