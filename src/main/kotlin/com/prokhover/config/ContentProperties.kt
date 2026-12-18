package com.prokhover.config

import org.springframework.boot.context.properties.ConfigurationProperties
import java.time.LocalDate

@ConfigurationProperties("prokhover.content")
data class ContentProperties(
    val languages: Map<String, Catalog> = emptyMap(),
    val editorPicks: List<String> = emptyList(),
    val lifeWheelAreas: List<LifeWheelArea> = emptyList()
) {
    data class LifeWheelArea(val name: Map<String, String>, val advice: Map<String, String>)

    data class Catalog(
        val labels: Labels,
        val pages: InfoPages,
        val categories: Map<String, Category>
    )

    data class InfoPages(val about: InfoPage, val contact: InfoPage)

    data class InfoPage(
        val title: String,
        val intro: String,
        val sections: List<InfoSection>,
        val actionLabel: String
    )

    data class InfoSection(val title: String, val text: String)

    data class Labels(
        val homeTitle: String,
        val homeIntro: String,
        val homeSeoTitle: String,
        val homeSeoDescription: String,
        val homeTopics: String,
        val featuredStory: String,
        val moreEditorPicks: String,
        val mainNavigation: String,
        val learningMode: String,
        val exploreContents: String,
        val exploreChapters: String,
        val exploreRead: String,
        val exploreSoon: String,
        val exploreComingSoon: String,
        val explorePage: String,
        val explorePageOf: String,
        val explorePrevious: String,
        val exploreNext: String,
        val latestArticles: String,
        val allCategories: String,
        val allArticles: String,
        val emptyCategory: String,
        val pagination: String,
        val previous: String,
        val next: String
    )

    data class Category(
        val name: String,
        val description: String,
        val position: Int,
        val shortName: String? = null,
        val subcategories: List<Subcategory> = emptyList()
    )

    data class Subcategory(val slug: String, val name: String)

    data class Article(
        val slug: String,
        val title: String,
        val excerpt: String,
        val readTime: String,
        val position: Int,
        val accent: String = "mint",
        val subcategory: String = "",
        val image: String = "",
        val body: String,
        val lifeWheel: Boolean = false,
        val publishedOn: LocalDate? = null,
        val modifiedOn: LocalDate? = null,
        val imageAlt: String = "",
        val script: String? = null,
        val sharedStyle: String? = null
    )
}
