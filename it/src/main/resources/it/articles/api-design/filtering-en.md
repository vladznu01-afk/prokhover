# Stage 5 - Filtering

Filtering is the contract for asking the server to return a smaller set of resources. It is not the same as letting the client write SQL in the URL. The API should expose business-friendly filters such as `status`, `customerId`, `createdFrom`, and `createdTo`, while the server translates those parameters into safe queries. A good filter contract explains allowed operators, value format, empty behavior, and how filters combine.

![Stage 5 - Filtering](/it-assets/images/api-design/filtering.avif)

## Which orders belong to a Monday report?

Use a UTC reporting day and define the first instant as inclusive and the following midnight as exclusive. Adjacent intervals then share a boundary without counting any order twice.

```text
GET /orders?from=2026-03-02T00:00:00Z&before=2026-03-03T00:00:00Z&status=PAID
```

An order paid exactly at the second midnight belongs to Tuesday. A pending order inside the interval is also excluded because the filters combine with AND. Specify which timestamp the filter uses. Creation and payment can happen on different days.

## Terms in the contract

| Concept | Meaning |
| --- | --- |
| exact filter | Matches one value |
| range filter | Matches values between limits |
| search filter | Text query over selected fields |
| empty result | Valid response with no items |

[Related lesson — Filtering Spring Boot REST Results by Status](/en/category/it-tech/articles/rest-api-spring-boot/filtering)
