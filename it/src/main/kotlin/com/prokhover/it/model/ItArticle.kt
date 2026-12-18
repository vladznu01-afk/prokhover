package com.prokhover.it.model

import java.time.LocalDate

data class ItArticle(
    val key: String,
    val title: String,
    val description: String,
    val html: String,
    val publishedOn: LocalDate? = null,
    val modifiedOn: LocalDate? = null
)
