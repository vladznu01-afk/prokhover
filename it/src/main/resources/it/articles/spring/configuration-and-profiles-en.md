# Stage 16 - Configuration and Profiles

The same application package can run in several environments. A typed configuration object lets you inspect which storage destination and size limit a running instance actually received.

![Stage 16 - Configuration and Profiles](/it-assets/images/spring/diagrams/spring-boot-profile-config.avif)

## Why did a staging upload land in the wrong bucket?

The profile-specific YAML supplies a bucket name through an environment variable. The numeric value is 10 MiB in bytes. Register the configuration properties record through scanning or explicit registration before injecting it into a service.

```java
@ConfigurationProperties(prefix = "app.storage")
public record StorageProperties(String bucket, long maxUploadBytes) {}
```

In application-prod.yml, bind both fields under the same prefix.

```yaml
app:
  storage:
    bucket: ${APP_STORAGE_BUCKET}
    max-upload-bytes: 10485760
```

Start a test context with a disposable bucket name and check the bound fields. Repeat with the required setting missing. Add startup validation for a blank name or nonpositive limit so a bad deployment fails before accepting uploads.
