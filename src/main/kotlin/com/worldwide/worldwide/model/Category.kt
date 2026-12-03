package com.worldwide.worldwide.model

data class Category(
    val slug: String,
    val name: String,
    val shortName: String,
    val description: String,
    val subcategories: List<Subcategory>,
    val articles: List<Article>
)
