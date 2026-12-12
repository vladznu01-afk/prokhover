package com.prokhover.model

import com.prokhover.config.ContentProperties

data class Article(
    val entry: ContentProperties.Article,
    val category: String,
    val categoryName: String,
    val html: String,
    val cover: Cover? = null,
    val stylesheet: String? = null
) {
    val coverAlt: String get() = entry.imageAlt.ifBlank { entry.title }

    data class Cover(val width: Int, val height: Int, val srcset: String)
}
