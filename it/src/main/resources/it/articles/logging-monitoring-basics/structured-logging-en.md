# Structured Logging Basics

A line of text can tell a person that one request was slow. A collection of typed fields lets a search tool count slow requests by route and status.

## Which requests lasted more than a second?

The example uses a JSON event with numeric status and durationMs. A logging encoder can produce this shape from application fields. Keep the route as a template so every individual order ID does not create a new group.

```json
{
  "event": "request_finished",
  "route": "/orders/{id}",
  "status": 200,
  "durationMs": 1320
}
```

Filter for durationMs greater than 1000 and group by route. The example qualifies. If the collector stores durations as strings, verify numeric conversion before comparing them. Check the ingested record because a formatted message containing equals signs may still be a single text field.
