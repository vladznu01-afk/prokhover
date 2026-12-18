# Filtering Spring Boot REST Results by Status

A staff directory initially lists every account the caller may see. Selecting ACTIVE should narrow that list. Make the behavior of a missing filter explicit before writing the query.

## What should an omitted status mean?

Spring binds a supplied status to the enum. With required set to false, an absent object parameter can arrive as null. In the service, start from the caller’s permitted rows and add an equality condition only when the status is present.

```java
@GetMapping
List<UserResponse> find(@RequestParam(required=false) Status status) { return service.find(status); }
```

Try three requests against one active and one disabled account. No filter returns both authorized rows. ACTIVE returns one. An unknown enum value should produce a client error with the default conversion rules. Avoid silently widening an invalid filter to the entire directory.

[Related lesson — Stage 5 - Filtering](/en/category/it-tech/articles/api-design/filtering)
