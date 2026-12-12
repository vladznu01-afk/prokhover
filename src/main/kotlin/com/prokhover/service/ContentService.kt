package com.prokhover.service

import com.prokhover.config.ContentProperties
import com.prokhover.model.Article
import com.prokhover.model.Category
import com.prokhover.model.Site
import com.prokhover.model.SiteLanguage
import com.prokhover.model.Subcategory
import org.commonmark.node.Heading
import org.commonmark.parser.Parser
import org.commonmark.renderer.html.HtmlRenderer
import org.slf4j.LoggerFactory
import org.springframework.core.io.ClassPathResource
import org.springframework.core.io.support.PropertiesLoaderUtils
import org.springframework.stereotype.Service

@Service
class ContentService(
    properties: ContentProperties,
    catalog: ArticleCatalog,
    parser: Parser,
    renderer: HtmlRenderer
) {
    val lifeWheelAreas = properties.lifeWheelAreas
    private val logger = LoggerFactory.getLogger(javaClass)
    private val coverDimensions = PropertiesLoaderUtils.loadAllProperties("cover-previews.properties")
    private val covers = coverDimensions.stringPropertyNames().associateWith { file ->
        val (width, height) = coverDimensions.getProperty(file).split(',').map(String::toInt)
        val previews = listOf(320, 640, 960).mapNotNull { size ->
            val path = "/images/previews/${file.substringBeforeLast('.')}-${size}.avif"
            if (size < width && ClassPathResource("static$path").exists()) "$path ${size}w" else null
        }
        Article.Cover(width, height, (previews + "/images/$file ${width}w").joinToString(", "))
    }
    private val sites = SiteLanguage.entries.associateWith { language ->
        val source = properties.languages.getValue(language.code)
        val byCategory = catalog.localized(language.code, source.categories.keys)
        val categories = source.categories.entries.sortedBy { it.value.position }.map { (slug, category) ->
            val subcategorySlugs = category.subcategories.map { it.slug }.toSet()
            val articles = byCategory[slug].orEmpty().map { article ->
                require(article.image in covers && ClassPathResource("static/images/${article.image}").exists()) {
                    "Missing cover or preview manifest entry for ${article.slug}: ${article.image}"
                }
                require(article.body.isNotBlank()) { "Empty article in ${language.code}: ${article.slug}" }
                require(article.subcategory in subcategorySlugs ||
                    (subcategorySlugs.isEmpty() && article.subcategory.isEmpty())) {
                    "Invalid subcategory for ${article.slug} in ${language.code}/$slug"
                }
                val document = parser.parse(article.body)
                // The article template provides the page title.
                (document.firstChild as? Heading)?.takeIf { it.level == 1 }?.unlink()
                val stylesheet = "/articles/${article.slug}/article.css".takeIf {
                    ClassPathResource("static$it").exists()
                }
                Article(article, slug, category.name, renderer.render(document), covers[article.image], stylesheet)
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
        Site(source.labels, source.pages, categories, articles, properties.editorPicks)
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
