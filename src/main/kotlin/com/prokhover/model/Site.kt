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
    val featured = selectedArticles.firstOrNull() ?: articles.lastOrNull()
    val latest = articles.asReversed().asSequence().filterNot { it == featured }.take(8).toList()
    val editorPicks = selectedArticles.drop(1).filterNot { it in latest }

    fun category(slug: String): Category? = categoriesBySlug[slug]
    fun article(slug: String): Article? = articlesBySlug[slug]
}
