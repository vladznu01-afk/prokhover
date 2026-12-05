package com.prokhover.controller

import org.junit.jupiter.api.Test
import org.springframework.boot.test.context.SpringBootTest
import org.springframework.boot.test.web.server.LocalServerPort
import java.io.StringReader
import java.net.URI
import java.net.http.HttpClient
import java.net.http.HttpRequest
import java.net.http.HttpResponse
import javax.xml.parsers.DocumentBuilderFactory
import org.xml.sax.InputSource
import kotlin.test.assertEquals
import kotlin.test.assertTrue

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
class SeoTests {
    @LocalServerPort
    private var port: Int = 0
    private val http = HttpClient.newHttpClient()
    private val origin = "https://prokhover.com"

    @Test
    fun `sitemap lists canonical translations and omits locked topics`() {
        val sitemap = get("/sitemap.xml")
        assertEquals(200, sitemap.statusCode())
        val xml = DocumentBuilderFactory.newNSInstance().newDocumentBuilder()
            .parse(InputSource(StringReader(sitemap.body())))
        val locations = xml.getElementsByTagNameNS("http://www.sitemaps.org/schemas/sitemap/0.9", "loc")
        val urls = (0 until locations.length).map { locations.item(it).textContent }
        assertEquals(urls.size, urls.distinct().size)
        assertTrue(urls.all { it.startsWith("$origin/") })
        assertTrue("$origin/learning-mode/making-fire" in urls)
        assertTrue("$origin/en/learning-mode/making-fire" in urls)
        assertTrue("$origin/learning-mode/rope" in urls)
        assertTrue("$origin/en/learning-mode/rope" in urls)
        assertTrue("$origin/article/rhino-species" in urls)
        assertTrue("$origin/en/article/rhino-species" in urls)
        assertTrue("$origin/learning-mode/finding-water" !in urls)
        assertTrue("$origin/en/learning-mode/finding-water" !in urls)
        assertTrue("$origin/learning-mode/first-things/making-fire" !in urls)
        assertEquals(urls.size * 3, xml.getElementsByTagNameNS("http://www.w3.org/1999/xhtml", "link").length)

        val robots = get("/robots.txt")
        assertEquals(200, robots.statusCode())
        assertTrue("Sitemap: $origin/sitemap.xml" in robots.body())
    }

    @Test
    fun `rendered metadata follows the canonical route and availability`() {
        val lesson = get("/en/learning-mode/making-fire?utm_source=example").body()
        assertTrue("""rel="canonical" href="$origin/en/learning-mode/making-fire"""" in lesson)
        assertTrue("""href="$origin/learning-mode/making-fire" hreflang="ru"""" in lesson ||
            """hreflang="ru" href="$origin/learning-mode/making-fire"""" in lesson)
        assertTrue("application/ld+json" in lesson && """"@type":"Article"""" in lesson)
        assertTrue("""name="robots" content="noindex,follow"""" in get("/learning-mode/finding-water").body())
        val secondPage = "/category/geography-nature?page=2"
        assertTrue("""rel="canonical" href="$origin$secondPage"""" in get(secondPage).body())
        assertEquals(404, get("/article/no-such-article").statusCode())
    }

    private fun get(path: String): HttpResponse<String> = http.send(
        HttpRequest.newBuilder(URI.create("http://127.0.0.1:$port$path")).GET().build(),
        HttpResponse.BodyHandlers.ofString()
    )
}
