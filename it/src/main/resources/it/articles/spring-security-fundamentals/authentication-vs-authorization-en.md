# Authentication and Authorization in Spring Security

Signing in establishes who is making a request. Authorization decides whether that identity can perform a particular action on a particular resource. A reader and an editor can both be signed in successfully.

## Why can a signed-in reader still be denied access?

The example uses a Spring method rule to require an editing authority. Enable method security and call the method through its managed bean. A successful login alone does not grant that authority.

```java
@PreAuthorize("hasAuthority('document:edit')")
public void editTitle(long id, String title) {
    documents.rename(id, title);
}
```

Test an anonymous session, a signed-in reader and an editor. The first may be prompted to authenticate. The second must be denied. The editor can proceed if the remaining checks pass. For a document shared with only one team, check membership as well.

[Related lesson — Stage 19 - API Security in Practice](/en/category/it-tech/articles/spring/api-security-practice)
