# Stage 10 - HATEOAS Overview

HATEOAS means Hypermedia as the Engine of Application State. In simple terms, the response can include links to actions that are currently possible. An order response might include `self`, `cancel`, `pay`, or `invoice` links depending on the order state and the current user permissions. Many JSON APIs do not use full HATEOAS everywhere, but the idea is still useful when clients need discoverability or when available actions depend on state.

![Stage 10 - HATEOAS Overview](/it-assets/images/api-design/hateoas-overview.avif)

## Which action is available on this order?

The customer can cancel a pending order until dispatch. Include the currently available action as a link so the client can discover it while reading the order.

```json
{"id":42,"links":[{"rel":"self","href":"/orders/42"},{"rel":"cancel","href":"/orders/42/cancellation"}]}
```

The contract defines the cancel relation and the method that invokes it. After dispatch, fetch the order again and omit that relation. The client can hide the button. The server must still check the latest state because another request may have shipped the parcel since the screen loaded.

## Terms in the contract

| Concept | Meaning |
| --- | --- |
| self | Link to current resource |
| action link | Link to an allowed operation |
| state | Business condition of the resource |
| discoverability | Client learns available actions from response |
