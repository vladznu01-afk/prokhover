package com.prokhover.model

object SiteRoutes {
    const val categories = "/categories"
    const val about = "/about"
    const val contact = "/contact"
    const val learningCatalog = "/learning-mode"
    const val it = "/category/it-tech"
    const val articlesPerPage = 12

    fun category(slug: String) = "/category/$slug"
    fun article(slug: String) = "/article/$slug"
    fun course(slug: String) = "$it/courses/$slug"
    fun itArticle(key: String) = "$it/articles/$key"

    fun page(path: String, number: Int) = if (number == 1) path else "$path?page=$number"

    fun categoryPageCount(articleCount: Int) = maxOf(1, (articleCount + articlesPerPage - 1) / articlesPerPage)
}
