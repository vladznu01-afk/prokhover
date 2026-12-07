package com.prokhover.laboratory

import org.springframework.boot.context.properties.ConfigurationProperties

@ConfigurationProperties("prokhover.laboratory")
class LaboratoryCatalog(
    val ui: UiAssets,
    private val pages: Map<String, LaboratoryPage>
) {
    companion object {
        const val PATH = "/laboratory"
    }

    fun page(language: String): LaboratoryPage = pages[language] ?: pages.getValue("en")

    data class UiAssets(val script: String, val stylesheet: String)
}

data class LaboratoryPage(
    val title: String,
    val intro: String,
    val learningModeLabel: String,
    val experiment: Experiment
)

data class Experiment(
    val title: String,
    val description: String,
    val status: String,
    val lessonLabel: String,
    val lessonPath: String
)
