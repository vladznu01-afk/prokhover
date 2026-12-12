package com.prokhover.it.config

import org.springframework.boot.context.properties.ConfigurationProperties
import java.time.LocalDate

@ConfigurationProperties("prokhover.it")
data class ItProperties(
    val labels: Map<String, Labels>,
    val courses: List<Course>,
    val defaultArticlePublishedOn: LocalDate? = null,
    val articlePublishedOn: Map<String, LocalDate> = emptyMap()
) {
    data class Labels(
        val courses: String,
        val theory: String,
        val glossary: String
    )

    data class LocalizedText(val ru: String, val en: String) {
        fun text(language: String): String = if (language == "ru") ru else en
    }

    data class Course(
        val slug: String,
        val title: LocalizedText,
        val description: LocalizedText,
        val level: LocalizedText,
        val focus: LocalizedText,
        val image: String,
        val articles: List<String>,
        val sectionTitle: LocalizedText? = null
    )
}
