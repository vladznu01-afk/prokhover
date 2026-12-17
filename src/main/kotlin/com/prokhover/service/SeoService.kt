package com.prokhover.service

import com.prokhover.explore.service.LearningLessonService
import com.prokhover.it.service.ItCatalogService
import com.prokhover.model.SiteLanguage
import com.prokhover.model.SiteRoutes
import org.springframework.beans.factory.annotation.Value
import org.springframework.stereotype.Service
import tools.jackson.databind.json.JsonMapper
import java.io.StringWriter
import java.net.URI
import java.time.LocalDate
import javax.xml.stream.XMLOutputFactory

@Service
class SeoService(
    @Value("\${prokhover.seo.origin}") publicOrigin: String,
    private val json: JsonMapper,
    content: ContentService,
    learning: LearningLessonService,
    itCatalog: ItCatalogService
) {
    private val origin = publicOrigin.trimEnd('/')
    private val standardImage = "$origin/images/prokhover-social.jpg"
    private val publisher = mapOf("@type" to "Organization", "name" to "Prokhover", "url" to "$origin/")

    init {
        val uri = URI.create(origin)
        require(uri.scheme == "https" && uri.host != null && uri.userInfo == null &&
            uri.rawPath.isEmpty() && uri.rawQuery == null && uri.rawFragment == null) {
            "prokhover.seo.origin must be an HTTPS origin"
        }
    }

    private val indexablePaths = buildSet {
        add("/")
        add(SiteRoutes.categories)
        add(SiteRoutes.about)
        add(SiteRoutes.contact)
        for (page in 1..learning.catalogPage(1).total) add(SiteRoutes.page(SiteRoutes.learningCatalog, page))
        for (chapter in learning.chapters) {
            for (topic in chapter.topics) if (topic.availableLesson != null) add(topic.path)
        }
        for (category in content.site(SiteLanguage.RU).categories) {
            val path = SiteRoutes.category(category.slug)
            for (page in 1..SiteRoutes.categoryPageCount(category.articles.size)) add(SiteRoutes.page(path, page))
            for (subcategory in category.subcategories) {
                for (page in 1..SiteRoutes.categoryPageCount(subcategory.articles.size)) {
                    add(SiteRoutes.page("$path/${subcategory.slug}", page))
                }
            }
            for (article in category.articles) add(SiteRoutes.article(article.entry.slug))
        }
        add(SiteRoutes.it)
        for (course in itCatalog.courses) {
            add(SiteRoutes.course(course.slug))
            for (key in course.articles) add(SiteRoutes.itArticle(key))
        }
    }

    private val imagesByPage = buildMap {
        for (language in SiteLanguage.entries) {
            for (category in content.site(language).categories) {
                for (article in category.articles) {
                    put(language.url(SiteRoutes.article(article.entry.slug)), buildSet {
                        add("/images/${article.entry.image}")
                        inlineImage.findAll(article.html).forEach { add(it.groupValues[1]) }
                    })
                }
            }
            for (chapter in learning.chapters) {
                for (topic in chapter.topics) {
                    val first = topic.availableLesson ?: continue
                    val spreads = listOf(first) + topic.followUpLessons
                    put(language.url(topic.path), spreads.mapTo(linkedSetOf()) {
                        learning.lesson(it, language.code).illustration.src
                    })
                }
            }
        }
    }

    val robots: String = "User-agent: *\nAllow: /\n\nSitemap: $origin/sitemap.xml\n"
    val sitemap: String by lazy(::renderSitemap)

    fun page(
        language: SiteLanguage,
        path: String,
        title: String,
        description: String,
        imagePath: String? = null,
        article: Boolean = false,
        noIndex: Boolean = false,
        breadcrumbs: List<Breadcrumb> = emptyList(),
        publishedOn: LocalDate? = null
    ): Page {
        val alternates = alternates(path)
        val canonical = alternates.getValue(language.code)
        val image = imagePath?.takeIf { it.startsWith("/") && !it.startsWith("//") }?.let { origin + it }
        val summary = summarize(description)
        val graph = buildList {
            if (path == "/") {
                add(mapOf(
                    "@type" to "WebSite", "name" to "Prokhover", "url" to canonical,
                    "description" to summary, "inLanguage" to language.code, "publisher" to publisher
                ))
            }
            if (article) {
                add(mapOf(
                    "@type" to "Article", "headline" to title, "description" to summary,
                    "mainEntityOfPage" to canonical, "image" to (image ?: standardImage),
                    "inLanguage" to language.code, "publisher" to publisher
                ) + listOfNotNull(publishedOn?.let { "datePublished" to it.toString() }))
            }
            if (breadcrumbs.isNotEmpty()) {
                add(mapOf("@type" to "BreadcrumbList", "itemListElement" to breadcrumbs.mapIndexed { index, crumb ->
                    mapOf("@type" to "ListItem", "position" to index + 1,
                        "name" to crumb.name, "item" to url(language, crumb.path))
                }))
            }
        }
        val structuredData = graph.takeIf { it.isNotEmpty() }?.let {
            json.writeValueAsString(mapOf("@context" to "https://schema.org", "@graph" to it))
                .replace("<", "\\u003c")
        }
        return Page(
            "$title — Prokhover", summary, canonical, alternates, if (article) "article" else "website",
            image ?: standardImage, standardImage, noIndex, structuredData
        )
    }

    private fun renderSitemap(): String {
        val output = StringWriter()
        val xml = XMLOutputFactory.newFactory().createXMLStreamWriter(output)
        xml.writeStartDocument("UTF-8", "1.0")
        xml.writeStartElement("urlset")
        xml.writeDefaultNamespace("http://www.sitemaps.org/schemas/sitemap/0.9")
        val xhtml = "http://www.w3.org/1999/xhtml"
        xml.writeNamespace("xhtml", xhtml)
        val image = "http://www.google.com/schemas/sitemap-image/1.1"
        xml.writeNamespace("image", image)
        for (path in indexablePaths) {
            val alternates = alternates(path)
            for (language in SiteLanguage.entries) {
                xml.writeCharacters("\n")
                xml.writeStartElement("url")
                xml.writeStartElement("loc")
                xml.writeCharacters(alternates.getValue(language.code))
                xml.writeEndElement()
                for ((code, target) in alternates) {
                    xml.writeEmptyElement("xhtml", "link", xhtml)
                    xml.writeAttribute("rel", "alternate")
                    xml.writeAttribute("hreflang", code)
                    xml.writeAttribute("href", target)
                }
                for (src in imagesByPage[language.url(path)].orEmpty()) {
                    xml.writeStartElement("image", "image", image)
                    xml.writeStartElement("image", "loc", image)
                    xml.writeCharacters(origin + src)
                    xml.writeEndElement()
                    xml.writeEndElement()
                }
                xml.writeEndElement()
            }
        }
        xml.writeCharacters("\n")
        xml.writeEndElement()
        xml.writeEndDocument()
        xml.close()
        return output.toString()
    }

    private fun summarize(description: String): String {
        val normalized = description.replace(whitespace, " ").trim()
        if (normalized.length <= 165) return normalized
        val prefix = normalized.take(164)
        return prefix.substringBeforeLast(' ', prefix).trimEnd(',', '.', ':') + "…"
    }

    private fun alternates(path: String) =
        SiteLanguage.entries.associate { it.code to url(it, path) } + ("x-default" to url(SiteLanguage.RU, path))

    private fun url(language: SiteLanguage, path: String) = origin + language.url(path)

    data class Breadcrumb(val name: String, val path: String)

    data class Page(
        val title: String,
        val description: String,
        val canonical: String,
        val alternates: Map<String, String>,
        val type: String,
        val image: String,
        val standardImage: String,
        val noIndex: Boolean,
        val structuredData: String?
    )

    private companion object {
        val inlineImage = Regex("""<img\s[^>]*?\bsrc=["'](/(?:images|articles)/[^"'\s]+)["']""")
        val whitespace = Regex("\\s+")
    }
}
