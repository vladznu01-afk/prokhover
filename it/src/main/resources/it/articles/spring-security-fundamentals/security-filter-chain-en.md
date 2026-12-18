# Spring Security Filter Chains for Browser Sessions

A browser can open the help page without signing in. The profile page requires a session. Spring Security applies a chain of filters before Spring MVC invokes either controller.

## Which requests reach the controller?

This minimal browser configuration allows the public help path and requires authentication elsewhere. Form login supplies a login flow. The default CSRF protection remains in place for unsafe methods.

```java
@Bean
SecurityFilterChain browser(HttpSecurity http) throws Exception {
    return http.authorizeHttpRequests(auth -> auth
        .requestMatchers("/help").permitAll()
        .anyRequest().authenticated())
        .formLogin(Customizer.withDefaults())
        .build();
}
```

Open the profile in a new browser session and follow the login redirect. Once signed in, compare a test form submission with and without a valid CSRF token. A rejected request should never change the stored profile. See [Spring’s CSRF reference](https://docs.spring.io/spring-security/reference/servlet/exploits/csrf.html).
