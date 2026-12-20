package com.prokhover.service

import com.prokhover.model.Article
import com.prokhover.model.SiteLanguage
import kotlin.test.assertEquals
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test
import org.springframework.beans.factory.annotation.Autowired
import org.springframework.boot.test.context.SpringBootTest

@SpringBootTest
class ContentServiceTests @Autowired constructor(private val content: ContentService) {

    @Test
    fun `related articles keep circular topic order for every article`() {
        val site = content.site(SiteLanguage.EN)
        for (category in site.categories) {
            for (article in category.articles) {
                val group = category.articles.filter { it.entry.subcategory == article.entry.subcategory }
                val index = group.indexOf(article)
                val expected = (group.drop(index + 1) + group.take(index)).take(3)
                assertEquals(expected, site.relatedArticles(article), article.entry.slug)
            }
        }
    }

    @Test
    fun `home features the newest article and lists the next eight once`() {
        for (language in SiteLanguage.entries) {
            val site = content.site(language)
            val newest = site.categories.flatMap { it.articles }
                .sortedWith(compareByDescending<Article> { it.entry.publishedOn }.thenByDescending { it.entry.position })
                .take(9)
            assertEquals(newest.first(), site.featured, language.code)
            assertEquals(newest.drop(1), site.latest, language.code)
            assertTrue(site.editorPicks.none { it in newest }, language.code)
        }
    }

    @Test
    fun `subcategories cover each article exactly once`() {
        for (language in SiteLanguage.entries) {
            val site = content.site(language)
            for (category in site.categories.filter { it.subcategories.isNotEmpty() }) {
                val expectedSlugs = category.articles.map { it.entry.slug }.sorted()
                val displayedSlugs = category.subcategories.flatMap { it.articles }.map { it.entry.slug }.sorted()
                assertEquals(expectedSlugs, displayedSlugs, "${language.code}/${category.slug}")
            }
            assertEquals(listOf("geography-nature", "science", "culture"), site.categories.map { it.slug })
            val body = site.category("science")!!.subcategories.single { it.slug == "human-body" }
            assertTrue(body.articles.any { it.entry.slug == "seaweed-baths" })
        }
    }

    @Test
    fun `comparison tables render`() {
        for (language in SiteLanguage.entries) {
            val article = content.site(language).article("potato-sweet-potato-or-jerusalem-artichoke")!!
            assertTrue(article.html.contains("<table>"), language.code)
        }
    }

    @Test
    fun `magazine covers have descriptions`() {
        for (language in SiteLanguage.entries) {
            val missing = content.site(language).categories.flatMap { it.articles }
                .filter { it.entry.image.isNotBlank() && it.entry.imageAlt.isBlank() }
                .map { it.entry.slug }
            assertTrue(missing.isEmpty(), "${language.code} covers missing image-alt: $missing")
        }
    }
}
