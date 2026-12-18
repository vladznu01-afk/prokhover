# Roles and Authorities

An application imports a permission named ADMIN. A method checks hasRole with the argument ADMIN. The names look identical, but Spring’s default role convention adds a prefix during that check.

## Why does an administrator fail a role check?

With method security enabled, the example expects ROLE_ADMIN by default. An exact authority check such as hasAuthority with ADMIN looks for that literal value. Inspect how the identity provider’s claims are converted to granted authorities.

```java
@PreAuthorize("hasRole('ADMIN')")
void deleteUser(long id) { repository.deleteById(id); }
```

Test the protected method through its Spring proxy with separate mock identities holding ADMIN and ROLE_ADMIN. Under the default prefix, only the second passes the role check. Decide on one naming convention and test the conversion at login.
