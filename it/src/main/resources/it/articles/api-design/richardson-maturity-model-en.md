# Stage 2 - Richardson Maturity Model

The Richardson Maturity Model is a practical way to see how close an HTTP API is to REST. Level 0 uses HTTP only as a tunnel: one endpoint receives every operation. Level 1 introduces resources, so orders, users, and invoices get separate URLs. Level 2 uses HTTP methods and status codes correctly. Level 3 adds hypermedia links that tell the client what actions are available next. Most production JSON APIs aim for strong Level 2 and use selected Level 3 ideas only where discoverability helps.

![Stage 2 - Richardson Maturity Model](/it-assets/images/api-design/richardson-maturity-model.avif)

## What changes when a service adopts HTTP semantics?

Consider the same operation at several levels of the Richardson model. Start with a single endpoint that receives a command in the body. Then assign an address to the individual order.

```text
Level 0   POST /service    {"action":"getOrder","id":7}
Level 1   POST /orders/7   {"action":"read"}
Level 2   GET  /orders/7   → 200 or 404
Level 3   The response also links to available actions.
```

At level two, a generic HTTP client can recognize a read and a missing resource. At level three, the caller can discover a cancellation link instead of constructing it. The model describes interface choices. It cannot tell you whether the order is correct or whether the caller is allowed to see it.

## Terms in the contract

| Concept | Meaning |
| --- | --- |
| Level 0 | Single endpoint, HTTP as tunnel |
| Level 1 | Separate resource URLs |
| Level 2 | Correct methods and status codes |
| Level 3 | Hypermedia links guide next actions |
