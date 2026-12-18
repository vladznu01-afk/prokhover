# Returning HTTP Status Codes in Spring Boot

A client submits a valid registration without an ID. When creation succeeds, the response can identify the new resource and let the client open its profile immediately.

## How does the client find a newly created user?

With location set to /api/users/42, the builder sets status 201 and a Location header. The body can carry a public representation of the saved user. Return this only after the application has successfully created the resource.

```java
return ResponseEntity.created(location).body(response);
```

Follow the returned location with an authorized GET and compare its ID to the body. If processing was only queued, consider 202 and a way to monitor it. A successful response with no body can use 204 when the contract calls for it.
