package com.prokhover.service

import com.prokhover.config.ContentProperties.Article
import com.prokhover.model.SiteLanguage
import org.springframework.boot.context.properties.bind.Binder
import org.springframework.boot.context.properties.source.ConfigurationPropertySources
import org.springframework.boot.env.YamlPropertySourceLoader
import org.springframework.core.io.ClassPathResource
import org.springframework.core.io.support.PathMatchingResourcePatternResolver
import org.springframework.stereotype.Component
import java.time.LocalDate

/** One directory per article. The directory name is also the public URL slug. */
@Component
class ArticleCatalog {
    private val languages = SiteLanguage.entries.map { it.code }.toSet()
    private val loader = YamlPropertySourceLoader()
    private val resolver = PathMatchingResourcePatternResolver()
    private val entries = resolver
        .getResources("classpath*:content/articles/*/article.yml")
        .map { resource ->
            val slug = resource.url.path.substringBeforeLast('/').substringAfterLast('/')
            require(slug.matches(Regex("[a-z0-9]+(-[a-z0-9]+)*")) && slug != "shared") { "Invalid slug: $slug" }
            val sources = loader.load(slug, resource)
            val metadata = Binder(ConfigurationPropertySources.from(sources))
                .bind("article", Metadata::class.java).get()
            require(metadata.translations.keys == languages) { "Expected $languages for $slug" }
            require(metadata.position > 0) { "Invalid position: $slug" }
            require(metadata.modifiedOn == null || metadata.modifiedOn >= metadata.publishedOn) {
                "Modification predates publication: $slug"
            }
            slug to metadata
        }.sortedBy { it.second.position }

    init {
        require(entries.isNotEmpty()) { "No article directories found" }
        require(entries.distinctBy { it.first }.size == entries.size) { "Duplicate article slug" }
        val slugs = entries.map { it.first }.toSet()
        for (markdown in resolver.getResources("classpath*:content/articles/*/*.md")) {
            val slug = markdown.url.path.substringBeforeLast('/').substringAfterLast('/')
            require(slug in slugs && markdown.filename?.removeSuffix(".md") in languages) {
                "Unexpected article file or missing article.yml: $markdown"
            }
        }
        entries.groupBy { it.second.position }.forEach { (position, group) ->
            require(group.size == 1) { "Duplicate position $position: ${group.map { it.first }}" }
        }
    }

    fun localized(language: String, categories: Set<String>): Map<String, List<Article>> =
        entries.groupBy({ it.second.category }) { (slug, metadata) ->
            require(metadata.category in categories) { "Unknown category for $slug: ${metadata.category}" }
            val text = metadata.translations.getValue(language)
            require(listOf(text.title, text.excerpt, text.readTime, text.imageAlt).none { it.isBlank() }) {
                "Missing translation for $slug/$language"
            }
            val body = ClassPathResource("content/articles/$slug/$language.md").getContentAsString(Charsets.UTF_8)
            Article(
                slug = slug, title = text.title, excerpt = text.excerpt, readTime = text.readTime,
                position = metadata.position, accent = metadata.accent, subcategory = metadata.subcategory,
                image = metadata.image, body = body, lifeWheel = metadata.lifeWheel,
                publishedOn = metadata.publishedOn, modifiedOn = metadata.modifiedOn, imageAlt = text.imageAlt,
                script = metadata.script?.let { asset(slug, it, "js") },
                sharedStyle = metadata.sharedStyle?.let { asset("shared", it, "css") }
            )
        }

    private fun asset(folder: String, file: String, extension: String): String {
        val path = "/articles/$folder/$file"
        require(file.matches(Regex("[a-z0-9-]+[.]$extension")) && ClassPathResource("static$path").exists()) {
            "Invalid article asset: $path"
        }
        return path
    }

    data class Metadata(
        val category: String,
        val subcategory: String,
        val position: Int,
        val publishedOn: LocalDate,
        val modifiedOn: LocalDate? = null,
        val image: String,
        val accent: String,
        val translations: Map<String, Translation>,
        val lifeWheel: Boolean = false,
        val script: String? = null,
        val sharedStyle: String? = null
    )

    data class Translation(val title: String, val excerpt: String, val readTime: String, val imageAlt: String)
}
