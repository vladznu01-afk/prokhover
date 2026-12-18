# JWT Basics

Two APIs trust one identity provider. A signed access token issued for the calendar must still be rejected by the billing API. Signature verification alone cannot tell the receiver which application the issuer intended.

## Which service should accept a token?

These illustrative claims identify an issuer, a subject and an audience. A real access token also needs the required time limits and a validated signature. Configure the receiver with trusted keys, an allowed algorithm and its expected issuer and audience.

```json
{"iss":"https://identity.example","sub":"user-42","aud":"calendar"}
```

In a test environment, present a valid calendar token to billing. The audience mismatch should stop processing before any invoice lookup. A signed token’s payload may be readable, so keep secrets out of it. See [JWT Best Current Practices](https://www.rfc-editor.org/rfc/rfc8725).
