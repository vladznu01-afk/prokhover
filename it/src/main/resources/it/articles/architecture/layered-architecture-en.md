# Stage 1 - Layered Architecture

Layered Architecture is the first architectural shape most backend developers meet. It divides code by responsibility: controllers speak HTTP, services coordinate use cases, repositories talk to storage, and domain objects represent business concepts. The point is not to create folders named controller, service, and repository. The point is to stop every class from knowing every detail of the system.

![Stage 1 - Layered Architecture](/it-assets/images/architecture/layered-architecture.avif)

## Where does a cancellation rule belong?

A mobile app and a support desk can both cancel orders. Once a parcel has shipped, both clients must refuse the operation. Putting the check in one web controller would leave the other path unprotected.

```java
void cancel(long id) {
    Order order = orders.require(id);
    order.cancel();
    orders.save(order);
}
```

The controller parses the ID, the service coordinates the work and the order checks its own state before changing it. The repository persists the result. Test an already shipped order through both entry points. In a real concurrent checkout, also protect the save against a simultaneous shipping update.
