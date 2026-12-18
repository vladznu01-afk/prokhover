# Stage 11 - Request Validation with Bean Validation

A request can be valid JSON and still be invalid for the business. Quantity `0`, blank email, missing product id, or a date in the past should be rejected before the service changes state.

A customer submits an order with quantity zero. Another asks for three units when only two remain. Both orders are invalid, but only one decision requires current stock data.

![Stage 11 - Request Validation with Bean Validation](/it-assets/images/spring/diagrams/spring-mvc-validation-exception-flow.avif)

## Where should the quantity check run?

Bean Validation checks the request as Spring binds the body. Min rejects zero, and NotBlank rejects an empty address. The service still needs a stock check coordinated with the reservation because another customer may order at the same time.

```java
record CreateOrderRequest(
    @NotNull Long productId,
    @Min(1) int quantity,
    @NotBlank String deliveryAddress
) {}

@PostMapping("/api/orders")
OrderResponse create(@Valid @RequestBody CreateOrderRequest request) {
    return orderService.create(request);
}
```

Verify that a zero quantity never reaches the service. Then send a well-formed request against insufficient stock and verify that no order is committed. Return distinct public errors so the client knows whether to edit the input or refresh availability.

[Related lesson — Request Validation](/en/category/it-tech/articles/rest-api-spring-boot/validation)
