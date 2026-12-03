package com.prokhover.model

import com.prokhover.config.ContentProperties

data class Article(
    val entry: ContentProperties.Article,
    val category: String,
    val categoryName: String,
    val html: String
)
