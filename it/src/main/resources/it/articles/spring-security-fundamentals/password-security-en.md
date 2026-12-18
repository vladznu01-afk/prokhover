# Password Security

A salted password hash incorporates a fresh random value during encoding. Two accounts using the same password can therefore store different encoded strings.

## Why do two encodings of one password differ?

Use the configured PasswordEncoder to store the encoded value at registration. During login, matches uses the parameters and salt recorded in that stored value. Comparing it to a fresh encoding would reject legitimate users.

```java
PasswordEncoder encoder = PasswordEncoderFactories.createDelegatingPasswordEncoder();
String saved = encoder.encode(rawPassword);
boolean accepted = encoder.matches(candidate, saved);
```

In a unit test, encode the same synthetic input twice. Both stored values should accept the original through matches and reject a different input. Keep the test values out of logs. See [Spring Security’s password storage guide](https://docs.spring.io/spring-security/reference/features/authentication/password-storage.html) for encoder selection and upgrades.
