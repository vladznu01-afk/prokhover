# Stage 13 - API Contracts and OpenAPI

An API contract is a promise: which URL exists, which method it accepts, what JSON shape is valid, which statuses can return, and what each response means.

An OpenAPI document promises a 201 response for order creation. A generated client uses that promise to decide how to parse the result. Documentation annotations alone cannot set the HTTP status.

![Stage 13 - API Contracts and OpenAPI](/it-assets/images/spring/diagrams/spring-mvc-flow.avif)

## Does the response match the published schema?

The method declares the successful status separately from its OpenAPI response descriptions. Validation handles malformed requests. The stock conflict still needs an exception mapping that sends 409 when inventory runs out.

```java
@Operation(summary = "Create order")
@ApiResponses({
    @ApiResponse(responseCode = "201", description = "Order created"),
    @ApiResponse(responseCode = "400", description = "Invalid request"),
    @ApiResponse(responseCode = "409", description = "Product is out of stock")
})
@PostMapping("/api/orders")
@ResponseStatus(HttpStatus.CREATED)
OrderResponse create(@Valid @RequestBody CreateOrderRequest request) {
    return orderService.create(request);
}
```

Run three requests against a test product. Create a valid order, omit a required field and then request more units than remain. Compare each actual status and body with the generated operation. A missing conflict handler can turn a documented 409 into a server error.

[Related lesson — Stage 7 - OpenAPI Contracts](/en/category/it-tech/articles/api-design/openapi-contracts)
