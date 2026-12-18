# Stage 10 - Spring Boot REST API Architecture

An order creation request should not save data directly from the controller. The controller reads HTTP data, the service performs the use case, the repository loads and saves entities, and the mapper converts between API DTOs and internal objects.

A client submits an order and expects a receipt. Trace the trip from HTTP input to a committed row, then follow the response back to the client.

![Stage 10 - Spring Boot REST API Architecture](/it-assets/images/spring/diagrams/spring-layered-application-flow.avif)

## Who decides when an order exists?

The controller binds the request and delegates to a service. The service creates an order and asks the repository to persist it. The response object carries the assigned ID across the transaction boundary. The controller chooses the HTTP status.

```java
@RestController
class OrderController {
    @PostMapping("/api/orders")
    ResponseEntity<OrderResponse> create(@Valid @RequestBody CreateOrderRequest request) {
        return ResponseEntity.status(201).body(orderService.create(request));
    }
}

@Service
class OrderService {
    @Transactional
    OrderResponse create(CreateOrderRequest request) {
        Order order = orderRepository.save(Order.create(request.productId(), request.quantity()));
        return orderMapper.toResponse(order);
    }
}
```

Test the controller with a stub service to check the status and JSON shape. Then test the real service with a failing repository. A persistence failure must prevent a success response. These two tests point to different owners when the behavior changes.

[Related lesson — @RestController and Mappings](/en/category/it-tech/articles/rest-api-spring-boot/rest-controller)
