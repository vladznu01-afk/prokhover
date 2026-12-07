package com.prokhover.laboratory

import org.springframework.boot.context.properties.ConfigurationProperties

@ConfigurationProperties("prokhover.laboratory")
class LaboratoryCatalog(
    val ui: UiAssets,
    private val labels: Map<String, String>,
    private val experiments: Map<String, TopicExperiment>
) {
    val chapters: Set<String> = experiments.values.map { it.chapter }.toSet()

    fun label(language: String): String = labels[language] ?: labels.getValue("en")

    fun experiment(topic: String, language: String): Experiment? =
        experiments[topic]?.let { it.translations[language] ?: it.translations.getValue("en") }

    data class UiAssets(val script: String, val stylesheet: String)
    data class TopicExperiment(val chapter: String, val translations: Map<String, Experiment>)
}

data class Experiment(
    val animationTitle: String,
    val animationIntro: String,
    val description: String,
    val fallback: String,
    val labels: Map<String, String>
)
