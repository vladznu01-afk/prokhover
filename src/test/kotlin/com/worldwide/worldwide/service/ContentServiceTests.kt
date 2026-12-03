package com.worldwide.worldwide.service

import com.worldwide.worldwide.model.SiteLanguage
import kotlin.test.assertEquals
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test
import org.springframework.beans.factory.annotation.Autowired
import org.springframework.boot.test.context.SpringBootTest

@SpringBootTest
class ContentServiceTests @Autowired constructor(private val content: ContentService) {

    @Test
    fun `subcategories cover each article exactly once in both languages`() {
        for (language in SiteLanguage.entries) {
            val site = content.site(language)
            for (category in site.categories.filter { it.subcategories.isNotEmpty() }) {
                val expectedSlugs = category.articles.map { it.entry.slug }.sorted()
                val displayedSlugs = category.subcategories.flatMap { it.articles }.map { it.entry.slug }.sorted()
                assertEquals(expectedSlugs, displayedSlugs, "${language.code}/${category.slug}")
            }
            val body = site.category("medicine")!!.subcategories.single { it.slug == "human-body" }
            assertTrue(body.articles.any { it.entry.slug == "seaweed-baths" })
        }
    }

    @Test
    fun `comparison tables render in both languages`() {
        for (language in SiteLanguage.entries) {
            val article = content.site(language).article("potato-sweet-potato-or-jerusalem-artichoke")!!
            assertTrue(article.html.contains("<table>"), language.code)
        }
    }
}
