# Stage 5 - DRY Principle

DRY means Do not Repeat Yourself, but the important word is not repeat. The important word is knowledge. Two similar lines of code are not always a problem. Two places that encode the same business rule are a problem, because one place will eventually change while the other is forgotten.

![Stage 5 - DRY Principle](/it-assets/images/architecture/dry-principle.avif)

## Do two identical numbers represent the same rule?

A shop offers free delivery at 5,000 cents. A separate promotion awards a gift at the same amount. It is tempting to replace both values with a single threshold.

```java
boolean freeShipping = subtotal >= shippingThreshold;
boolean earnsGift = subtotal >= giftThreshold;
```

Suppose the gift threshold rises to 7,000 cents. A basket worth 6,000 now gets free delivery without a gift. Sharing a single constant would accidentally withdraw delivery too. In contrast, the cart preview and final invoice should call the same delivery policy because both promise the same price.
