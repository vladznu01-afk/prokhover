# Spring Security Architecture

## Зачем это нужно

This article explains a practical backend concept from first principles. We do not start with framework magic: first define the problem, then place the tool in the application flow, and only then write code. This makes it easier for a beginner to read an existing project and understand why an annotation or command belongs at a particular layer.

Treat the example as a small real workflow: a request or command arrives, the application validates input, performs the operation, records the result, and reports failures clearly.

![Practical flow](/it-assets/images/spring/diagrams/spring-mvc-validation-exception-flow.avif)

## Основные термины

Article terms: Security Filter Chain, request, filters, Authentication, SecurityContext, authorization.

Connect a term to observable behavior, not only to its translation. An endpoint can be tested with an HTTP request, a transaction with commit and rollback, a log with contextual output, and a CI step with a command executed by a runner.

| Concept | Practical meaning |
|---|---|
| Boundary | Boundary receiving data or a request |
| Operation | Rule performing the main operation |
| Result | Result that can be verified |
| Failure | Situation that must be diagnosed and handled |

## Живой пример

```java
@Bean
SecurityFilterChain api(HttpSecurity http) throws Exception {
    return http.csrf(csrf -> csrf.disable())
        .authorizeHttpRequests(auth -> auth.requestMatchers("/auth/**").permitAll().anyRequest().authenticated())
        .build();
}
```

Copy the example into a small learning project or run the command in a safe local environment. Change one parameter and predict the result before executing it. Compare the prediction with what actually happened. This loop is more valuable than copying: it reveals which part handles input, which performs the operation, and which produces the result.

## Как читать и проектировать решение

Separate transport from application logic. An HTTP controller should not contain SQL, shell commands, or complex business rules. A service chooses the scenario, a repository or external tool performs technical work, and a DTO, log, or status code forms the contract. Linux and CI follow the same idea: a command should be reproducible, and secrets should come from the environment rather than source code.

Check edge cases: empty results, wrong parameters, missing files, unavailable ports, repeated pipeline runs, invalid JSON, or unauthorized requests. Good practice explicitly defines what happens in each case. Do not silence failures, return secrets to clients, or change production data manually when migrations or deployment processes exist for that purpose.

## Последовательность работы

1. Define the operation and its input.
2. Choose the appropriate tool or Spring component.
3. Run the action on a small real example.
4. Verify the result, failure case, and edge case.

## Итог

A good solution is not merely the shortest one; it is a predictable flow from input to result with clear boundaries, diagnostics, and safe failure handling.
