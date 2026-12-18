# Stage 19 - API Security in Practice

Security is not finished when an endpoint requires a token. The backend must also check whether this user is allowed to access this particular resource.

A signed-in customer follows an order link. The server must determine whether the loaded order belongs to that customer before constructing the response.

![Stage 19 - API Security in Practice](/it-assets/images/spring/diagrams/spring-security-chain.avif)

## Whose order is this?

The service receives the current user from the authenticated context. It compares the stored customer ID with that trusted identity and allows an explicit administrator exception. A read-only transaction does not make this authorization decision.

```java
@Transactional(readOnly = true)
OrderResponse getOrder(Long orderId, CurrentUser user) {
    Order order = orderRepository.findById(orderId).orElseThrow(OrderNotFoundException::new);
    if (!order.customerId().equals(user.id()) && !user.hasRole("ADMIN")) {
        throw new AccessDeniedException("Order belongs to another user");
    }
    return mapper.toResponse(order);
}
```

Create two test customers with separate orders. Verify that each can read their own receipt and receives no receipt data for the other. Apply the same rule to downloads and list queries. Keep denial responses consistent with your resource-disclosure policy.

[Related lesson — Authentication and Authorization in Spring Security](/en/category/it-tech/articles/spring-security-fundamentals/authentication-vs-authorization)
