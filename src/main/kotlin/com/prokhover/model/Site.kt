package com.prokhover.model

import com.prokhover.config.ContentProperties

class Site(
    val labels: ContentProperties.Labels,
    val pages: ContentProperties.InfoPages,
    val categories: List<Category>,
    articles: List<Article>,
    editorPicks: List<String>
) {
    private val categoriesBySlug = categories.associateBy { it.slug }
    private val articlesBySlug = articles.associateBy { it.entry.slug }
    private val selectedArticles = editorPicks.map(articlesBySlug::getValue).distinct()
    private val newestFirst = articles.sortedWith(
        compareByDescending<Article> { it.entry.publishedOn }.thenByDescending { it.entry.position }
    )
    val featured = newestFirst.firstOrNull()
    val latest = newestFirst.drop(1).take(8)
    val editorPicks = selectedArticles.filterNot { it == featured || it in latest }

    fun category(slug: String): Category? = categoriesBySlug[slug]
    fun article(slug: String): Article? = articlesBySlug[slug]
}
