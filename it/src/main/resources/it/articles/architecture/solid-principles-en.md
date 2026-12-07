# Stage 4 — SOLID Principles

When a customer checks out, a shop calculates the discount and shipping fee, saves the order, and displays the total. A month later, the courier changes its rate and the finance team asks for a different receipt format. If the pricing rules, shipping rates, and receipt format all live in one class, both changes touch the same code.

**SOLID** is a set of five design principles for deciding where to draw boundaries in a program and what each part can expect from the others. We will apply each principle to the same online shop. The examples use Java 17, prices in cents, and weights in grams.

![Stage 4 — SOLID Principles](/it-assets/images/architecture/solid-principles.avif)

## S — Single Responsibility Principle (SRP)

**Keep together code that changes for the same reason.** A responsibility is a set of decisions that belongs to a part of the program. Business decisions change discount rules. Document requirements change receipt formatting. When the `Checkout` class both calculates discounts and builds receipt lines, a request to change a receipt label sends you into the same class that decides how much the customer pays.

Separate calculation from formatting. Here, the shop gives a €5 discount when the subtotal reaches €50. The receipt formatter receives the calculated total.

```java
final class OrderPricing {
    long totalCents(long subtotalCents, long deliveryCents) {
        long discountCents = subtotalCents >= 5_000 ? 500 : 0;
        return subtotalCents - discountCents + deliveryCents;
    }
}

final class ReceiptFormatter {
    String format(long totalCents) {
        return "Total: " + totalCents + " cents";
    }
}
```

A €50 subtotal and €4 delivery fee give a total of €49. If the receipt needs to display `€49.00`, only the formatter changes. If the shop raises the discount threshold to €60, the pricing rule changes and the same order costs €54. The checkout operation can still call multiple components and own the order of the steps.

**How to check it.** A change to the threshold should take you to the pricing class and its tests. A formatting test can use a known total without building a cart. [Robert Martin on reasons for code to change](https://blog.cleancoder.com/uncle-bob/2014/05/08/SingleReponsibilityPrinciple.html)

## O — Open–Closed Principle (OCP)

**Choose an extension point where new variants regularly appear.** Suppose a `switch` inside checkout calculates the rates for courier delivery and collection. If the same method applies discounts and saves orders, adding a parcel locker option takes you back into the core checkout flow.

Give each shipping method its own calculation behind a common `DeliveryPrice` interface. Checkout receives the selected tariff and calls the same method every time.

```java
record Parcel(int grams) {}

interface DeliveryPrice {
    long quoteCents(Parcel parcel);
}

final class PickupPrice implements DeliveryPrice {
    public long quoteCents(Parcel parcel) {
        return 0;
    }
}

final class CourierPrice implements DeliveryPrice {
    public long quoteCents(Parcel parcel) {
        return parcel.grams() > 2_000 ? 700 : 400;
    }
}

final class CheckoutDelivery {
    long feeCents(Parcel parcel, DeliveryPrice tariff) {
        return tariff.quoteCents(parcel);
    }
}
```

Courier delivery for a 2,500 g parcel costs €7. Collection is free. If the shop introduces a locker option for €2.50, it can add a `LockerPrice` and register it where the customer’s selection is mapped to a tariff. The `feeCents` method stays the same. A change to the existing courier rate still belongs in `CourierPrice`.

**How to check it.** Add a third tariff and run the existing tests. The boundary works if the set of tariffs can vary independently of the checkout sequence. If the shop has one flat rate and no reason to expect another, a straightforward calculation in one method is enough. [Robert Martin on the open–closed principle](https://blog.cleancoder.com/uncle-bob/2014/05/12/TheOpenClosedPrinciple.html)

## L — Liskov Substitution Principle (LSP)

**Every implementation must keep the promises of its common type.** This is Barbara Liskov’s principle about subtype behaviour. Java checks that a `DeliveryPrice` implementation accepts a `Parcel` and returns a `long`. Working substitutions also depend on an agreement about what the method does.

Suppose the contract for `quoteCents` says it accepts any parcel with a positive weight, returns a non-negative price in cents, and makes no charge. Courier delivery and collection both meet those expectations. The following implementation compiles, but it adds a restriction on the input:

```java
final class LightParcelPrice implements DeliveryPrice {
    public long quoteCents(Parcel parcel) {
        if (parcel.grams() > 2_000) {
            throw new IllegalArgumentException("Parcel exceeds 2 kg");
        }
        return 250;
    }
}
```

Now `feeCents(new Parcel(2_500), tariff)` can fail after a simple change of tariff. Checkout supplied a weight allowed by the contract, while this implementation required a lower one. To represent a carrier’s real weight limits, revise the shared contract. One option is `OptionalLong`, with an empty result meaning the service is unavailable. Checkout can then handle that outcome for any tariff. Units also belong to a contract. Returning `7` where the caller expects `700` is a bug even though the Java types match.

**How to check it.** Run the same checks against every tariff. Include light and heavy parcels, valid prices or explicitly defined unavailability, and confirmation that a quote makes no charge. [Barbara Liskov and Jeannette Wing on behavioural subtyping](https://www.cs.cmu.edu/~wing/publications/LiskovWing94.pdf)

## I — Interface Segregation Principle (ISP)

**Give calling code the operations it uses.** The order history screen reads orders. Checkout writes them. If both use a single `OrderRepository` with methods for search, creation, deletion and export, the history screen becomes coupled to changes in that broad interface. Even a simple screen test then starts from a type that promises all those other operations.

Give the screen a read interface and checkout a write interface. In this principle, a *client* means the calling code, such as the `OrderDetails` class.

```java
import java.util.Optional;

record Order(String id, long totalCents) {}

interface OrderLookup {
    Optional<Order> findById(String id);
}

interface OrderWriter {
    void save(Order order);
}

final class OrderDetails {
    private final OrderLookup orders;

    OrderDetails(OrderLookup orders) {
        this.orders = orders;
    }

    Optional<Order> show(String id) {
        return orders.findById(id);
    }
}
```

The same database adapter can implement both interfaces. If writers later need a batch save operation, the read interface and screen tests can stay as they are. An interface can include several related methods. If the screen needs lookup and listing, both can belong to `OrderLookup`.

**How to check it.** Test `OrderDetails` with a lookup function that returns an order or `Optional.empty()`. This example limits the code’s dependencies. The customer's permission to view a given order is checked separately. [Robert Martin on interface segregation](https://cleancoders.com/episode/clean-code-episode-12)

## D — Dependency Inversion Principle (DIP)

**The business operation defines the work it needs, and the technical implementation conforms to that contract.** Suppose `Checkout` constructs a `JdbcOrderWriter` directly and imports it from the database module. Checkout then depends on how storage works. A simple test has to set up a database or replace an object that checkout creates internally.

Put the `OrderWriter` interface from the previous example on the checkout side of the boundary. It names the operation checkout needs: saving an order. The SQL adapter implements it. Application setup passes the adapter to checkout through its constructor.

```java
final class Checkout {
    private final OrderWriter orders;

    Checkout(OrderWriter orders) {
        this.orders = orders;
    }

    void place(Order order) {
        if (order.totalCents() < 0) {
            throw new IllegalArgumentException("Negative total");
        }
        orders.save(order);
    }
}
```

A test can construct `new Checkout(saved::add)`, with a `List<Order>` named `saved`. A negative total should fail and leave the list empty. A valid order should add exactly one entry. In the running application, a database adapter handles the call.

Look at the **source-code dependencies** to see the inversion. The adapter imports the interface from the checkout module, and checkout knows only `OrderWriter`. Passing a dependency through the constructor is called **dependency injection**. You could also pass a concrete `JdbcOrderWriter` through the constructor, in which case checkout would still depend on the database module. [Robert Martin on dependency inversion](https://cleancoders.com/episode/clean-code-episode-13) · [Constructor injection in Spring](https://docs.spring.io/spring-framework/reference/core/beans/dependencies/factory-collaborators.html)

## How to tell the principles apart

| A change in the shop | The question to ask |
| --- | --- |
| The receipt format changes | **S.** Do we have to touch the discount rule? |
| Parcel lockers become a delivery option | **O.** Where can we add the new tariff? |
| A tariff introduces a weight limit | **L.** What can callers still expect when they ask for a quote? |
| A separate order details screen is added | **I.** Which operations does it actually use? |
| Orders are stored a different way | **D.** Which module owns the storage contract, and who imports it? |

Start with a change that is hard to make today. Then use the question that helps you find the right place for it. [Next lesson — the DRY principle](/en/category/it-tech/articles/architecture/dry-principle)
