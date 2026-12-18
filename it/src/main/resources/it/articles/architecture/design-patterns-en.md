# Stage 8 - Design Patterns

Design Patterns are named solutions to recurring design problems. The value of a pattern is shared language and a tested structure, not decoration. A backend developer should know patterns well enough to recognize when Strategy, Factory, Adapter, Decorator, or Template Method solves a real problem.

![Stage 8 - Design Patterns](/it-assets/images/architecture/design-patterns.avif)

## Which shipping rule belongs in checkout?

A store offers collection and courier delivery. Checkout needs a fee, while each delivery option knows how to compute its own. A Strategy gives both calculations one small interface.

```java
interface ShippingFee { int cents(int grams); }
ShippingFee pickup = grams -> 0;
ShippingFee courier = grams -> grams <= 1000 ? 500 : 800;
```

For a 1,200 gram parcel, switching from pickup to courier changes the charge from zero to 800 cents. Test the courier rule at 1,000 and 1,001 grams. If a third carrier appears, add its calculation and update the selection step. The total still adds the result of cents to the subtotal.
