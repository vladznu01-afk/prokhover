package com.worldwide.worldwide.service

import com.worldwide.worldwide.config.ContentProperties
import com.worldwide.worldwide.model.Article
import com.worldwide.worldwide.model.Category
import com.worldwide.worldwide.model.Site
import com.worldwide.worldwide.model.SiteLanguage
import com.worldwide.worldwide.model.Subcategory
import org.commonmark.node.Heading
import org.commonmark.parser.Parser
import org.commonmark.renderer.html.HtmlRenderer
import org.slf4j.LoggerFactory
import org.springframework.stereotype.Service

@Service
class ContentService(
    properties: ContentProperties,
    parser: Parser,
    renderer: HtmlRenderer
) {
    val lifeWheelAreas = properties.lifeWheelAreas
    private val logger = LoggerFactory.getLogger(javaClass)
    private val sites = SiteLanguage.entries.associateWith { language ->
        val source = properties.languages.getValue(language.code)
        val categories = source.categories.entries.sortedBy { it.value.position }.map { (slug, category) ->
            val subcategorySlugs = category.subcategories.map { it.slug }.toSet()
            val articles = category.articles.map { article ->
                require(article.body.isNotBlank()) { "Empty article in ${language.code}: ${article.slug}" }
                require(article.subcategory in subcategorySlugs ||
                    (subcategorySlugs.isEmpty() && article.subcategory.isEmpty())) {
                    "Invalid subcategory for ${article.slug} in ${language.code}/$slug"
                }
                val document = parser.parse(article.body)
                // The article template provides the page title.
                (document.firstChild as? Heading)?.takeIf { it.level == 1 }?.unlink()
                Article(article, slug, category.name, renderer.render(document))
            }.sortedBy { it.entry.position }
            val articlesByTopic = articles.groupBy { it.entry.subcategory }
            val subcategories = category.subcategories.map { topic ->
                val topicArticles = articlesByTopic[topic.slug].orEmpty()
                require(topicArticles.size >= 2) { "Too few articles in ${language.code}/$slug/${topic.slug}" }
                Subcategory(topic.slug, topic.name, topicArticles)
            }
            Category(
                slug, category.name, category.shortName ?: category.name, category.description,
                subcategories, articles
            )
        }
        val articles = categories.flatMap { it.articles }.sortedBy { it.entry.position }
        require(articles.map { it.entry.slug }.toSet().size == articles.size) {
            "Duplicate article slug in ${language.code}"
        }
        logger.info("Loaded {} categories and {} articles in {}", categories.size, articles.size, language.code)
        Site(source.labels, categories, articles, properties.editorPicks)
    }

    init {
        require(lifeWheelAreas.size == 8 && lifeWheelAreas.all { area ->
            SiteLanguage.entries.all { language ->
                !area.name[language.code].isNullOrBlank() && !area.advice[language.code].isNullOrBlank()
            }
        }) { "The Life Wheel needs eight areas with translated advice" }
        val russian = sites.getValue(SiteLanguage.RU)
        val english = sites.getValue(SiteLanguage.EN)
        require(russian.categories.map { it.slug } == english.categories.map { it.slug }) {
            "Category slugs must match in both languages"
        }
        for ((ru, en) in russian.categories.zip(english.categories)) {
            require(ru.subcategories.map { it.slug } == en.subcategories.map { it.slug }) {
                "Subcategory slugs must match for ${ru.slug}"
            }
            require(ru.articles.map { it.entry.slug to it.entry.subcategory } ==
                en.articles.map { it.entry.slug to it.entry.subcategory }) {
                "Article and subcategory assignments must match for ${ru.slug}"
            }
        }
    }

    fun site(language: SiteLanguage): Site = sites.getValue(language)
}
