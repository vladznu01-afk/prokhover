# Register and Login Flow

Registration creates a stored account. Login checks a credential and establishes a security context. A product can offer automatic sign-in after registration, but saving a database row alone does not do that.

## When does a new account become a signed-in session?

This service fragment encodes the supplied password before persistence. It assumes validation and a configured encoder. Keep the saved object internal and return a public response that excludes the credential hash.

```java
User register(RegisterRequest request) {
    String hash = encoder.encode(request.password());
    return repository.save(new User(request.email(), hash));
}
```

Register a test user, then open a fresh session and request a protected page. Check that authentication is required. After a successful login, verify access and then log out. Also test concurrent signups against a unique account constraint.
