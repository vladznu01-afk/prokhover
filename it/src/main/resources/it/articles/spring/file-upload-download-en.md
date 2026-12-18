# Stage 15 - File Upload and Download APIs

Files are not ordinary JSON. They have size, media type, binary content, storage location, permissions, and download headers. A careless upload endpoint can fill disk or accept dangerous content.

A user sees an upload error, yet the controller has no record of the attempt. A proxy or multipart parser may have enforced its own request limit before the Java method ran.

![Stage 15 - File Upload and Download APIs](/it-assets/images/spring/diagrams/spring-mvc-flow.avif)

## Which component rejects an oversized file?

The method checks the size of the parsed file. The surrounding server can also limit the complete request, including multipart headers. Allow for that overhead when setting a request limit. Store files under server-generated identifiers outside the public directory.

```java
@PostMapping(value = "/api/files", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
FileResponse upload(@RequestPart MultipartFile file) {
    if (file.getSize() > maxUploadBytes) {
        throw new FileTooLargeException();
    }
    return fileService.store(file);
}
```

Send test files just below, exactly at and just above the limit. The strict greater-than check permits equality. Record which layer rejects the larger request. On download, check the caller’s permission for the stored object before sending bytes.
