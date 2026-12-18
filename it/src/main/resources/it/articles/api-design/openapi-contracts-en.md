# Stage 7 - OpenAPI Contracts

OpenAPI is a machine-readable description of an HTTP API. It lists paths, methods, parameters, request bodies, response schemas, status codes, authentication requirements, and examples. The value is not only documentation. A contract can drive client generation, server stubs, tests, mocks, reviews, and backward compatibility checks. When the OpenAPI file is treated as a real contract, frontend and backend teams can discuss the API before all code is finished.

![Stage 7 - OpenAPI Contracts](/it-assets/images/api-design/openapi-contracts.avif)

## Will a generated client send the right path parameter?

An order endpoint expects an integer ID. Give the path placeholder and parameter definition exactly the same name so tools can connect them.

```yaml
/orders/{id}:
  get:
    parameters:
      - name: id
        in: path
        required: true
        schema: {type: integer, format: int64}
    responses:
      '200': {description: Order found}
      '404': {description: Unknown order}
```

This fragment belongs under paths in an OpenAPI document. Validate the document, then request a known ID and a missing one. A description alone cannot tell a generated client which fields to deserialize. Add the response content schema before relying on its generated model.

## Terms in the contract

| Concept | Meaning |
| --- | --- |
| path | URL template |
| operation | Method plus path |
| schema | Shape of data |
| example | Concrete sample payload |

[Related lesson — Stage 13 - API Contracts and OpenAPI](/en/category/it-tech/articles/spring/api-contracts-openapi)
