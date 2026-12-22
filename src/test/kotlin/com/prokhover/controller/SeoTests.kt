package com.prokhover.controller

import com.prokhover.laboratory.LaboratoryCatalog
import org.springframework.beans.factory.annotation.Autowired
import com.prokhover.model.SiteLanguage
import org.junit.jupiter.api.Test
import org.springframework.boot.test.context.SpringBootTest
import org.springframework.boot.test.web.server.LocalServerPort
import java.io.StringReader
import java.net.URI
import java.net.http.HttpClient
import java.net.http.HttpRequest
import java.net.http.HttpResponse
import java.time.LocalDate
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
    @Autowired
    private lateinit var laboratory: LaboratoryCatalog
    private val laboratoryLessons get() = laboratory.experiments.keys

    @Test
    fun `Cloudflare exclusion surrounds example email addresses in course code`() {
        val html = get("/category/it-tech/articles/database-advanced-basics/join-optimization").body()
        val example = html.substringAfter("<!--email_off-->", "").substringBefore("<!--/email_off-->", "")
        assertTrue("a@example.com" in example)
    }

    @Test
    fun `IT catalogue titles describe the courses in the page language`() {
        val en = get("/category/it-tech").body()
        val header = en.substringBefore("</header>")
        assertTrue("""href="/category/it-tech"""" in header)
        assertTrue("/category/it-tech/courses/" !in header)
        assertTrue("/category/it-tech/courses/svg" in en.substringAfter("</header>"))
        assertTrue("<title>Programming and Web Development Courses — Prokhover</title>" in en)
    }

    @Test
    fun `article assets load only on the pages that use them`() {
        val paradoxes = get("/article/mathematical-paradoxes").body()
        assertTrue("/articles/mathematical-paradoxes/article.css" in paradoxes)
        assertTrue("/articles/mathematical-paradoxes/intervals.js" !in paradoxes)
        assertTrue("data-root-zoom" !in paradoxes && "data-steps" !in paradoxes)
        assertTrue("paradox-proof" !in paradoxes && "diagonal.svg" in paradoxes)
        val graph = get("/article/graph-theory").body()
        assertTrue("/articles/graph-theory/article.css" in graph)
        assertTrue("/articles/graph-theory/bridge-game.js" in graph)
        assertTrue("/articles/shared/" !in graph)
        assertTrue("/articles/mathematical-paradoxes/" !in graph)
        val fees = get("/article/where-card-payment-fees-go").body()
        assertTrue("/articles/shared/money-diagram.css" in fees)
        assertTrue("/articles/where-card-payment-fees-go/article.css" in fees)
        assertTrue("/articles/graph-theory/" !in fees)
        val plain = get("/article/static-electricity").body()
        assertTrue("/articles/" !in plain)
    }

    @Test
    fun `editorial revisions match the sitemap and preserve the original date`() {
        val sitemap = get("/sitemap.xml").body()
        for (path in listOf(
            "/article/northern-white-rhino",
            "/article/how-painkillers-work",
            "/category/it-tech/articles/database-advanced-basics/join-optimization"
        )) {
            val html = get(path).body()
            val modified = Regex(""""dateModified":"([0-9-]+)"""").find(html)!!.groupValues[1]
            assertTrue(""""datePublished":"2026-12-04"""" in html)
            assertTrue("""<time datetime="$modified">""" in html)
            assertTrue("<loc>$origin$path</loc><lastmod>$modified</lastmod>" in sitemap)
        }
        assertTrue("dateModified" !in get("/article/static-electricity").body())
    }

    @Test
    fun `sitemap lists English canonical pages and omits locked topics`() {
        val sitemap = get("/sitemap.xml")
        assertEquals(200, sitemap.statusCode())
        val xml = DocumentBuilderFactory.newNSInstance().newDocumentBuilder()
            .parse(InputSource(StringReader(sitemap.body())))
        val locations = xml.getElementsByTagNameNS("http://www.sitemaps.org/schemas/sitemap/0.9", "loc")
        val urls = (0 until locations.length).map { locations.item(it).textContent }
        assertEquals(urls.size, urls.distinct().size)
        assertTrue(urls.all { it.startsWith("$origin/") && !it.startsWith("$origin/en/") && !it.startsWith("$origin/ru/") })
        assertTrue("$origin/learning-mode/making-fire" in urls)
        assertTrue("$origin/learning-mode/rope" in urls)
        assertTrue("$origin/article/rhino-species" in urls)
        assertTrue("$origin/article/static-electricity" in urls)
        for (slug in listOf("finding-water", "simple-tools", "simple-housing", "signal-for-help", "soap") + laboratoryLessons) {
            assertTrue("$origin/learning-mode/$slug" in urls)
        }
        assertTrue("$origin/learning-mode/lenses-and-refraction" !in urls)
        assertTrue("$origin/learning-mode/newtons-laws" !in urls)
        assertTrue("$origin/category/it-tech" in urls)
        assertTrue(urls.none { '?' in it || '#' in it })
        assertTrue("$origin/laboratory" !in urls)
        assertTrue("$origin/learning-mode/first-things/making-fire" !in urls)
        assertTrue(urls.none { "?topic=" in it })
        assertTrue("$origin/learning-mode/page/7" in urls)
        assertEquals(0, xml.getElementsByTagNameNS("http://www.w3.org/1999/xhtml", "link").length)

        val images = xml.getElementsByTagNameNS("http://www.google.com/schemas/sitemap-image/1.1", "loc")
        val sources = (0 until images.length).map { images.item(it).textContent }
        assertTrue("$origin/it-assets/images/architecture/yagni-principle.avif" in sources)
        assertTrue("$origin/images/graph-theory-cover.avif" in sources)
        assertTrue("$origin/images/learning/pendulum-theory.avif" in sources)
        assertTrue(sources.none { it in urls })

        val robots = get("/robots.txt")
        assertEquals(200, robots.statusCode())
        assertTrue("Sitemap: $origin/sitemap.xml" in robots.body())
    }

    @Test
    fun `IT article navigation follows course order`() {
        val base = "/category/it-tech/articles/svg"
        val first = get("$base/svg-introduction").body().substringAfter("it-neighbors")
        assertTrue("""rel="prev"""" !in first)
        assertTrue("""href="$base/tag-svg-and-svg-basics"""" in first)
        val second = get("$base/tag-svg-and-svg-basics").body().substringAfter("it-neighbors")
        assertTrue("""href="$base/svg-introduction"""" in second)
        assertTrue("""href="$base/svg-course-basics-shapes"""" in second)
    }

    @Test
    fun `multi-part lessons render all spreads in reading order`() {
        val expected = mapOf(
            "perpetual-motion" to listOf("perpetual-motion", "motion-heat", "motion-zero"),
            "simple-tools" to listOf("simple-tools", "tools-spear", "tools-axe", "tools-drill"),
            "simple-housing" to listOf("simple-housing", "housing-bed", "housing-frame", "housing-check"),
            "signal-for-help" to listOf("signal-for-help", "signal-whistle", "signal-light", "signal-ground"),
            "soap" to listOf("soap", "soap-molecule", "soap-history", "soap-making")
        )
        val spreadId = Regex("""<section[^>]*\bid="lesson-([a-z-]+)"""")
        for ((slug, ids) in expected) {
            val response = get("/learning-mode/$slug")
            assertEquals(200, response.statusCode())
            assertEquals(ids, spreadId.findAll(response.body()).map { it.groupValues[1] }.toList())
        }
    }

    @Test
    fun `mechanics laboratory is embedded in the lever lesson`() {
        val lessonPath = "/learning-mode/lever"
        val oldPage = get("/laboratory")
        assertEquals(301, oldPage.statusCode())
        val target = URI.create(oldPage.headers().firstValue("location").orElseThrow())
        assertEquals(lessonPath, target.path)
        assertEquals("laboratory", target.fragment)

        val lesson = get(lessonPath)
        assertEquals(200, lesson.statusCode())
        assertTrue("""id="laboratory"""" in lesson.body())
        assertTrue("""src="/lab-assets/""" in lesson.body())

        for (slug in laboratoryLessons) {
            val experiment = get("/learning-mode/$slug")
            assertEquals(200, experiment.statusCode())
            val theory = experiment.body().indexOf("""id="theory"""")
            val animation = experiment.body().indexOf("""id="$slug-animation"""")
            val laboratory = experiment.body().indexOf("""id="laboratory"""")
            assertTrue(theory >= 0 && theory < animation && animation < laboratory)
            assertTrue("lesson-stages" !in experiment.body())
            assertTrue("reader-sections" !in experiment.body())
            assertTrue("data-laboratory-demo" in experiment.body())
            assertTrue("""data-laboratory-topic="$slug"""" in experiment.body())
            assertTrue("""id="laboratory"""" in experiment.body())
        }

        val unrelatedLesson = get("/learning-mode/rope")
        assertEquals(200, unrelatedLesson.statusCode())
        assertTrue("""id="laboratory"""" !in unrelatedLesson.body())
        assertTrue("data-laboratory-demo" !in unrelatedLesson.body())
        assertTrue("/lab-assets/" !in unrelatedLesson.body())
    }

    @Test
    fun `rescue practice follows housing and soap remains available under materials`() {
        val base = "/learning-mode"
        val survival = get("$base/page/10").body().substringBefore("""<template id="explore-all-chapters">""")
        assertTrue("""id="topic-first-things/signal-for-help"""" in survival)
        assertTrue("""id="topic-first-things/soap"""" !in survival)
        assertTrue("""id="topic-materials/soap"""" in get("$base/page/7").body().substringBefore("<template"))
        assertTrue("""href="$base/signal-for-help"""" in get("$base/simple-housing").body())
        val signals = get("$base/signal-for-help").body()
        assertEquals(4, Regex("<fieldset>").findAll(signals).count())
        assertEquals(4, Regex("""value="correct"""").findAll(signals).count())
    }

    @Test
    fun `chapter navigation stays open and every topic has a catalog icon`() {
        val html = get("/learning-mode").body()
        assertTrue("""<nav class="explore-chapter-nav"""" in html)
        assertTrue("""aria-controls="chapter-links"""" in html)
        assertTrue("explore-masthead" !in html && "explore-page-position" !in html)
        assertTrue("""id="explore-catalog-page" aria-live="polite"""" in html)
        val firstPage = html.substringBefore("""<template id="explore-all-chapters">""")
        assertTrue("""id="chapter-introduction"""" in firstPage)
        assertEquals(1, Regex("""data-topic="""").findAll(firstPage).count())
        assertTrue("""href="/learning-mode/introduction"""" in firstPage)
        assertTrue("introduction.webp" !in firstPage)
        val introduction = get("/learning-mode/introduction").body()
        assertTrue("introduction.webp" in introduction)
        val introBody = introduction.substringAfter("<article").substringBefore("</article>")
        assertTrue("Practise in a laboratory" in introBody)
        assertTrue("Coming soon" !in introBody)
        assertTrue("""href="/learning-mode/""" !in introBody)
        assertTrue("""id="chapter-mechanics"""" !in firstPage)
        assertEquals(1, Regex("""aria-current="page"""").findAll(firstPage.substringAfter("""id="chapter-links"""")).count())
        val sprite = get("/icons/learning.svg").body()
        for (attr in listOf("data-chapter-link", "data-topic")) {
            val prefix = if (attr == "data-topic") "topic" else "chapter"
            val entries = Regex("""$attr="([^"]+)"""").findAll(html).map { it.groupValues[1] }.toSet()
            assertTrue(entries.isNotEmpty())
            for (entry in entries) {
                val slug = if (entry == "military/making-fire") "military-making-fire" else entry.substringAfter('/')
                val id = "$prefix-$slug"
                assertTrue("""href="/icons/learning.svg#$id"""" in html, id)
                assertTrue("""id="$id"""" in sprite, id)
            }
        }
        val space = get("/learning-mode/page/15").body().substringBefore("<template")
        assertTrue("""id="chapter-space"""" in space)
        for (slug in listOf("moon-phases", "satellite-orbits")) {
            assertTrue("""href="/learning-mode/$slug"""" in space)
            val lesson = get("/learning-mode/$slug")
            assertEquals(200, lesson.statusCode())
            assertTrue("""href="/learning-mode/page/15#chapter-space"""" in lesson.body())
        }
    }

    @Test
    fun `mechanics catalog orders foundations before applications and marks unpublished topics`() {
        val expected = listOf(
            "motion-and-acceleration", "newtons-laws", "friction", "momentum-and-collisions",
            "work-energy-and-power", "rotation-and-torque", "center-of-mass-and-equilibrium", "lever",
            "inclined-plane-and-screw", "pulleys", "crane", "axles-and-bearings", "gears-and-gear-ratios",
            "belt-and-chain-drives", "bicycle", "gearbox-and-rolling-mill", "oscillations-and-pendulums",
            "timepieces", "flywheel", "perpetual-motion"
        )
        val topicId = Regex("""id="topic-mechanics/([a-z-]+)"""")
        val base = "/learning-mode"
        val catalog = get("$base/page/2")
        assertEquals(200, catalog.statusCode())
        val visibleCatalog = catalog.body().substringBefore("""<template id="explore-all-chapters">""")
        assertEquals(expected, topicId.findAll(visibleCatalog).map { it.groupValues[1] }.toList())
        val newTopic = visibleCatalog.substringAfter("""id="topic-mechanics/newtons-laws"""").substringBefore("</li>")
        assertTrue("""class="explore-topic-card is-locked"""" in newTopic)
        assertTrue("Coming soon" in newTopic)
        assertTrue("""name="robots" content="noindex,follow"""" in get("$base/newtons-laws").body())

        val movedTopic = "$base/loom-and-sewing-machine"
        val oldLesson = get("$base/mechanics/loom-and-sewing-machine")
        assertEquals(301, oldLesson.statusCode())
        assertEquals(movedTopic, URI.create(oldLesson.headers().firstValue("location").orElseThrow()).path)
        val oldCatalog = get("$base?topic=mechanics%2Floom-and-sewing-machine")
        assertEquals(301, oldCatalog.statusCode())
        val destination = URI.create(oldCatalog.headers().firstValue("location").orElseThrow())
        assertEquals(movedTopic, destination.toString())
        val industryCatalog = get("$base/page/16").body()
            .substringBefore("""<template id="explore-all-chapters">""")
        assertTrue("""id="topic-industry/loom-and-sewing-machine"""" in industryCatalog)
    }

    @Test
    fun `first page uses its clean URL in pagination and redirects duplicates`() {
        for (route in listOf("/category/culture", "/category/science", "/learning-mode")) {
            val canonical = route
            val duplicate = get("$canonical?page=1")
            assertEquals(301, duplicate.statusCode(), canonical)
            assertEquals(canonical, duplicate.headers().firstValue("location").orElseThrow())
            assertEquals(200, get(canonical).statusCode())
        }

        val category = "/category/science"
        val secondPage = get("$category/page/2")
        assertEquals(200, secondPage.statusCode())
        val pagination = secondPage.body().substringAfter("""<nav class="pagination"""").substringBefore("</nav>")
        assertTrue("""href="$category"""" in pagination)
        assertTrue("?page=1" !in pagination)
        assertTrue("""rel="canonical" href="$origin$category/page/2"""" in secondPage.body())
    }

    @Test
    fun `legacy topic queries lead to published lessons or catalog cards`() {
        val base = "/learning-mode"
        val published = get("$base?topic=mechanics%2Fgearbox-and-rolling-mill")
        assertEquals(301, published.statusCode())
        assertEquals("$base/gearbox-and-rolling-mill", published.headers().firstValue("location").orElseThrow())
        assertEquals(404, get("$base?topic=art%2Funknown-topic").statusCode())

        val response = get("$base?topic=art%2Fpoetry")
        assertEquals(301, response.statusCode())
        val target = URI.create(response.headers().firstValue("location").orElseThrow())
        assertEquals("$base/page/20", target.path)
        assertEquals(null, target.query)
        assertEquals("topic-art/poetry", target.fragment)
        val oldPath = get("/en/learning-mode/art/poetry/")
        assertEquals(301, oldPath.statusCode())
        assertEquals(target.toString(), oldPath.headers().firstValue("location").orElseThrow())

        val catalog = get("$base/page/20")
        assertEquals(200, catalog.statusCode())
        assertTrue("""rel="canonical" href="$origin$base/page/20"""" in catalog.body())
        assertTrue("""id="topic-art/poetry"""" in catalog.body())
    }

    @Test
    fun `magazine and IT articles expose a localized machine readable publication date`() {
        val dateElement = Regex("""<time datetime="(\d{4}-\d{2}-\d{2})">([^<]+)</time>""")
        for (route in listOf(
            "/article/static-electricity",
            "/category/it-tech/articles/svg/svg-introduction"
        )) {
            val response = get(route)
            assertEquals(200, response.statusCode(), route)
            val (iso, label) = requireNotNull(dateElement.find(response.body())) { route }.destructured
            val language = SiteLanguage.EN
            assertEquals(language.formatDate(LocalDate.parse(iso)), label)
            assertTrue(""""datePublished":"$iso"""" in response.body(), route)
        }
    }

    @Test
    fun `rendered metadata follows the canonical route and availability`() {
        val lesson = get("/learning-mode/making-fire").body()
        assertTrue("""rel="canonical" href="$origin/learning-mode/making-fire"""" in lesson)
        assertTrue("hreflang" !in lesson && "language-switch" !in lesson)
        assertTrue("application/ld+json" in lesson && """"@type":"Article"""" in lesson)
        assertTrue("""name="robots" content="noindex,follow"""" in get("/learning-mode/lenses-and-refraction").body())
        val secondPage = "/category/geography-nature/page/2"
        val secondCategoryPage = get(secondPage).body()
        assertTrue("""rel="canonical" href="$origin$secondPage"""" in secondCategoryPage)
        assertTrue("· Page 2 — Prokhover</title>" in secondCategoryPage)
        assertEquals(404, get("/article/no-such-article").statusCode())
    }

    @Test
    fun `missing pages preserve 404 and link to local navigation`() {
        for (prefix in listOf("", "/en")) {
            val response = get("$prefix/article/no-such-article", "text/html")
            assertEquals(404, response.statusCode())
            val page = response.body()
            val heading = "Page not found"
            assertTrue("<h1>$heading</h1>" in page)
            assertTrue("""href="/categories"""" in page)
            assertTrue("""name="robots" content="noindex,follow"""" in page)
        }
    }

    @Test
    fun `canonical English home drops campaign parameters and articles link to localized siblings`() {
        val alias = get("/en?utm_source=example")
        assertEquals(301, alias.statusCode())
        assertEquals("/", alias.headers().firstValue("location").orElseThrow())
        for (route in listOf("/", "/learning-mode/lever", "/article/california-gold-rush")) {
            val response = get(route)
            assertEquals(200, response.statusCode())
            assertEquals("en", response.headers().firstValue("Content-Language").orElseThrow())
            if (route.startsWith("/article/")) {
                val related = response.body().substringAfter("""class="related-articles"""", "").substringBefore("</nav>")
                assertTrue("""href="/article/""" in related)
                assertTrue(route !in related)
            }
        }
    }

    @Test
    fun `legacy pages redirect directly to their English equivalents`() {
        for ((path, target) in mapOf(
            "/en/article/who-are-yankees/" to "/article/who-are-yankees",
            "/article/northern-white-rhino/" to "/article/northern-white-rhino",
            "/en/article/mathematical-paradoxes/?lang=en" to "/article/mathematical-paradoxes",
            "/en/learning-mode/?page=2" to "/learning-mode/page/2",
            "/learning-mode/page/2/" to "/learning-mode/page/2",
            "/category/science/" to "/category/science",
            "/en/category/science/?page=1" to "/category/science",
            "/category/home-garden/?page=1" to "/category/culture",
            "/en/category/it-tech/" to "/category/it-tech",
            "/en/category/it-tech/articles/svg/svg-introduction/" to "/category/it-tech/articles/svg/svg-introduction",
            "/sitemap.xml/" to "/sitemap.xml",
            "/en/sitemap.xml" to "/sitemap.xml",
            "/en" to "/",
            "/en/" to "/",
            "/ru/" to "/",
            "/en/article/static-electricity" to "/article/static-electricity",
            "/en/learning-mode/lever" to "/learning-mode/lever",
            "/en/category/it-tech/articles/svg/svg-introduction" to "/category/it-tech/articles/svg/svg-introduction",
            "/article/static-electricity?utm_source=test" to "/article/static-electricity",
            "/ru/learning-mode?page=2&lang=ru" to "/learning-mode/page/2",
            "/en/category/geography-nature?page=2" to "/category/geography-nature/page/2",
            "/en/learning-mode/page/1" to "/learning-mode",
            "/en/article/static-electricity?lang=ru" to "/article/static-electricity",
            "/learning-mode?page=2" to "/learning-mode/page/2",
            "/en/category/it-tech" to "/category/it-tech",
            "/category/home-garden/garden" to "/category/geography-nature/garden",
            "/en/category/home-garden/food" to "/category/culture/food",
            "/category/medicine/human-body" to "/category/science/human-body"
        )) {
            val response = get(path)
            assertEquals(301, response.statusCode(), path)
            assertEquals(target, response.headers().firstValue("location").orElseThrow(), path)
            assertEquals(200, get(target).statusCode(), target)
        }
    }

    @Test
    fun `unknown aliases do not redirect to unrelated pages`() {
        for (path in listOf("/article/missing/", "/en/article/missing/", "/category/medicine/unknown/")) {
            assertEquals(404, get(path).statusCode(), path)
        }
    }

    @Test
    fun `every former English page and trailing slash resolves in one permanent hop`() {
        val sitemap = get("/sitemap.xml").body()
        val paths = Regex("<loc>([^<]+)</loc>").findAll(sitemap).map { URI.create(it.groupValues[1]).path }.toList()
        assertTrue(paths.isNotEmpty())
        for (path in paths) {
            val aliases = if (path == "/") listOf("/en/") else listOf("/en$path", "$path/", "/en$path/")
            for (alias in aliases) {
                val response = get(alias)
                assertEquals(301, response.statusCode(), alias)
                assertEquals(path, response.headers().firstValue("location").orElseThrow(), alias)
            }
        }
    }

    private fun get(path: String, accept: String = "*/*"): HttpResponse<String> = http.send(
        HttpRequest.newBuilder(URI.create("http://127.0.0.1:$port$path")).header("Accept", accept).GET().build(),
        HttpResponse.BodyHandlers.ofString()
    )
}
