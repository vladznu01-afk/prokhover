package com.prokhover.model

import com.prokhover.config.ContentProperties

class Site(
    val labels: ContentProperties.Labels,
    val pages: ContentProperties.InfoPages,
    val categories: List<Category>,
    articles: List<Article>,
    editorPicks: List<String>,
    courseLinks: List<NavigationLink>
) {
    data class NavigationLink(val name: String, val path: String)
    data class NavigationCategory(
        val slug: String,
        val name: String,
        val shortName: String,
        val links: List<NavigationLink>
    )

    val navigation = categories.map { category ->
        NavigationCategory(category.slug, category.name, category.shortName, category.subcategories.map {
            NavigationLink(it.name, "${SiteRoutes.category(category.slug)}/${it.slug}")
        })
    } + NavigationCategory("it-tech", "IT Courses", "IT Courses", courseLinks)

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

    fun relatedArticles(article: Article): List<Article> {
        val siblings = categoriesBySlug.getValue(article.category).articles
            .filter { it.entry.subcategory == article.entry.subcategory }
        val current = siblings.indexOf(article)
        return (1..minOf(3, siblings.lastIndex)).map { siblings[(current + it) % siblings.size] }
    }
}
