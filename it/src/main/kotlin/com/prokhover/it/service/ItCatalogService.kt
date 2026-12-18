package com.prokhover.it.service

import com.prokhover.it.config.ItProperties
import com.prokhover.it.model.ItArticle
import org.commonmark.node.Heading
import org.commonmark.node.Paragraph
import org.commonmark.parser.Parser
import org.commonmark.renderer.html.HtmlRenderer
import org.commonmark.renderer.text.TextContentRenderer
import org.springframework.beans.factory.config.YamlMapFactoryBean
import org.springframework.core.io.ClassPathResource
import org.springframework.stereotype.Service

@Service
class ItCatalogService(
    properties: ItProperties,
    parser: Parser,
    renderer: HtmlRenderer
) {
    val courses = properties.courses
    private val labels = properties.labels
    private val coursesBySlug = courses.associateBy { it.slug }
    private val articlesToCourses = courses.flatMap { course -> course.articles.map { it to course } }.toMap()
    private val glossaryByLanguage = labels.keys.associateWith(::loadGlossary)
    private val plainText = TextContentRenderer.builder().build()
    private val articles = labels.keys.associateWith { language ->
        articlesToCourses.keys.associateWith { key ->
            val resource = ClassPathResource("it/articles/$key-$language.md")
            val document = parser.parse(resource.getContentAsString(Charsets.UTF_8))
            val heading = document.firstChild
            require(heading is Heading && heading.level == 1) { "Missing article title in ${resource.path}" }
            val title = plainText.render(heading).trim()
            heading.unlink()
            val description = generateSequence(document.firstChild) { it.next }
                .filterIsInstance<Paragraph>().firstOrNull()?.let { plainText.render(it).trim() }.orEmpty()
            val publishedOn = properties.articlePublishedOn[key] ?: properties.defaultArticlePublishedOn
            val modifiedOn = properties.articleModifiedOn[key]
            require(modifiedOn == null || publishedOn == null || modifiedOn >= publishedOn) {
                "Revision predates publication for $key"
            }
            ItArticle(key, title, description.ifBlank { title }, renderer.render(document), publishedOn, modifiedOn)
        }
    }

    init {
        require(articlesToCourses.keys.containsAll(properties.articleModifiedOn.keys)) { "Unknown IT revision key" }
        require(coursesBySlug.size == courses.size) { "Duplicate IT course slug" }
        require(articlesToCourses.size == courses.sumOf { it.articles.size }) { "Duplicate IT article key" }
    }

    fun labels(language: String): ItProperties.Labels = labels.getValue(language)

    fun course(slug: String): ItProperties.Course? = coursesBySlug[slug]

    fun courseArticles(language: String, course: ItProperties.Course): List<ItArticle> =
        course.articles.map(articles.getValue(language)::getValue)

    fun glossary(language: String, articleKey: String): Map<String, String> {
        val topic = articleKey.substringBefore('/')
        return glossaryByLanguage.getValue(language)[topic] ?: glossaryByLanguage.getValue("en")[topic].orEmpty()
    }

    private fun loadGlossary(language: String): Map<String, Map<String, String>> {
        val factory = YamlMapFactoryBean()
        factory.setResources(ClassPathResource("it/glossary/terms-$language.yaml"))
        val topics = factory.getObject()?.get("topics") as? Map<*, *> ?: return emptyMap()
        return topics.entries.associate { (topic, contents) ->
            val terms = (contents as Map<*, *>)["terms"] as Map<*, *>
            (topic as String) to terms.entries.associate { (term, definition) -> term as String to definition as String }
        }
    }

    fun courseForArticle(key: String): ItProperties.Course? = articlesToCourses[key]

    fun article(language: String, key: String): ItArticle? = articles.getValue(language)[key]
}
