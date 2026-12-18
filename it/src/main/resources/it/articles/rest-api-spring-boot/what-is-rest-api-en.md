# How a REST API Returns a Resource

A profile page and a mobile app both need user 15. They can request a representation of the same resource using its URL without knowing how the server stores it.

## What does a resource look like over HTTP?

The request line selects a resource and uses GET to read it. Accept expresses a preference for JSON. If the user exists and access is allowed, a typical reply is 200 with Content-Type application/json and a body containing the user’s public fields.

```http
GET /api/users/15 HTTP/1.1
Host: api.example
Accept: application/json
```

Change only the last segment to another permitted ID. The response should describe that user while keeping the agreed shape. Now compare a missing ID with a successful lookup. A client should be able to choose between rendering a profile and a missing-user message by reading the status.
