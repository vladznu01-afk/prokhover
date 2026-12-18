# Stage 1 - REST Best Practices

REST is not a naming convention for URLs. It is a way to model a server API around resources, representations, HTTP methods, status codes, and predictable client behavior. In a backend project this means that `/orders/42` represents an order, `GET` reads it, `POST /orders` creates a new one, `PATCH /orders/42` changes part of it, and `DELETE /orders/42` removes it or marks it removed according to business rules. The important part is consistency: clients should not need to guess whether the next endpoint uses verbs, nouns, random status codes, or a different response shape.

![Stage 1 - REST Best Practices](/it-assets/images/api-design/rest-best-practices.avif)

## How does a caller follow a newly created order?

A customer submits a basket. The service assigns ID 42. A creation response can tell the caller where future reads belong, even when the public URL differs from the internal database key.

```text
POST /orders
→ 201 Created
Location: /orders/42

GET /orders/42
→ 200 OK
```

The first request targets the collection and the second targets an individual member. If the creation response is lost, a second POST could create another order. Agree on a retry mechanism such as a client-supplied idempotency key and test two submissions with that key.

## Terms in the contract

| Concept | Meaning |
| --- | --- |
| Resource | Thing exposed by the API, such as order or user |
| Representation | JSON shape returned for a resource |
| Method | HTTP action such as GET or POST |
| Status code | Result category understood by clients |

[Related lesson — Choosing HTTP Methods for a Spring REST Controller](/en/category/it-tech/articles/rest-api-spring-boot/http-methods)
