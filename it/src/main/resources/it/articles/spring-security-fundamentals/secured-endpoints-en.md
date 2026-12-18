# Secured Endpoints

The same product path can support several HTTP methods. If a reader can browse products, the server still needs a separate decision for requests that change the catalog.

## Can a catalog reader also change prices?

This configuration fragment grants GET to users and administrators. POST requires the administrator role. The final rule denies requests that did not match earlier rules. Place narrow rules before broad patterns because the first matching rule applies.

```java
http.authorizeHttpRequests(auth -> auth
    .requestMatchers(HttpMethod.GET, "/api/products/**").hasAnyRole("USER", "ADMIN")
    .requestMatchers(HttpMethod.POST, "/api/products/**").hasRole("ADMIN")
    .anyRequest().denyAll());
```

Test each method with both identities, supplying the required CSRF token for a session-based write. An ordinary user should read but fail to create. Also test an unlisted method. See [Spring’s request authorization guide](https://docs.spring.io/spring-security/reference/servlet/authorization/authorize-http-requests.html).
