package com.prokhover.account

import org.junit.jupiter.api.Test
import org.springframework.beans.factory.annotation.Autowired
import org.springframework.boot.test.context.SpringBootTest
import org.springframework.boot.test.web.server.LocalServerPort
import org.springframework.security.oauth2.core.OAuth2AuthenticationException
import org.springframework.security.oauth2.core.oidc.OidcIdToken
import org.springframework.security.oauth2.core.oidc.user.DefaultOidcUser
import org.springframework.security.core.authority.SimpleGrantedAuthority
import java.net.CookieManager
import java.net.URI
import java.net.http.HttpClient
import java.net.http.HttpRequest
import java.net.http.HttpResponse
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertFalse
import kotlin.test.assertNotNull
import kotlin.test.assertTrue

@SpringBootTest(
    webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT,
    properties = ["google.client.id=test-client", "google.client.secret=test-secret"]
)
class AccountTests {
    @Autowired private lateinit var accounts: Accounts
    @Autowired private lateinit var authors: ArticleAuthors
    @Autowired private lateinit var users: Users
    @LocalServerPort private var port: Int = 0

    private val browser = HttpClient.newBuilder().cookieHandler(CookieManager()).build()

    private fun request(path: String, data: String? = null): HttpResponse<String> {
        val builder = HttpRequest.newBuilder(URI.create("http://127.0.0.1:$port$path"))
        if (data != null) builder.header("Content-Type", "application/x-www-form-urlencoded")
            .POST(HttpRequest.BodyPublishers.ofString(data))
        return browser.send(builder.build(), HttpResponse.BodyHandlers.ofString())
    }

    private fun csrf(path: String): String {
        val page = request(path).body()
        return assertNotNull(Regex("""name="_csrf" value="([^"]+)"""").find(page)).groupValues[1]
    }

    @Test
    fun `public pages omit tracking and link to payment and software notices`() {
        val page = request("/").body()
        assertFalse("googletagmanager.com" in page || "doubleclick.net" in page)
        assertTrue("""href="/terms#payments"""" in page && """name="adult"""" in page)
        val terms = request("/terms").body()
        assertTrue("""id="payments"""" in terms)
        for (name in listOf("react", "react-dom", "scheduler")) {
            val path = "/lab-assets/licenses/$name.txt"
            assertTrue(path in terms)
            assertTrue("Permission is hereby granted" in request(path).body())
        }
    }

    @Test
    fun `only registration asks for age confirmation`() {
        val login = request("/login").body()
        assertFalse("type=\"checkbox\"" in login)
        assertTrue("href=\"/oauth2/authorization/google\"" in login)
        assertTrue("name=\"eligible\"" in request("/register").body())
        val redirect = request("/oauth2/authorization/google")
        assertEquals(302, redirect.statusCode())
        assertEquals("accounts.google.com", URI.create(redirect.headers().firstValue("location").orElseThrow()).host)
    }

    @Test
    fun `only the signed-in user can edit their own private profile`() {
        assertEquals(302, request("/profile").statusCode())
        val password = "test-passphrase-01234"
        val data = "username=TestReader&password=$password&role=ADMIN"
        assertEquals(403, request("/register", data).statusCode())
        val underage = "username=young&password=$password&_csrf=${csrf("/register")}"
        assertTrue(request("/register", underage).headers().firstValue("location").orElseThrow().endsWith("/register?age"))
        assertEquals(null, users.findByUsername("young"))
        assertEquals(302, request("/register", "$data&eligible=yes&_csrf=${csrf("/register")}").statusCode())
        val reader = assertNotNull(users.findByUsername("testreader"))
        assertEquals(Role.READER, reader.role)
        assertEquals(listOf("ROLE_READER"), accounts.loadUserByUsername("testreader").authorities.map { it.authority })
        assertFalse(reader.passwordHash == password)
        assertFalse(accounts.register("TESTREADER", password))
        assertFalse(accounts.register("another", "short"))
        val signedIn = request("/login", "$data&_csrf=${csrf("/login")}")
        assertTrue(signedIn.headers().firstValue("location").orElseThrow().endsWith("/profile"))
        assertEquals(403, request("/profile", "displayName=Blocked").statusCode())
        request("/profile", "displayName=Alice&_csrf=${csrf("/profile")}")
        assertEquals("Alice", users.findByUsername("testreader")?.displayName)
        request("/profile", "displayName=%D0%90lice&_csrf=${csrf("/profile")}")
        assertEquals("Alice", users.findByUsername("testreader")?.displayName)
        assertEquals(404, request("/authors/${reader.id}").statusCode())
        val profile = request("/profile").body()
        assertTrue("Alice" in profile && ">Reader<" in profile)
        assertTrue("/icons/roles/reader.svg" in profile)
        assertFalse("testreader" in profile)
        request("/logout", "_csrf=${csrf("/profile")}")
        assertEquals(302, request("/profile").statusCode())
    }

    @Test
    fun `Google accounts require verified email and are identified by subject`() {
        fun identity(subject: String, verified: Boolean = true) = DefaultOidcUser(
            listOf(SimpleGrantedAuthority("ROLE_USER")),
            OidcIdToken.withTokenValue("fixture").subject(subject).claim("name", "Pat")
                .claim("email", "reader@example.org").claim("email_verified", verified).build()
        )
        assertFailsWith<OAuth2AuthenticationException> { accounts.signInWithGoogle(identity("unverified", false)) }
        val login = accounts.signInWithGoogle(identity("subject1"))
        assertTrue(login.authorities.any { it.authority == "ROLE_READER" })
        val first = assertNotNull(users.findByGoogleSubject("subject1"))
        accounts.signInWithGoogle(identity("subject1"))
        assertEquals(first.id, users.findByGoogleSubject("subject1")?.id)
        accounts.signInWithGoogle(identity("subject2"))
        assertTrue(first.id != users.findByGoogleSubject("subject2")?.id)
        assertEquals(null, first.passwordHash)
    }

    @Test
    fun `public credit is linked to the account without exposing private data`() {
        val author = users.saveAndFlush(User.google("author-subject", "private@example.org", "Private Name"))
        val slug = "graph-theory"
        try {
            authors.saveAndFlush(ArticleAuthor(slug, author, "Public Writer"))
            assertEquals(author.id, authors.findById(slug).orElseThrow().author.id)
            val page = request("/article/$slug").body()
            assertTrue(">Public Writer<" in page && """By <a rel="author"""" in page)
            assertFalse("/icons/roles/writer.svg" in page)
            assertTrue(page.indexOf("article-byline") < page.indexOf("article-meta"))
            assertFalse("Private Name" in page || "private@example.org" in page)
            assertTrue("""href="/authors/${author.id}"""" in page)
            assertTrue(""""url":"https://prokhover.com/authors/${author.id}"""" in page)
            assertTrue("Support Prokhover" in page)
            val publicPage = request("/authors/${author.id}").body()
            assertTrue("Public Writer" in publicPage && "Support Prokhover" in publicPage && "Published work" in publicPage)
            assertTrue("/article/$slug" in publicPage && "/logo.svg" !in publicPage)
            for (privateText in listOf("private@example.org", "Private Name", "Edit name", "My activity", "Sign out", " views")) {
                assertFalse(privateText in publicPage)
            }
            assertEquals(404, request("/authors/${author.id}?page=2").statusCode())
            assertEquals(0L, authors.findById(slug).orElseThrow().views)
            val password = "activity-test-password"
            assertTrue(accounts.register("activityreader", password))
            request("/login", "username=activityreader&password=$password&_csrf=${csrf("/login")}")
            request("/article/$slug")
            request("/learning-mode/lever")
            val reader = assertNotNull(users.findByUsername("activityreader"))
            assertEquals(1L, reader.articleOpens)
            assertEquals(1L, reader.lessonOpens)
            assertEquals(1L, authors.findById(slug).orElseThrow().views)
        } finally {
            authors.deleteById(slug)
        }
        assertFalse("Public Writer" in request("/article/$slug").body())
    }

    @Test
    fun `own visits do not inflate published views`() {
        val password = "private-writer-password"
        assertTrue(accounts.register("testwriter", password))
        val author = assertNotNull(users.findByUsername("testwriter"))
        val slug = "bear-hibernation"
        try {
            authors.saveAndFlush(ArticleAuthor(slug, author, "Writer"))
            request("/login", "username=testwriter&password=$password&_csrf=${csrf("/login")}")
            request("/article/$slug")
            val profile = request("/profile").body()
            assertTrue("Views of my work" in profile && "0 views" in profile && "View public profile" in profile)
            assertEquals(0L, authors.findById(slug).orElseThrow().views)
        } finally {
            authors.deleteById(slug)
        }
    }

    @Test
    fun `display names accept English words with common separators only`() {
        listOf("Alice", "Mary Jane", "Anne-Marie", "O'Neil").forEach { assertTrue(User.validName(it)) }
        listOf("", " ", "Аня", "Zoe2", "-Sam", "A--B", "A".repeat(81)).forEach { assertFalse(User.validName(it)) }
    }

    @Test
    fun `admin inherits all permissions while placeholders stay separate`() {
        assertEquals(setOf("ROLE_ADMIN", "ROLE_MODERATOR", "ROLE_WRITER", "ROLE_READER"),
            Role.ADMIN.authorities().map { it.authority }.toSet())
        assertEquals(setOf(Role.READER, Role.WRITER), Role.WRITER.grants())
        assertEquals(setOf(Role.READER, Role.MODERATOR), Role.MODERATOR.grants())
    }
}
