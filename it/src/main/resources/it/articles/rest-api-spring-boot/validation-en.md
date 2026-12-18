# Request Validation

A field can be optional and still have a format rule. If registration requires an email, express both presence and format so that a missing value cannot slip through.

## Why did a blank address pass an email check?

NotBlank rejects missing or whitespace-only strings. Email checks the supplied address format. Size limits the name length. Enable Bean Validation and annotate the controller’s request body with @Valid so these constraints run during request handling.

```java
record CreateUserRequest(
    @NotBlank @Size(max = 80) String name,
    @NotBlank @Email String email
) {}
```

Keep the name valid and try a missing address, spaces, a malformed address and a well-formed one. Only the last should reach the registration service. A valid format cannot tell you whether the user controls that mailbox.

[Related lesson — Stage 11 - Request Validation with Bean Validation](/en/category/it-tech/articles/spring/request-validation)
