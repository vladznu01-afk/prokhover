# Request and Response DTOs in Spring MVC

A signup form sends a name and an email. The database assigns an ID. Two small data transfer objects let the server describe the incoming and outgoing messages separately.

## Which fields may a new user choose?

The request record lists fields a caller can supply. The response adds the assigned ID. Map each property explicitly when creating the stored user. Keep internal permissions and password hashes out of both public shapes.

```java
record CreateUserRequest(@NotBlank String name, @NotBlank @Email String email) {}
record UserResponse(long id, String name, String email) {}
```

Send a test body that includes an unexpected admin field. Depending on the JSON configuration it may be ignored or rejected. In either case, check the stored account’s permissions. Also verify the actual response keys so a new entity field cannot quietly become public.
