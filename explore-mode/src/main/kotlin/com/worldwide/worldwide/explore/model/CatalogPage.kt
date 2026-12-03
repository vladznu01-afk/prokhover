package com.worldwide.worldwide.explore.model

import com.worldwide.worldwide.explore.config.LearningProperties

data class CatalogPage(
    val number: Int,
    val total: Int,
    val chapters: List<LearningProperties.Chapter>,
    val previous: Int?,
    val next: Int?
)
