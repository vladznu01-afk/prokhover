# Choosing HTTP Methods for a Spring REST Controller

A client sends a replacement profile, loses the response and retries. With PUT, applying the same intended replacement twice should leave the profile in the same state as applying it once.

## What if a replacement request is sent twice?

The path selects the resource. The body describes the replacement allowed by this contract. The service validates ownership and stores the supplied values. A handler that increments a counter on every retry would give that field a different meaning.

```java
@PutMapping("/{id}")
void replace(@PathVariable long id, @RequestBody UpdateUserRequest request) { service.replace(id, request); }
```

Read the profile after one call and again after two identical calls. Compare the relevant fields. For a partial edit, document the chosen PATCH format and what an omitted field means. For creation with a server-assigned ID, consider POST to the collection.

[Related lesson — Stage 1 - REST Best Practices](/en/category/it-tech/articles/api-design/rest-best-practices)
