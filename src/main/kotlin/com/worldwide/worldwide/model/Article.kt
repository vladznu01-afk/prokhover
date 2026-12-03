package com.worldwide.worldwide.model

import com.worldwide.worldwide.config.ContentProperties

data class Article(
    val entry: ContentProperties.Article,
    val category: String,
    val categoryName: String,
    val html: String
)
