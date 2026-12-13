package com.prokhover.laboratory

import org.springframework.boot.context.properties.ConfigurationProperties

@ConfigurationProperties("prokhover.laboratory")
class LaboratoryCatalog(
    val ui: UiAssets,
    private val labels: Map<String, String>,
    private val guidance: Map<String, Map<String, String>>,
    val experiments: Map<String, TopicExperiment>
) {
    val chapters = experiments.values.map { it.chapter }.toSet()

    init {
        require(ui.topics == experiments.keys) {
            "Missing laboratory UI: ${experiments.keys - ui.topics}. Missing YAML: ${ui.topics - experiments.keys}"
        }
        require(labels.keys == locales && labels.values.none(String::isBlank)) { "Missing laboratory label" }
        validateCopy("guidance", guidance, setOf(
            "restart", "measurements", "running", "solved", "aboveGoal", "belowGoal",
            "pauseDemo", "resumeDemo", "slowDemo", "replayDemo"
        ))
        experiments.forEach { (slug, topic) ->
            val captions = topic.translations.mapValues { it.value.labels }
            validateCopy(slug, captions, emptySet())
            for ((language, copy) in topic.translations) {
                require(listOf(copy.animationTitle, copy.animationIntro, copy.fallback).none(String::isBlank)) {
                    "Empty laboratory copy: $slug/$language"
                }
            }
            require(topic.challenges.isNotEmpty() && topic.challenges.distinctBy { it.id }.size == topic.challenges.size) {
                "Missing or duplicate challenges: $slug"
            }
            for (goal in topic.challenges) {
                val key = "$slug/${goal.id}"
                require(goal.id.matches(Regex("[a-z][a-z0-9-]*")) && goal.target.isFinite() &&
                    goal.tolerance.isFinite() && goal.tolerance >= 0 &&
                    (goal.firstAboveStep == null || (goal.firstAboveStep.isFinite() && goal.firstAboveStep > 0 &&
                        !goal.maximum && goal.tolerance == 0.0))) { "Invalid challenge: $key" }
                require(captions.values.all { goal.control in it && goal.metric in it }) {
                    "Missing control or metric translation: $key (${goal.control}, ${goal.metric})"
                }
                val required = setOf("title", "question", "explanation", "hint")
                validateCopy(key, goal.translations, if (goal.firstAboveStep == null) required else required + "atLimit")
            }
        }
    }

    fun label(language: String): String = labels.getValue(language)

    fun experiment(topic: String, language: String): Experiment? = experiments[topic]?.let {
        val copy = it.translations.getValue(language)
        copy.copy(labels = guidance.getValue(language) + copy.labels)
    }

    data class UiAssets(val script: String, val stylesheet: String, val topics: Set<String>)
    data class TopicExperiment(
        val chapter: String,
        val translations: Map<String, Experiment>,
        val challenges: List<Challenge>,
        val demoAfter: String? = null,
        val demoBeforeSections: Boolean = false
    )

    data class Challenge(
        val id: String,
        val control: String,
        val metric: String,
        val target: Double,
        val translations: Map<String, Map<String, String>>,
        val tolerance: Double = 0.0,
        val maximum: Boolean = false,
        val firstAboveStep: Double? = null
    )

    private companion object {
        val locales = setOf("ru", "en")

        fun validateCopy(id: String, copy: Map<String, Map<String, String>>, required: Set<String>) {
            require(copy.keys == locales) { "Expected RU and EN for $id" }
            val keys = copy.values.flatMap { it.keys }.toSet() + required
            for ((language, text) in copy) {
                val missing = keys.filter { text[it].isNullOrBlank() }
                require(missing.isEmpty()) { "Missing labels for $id/$language: $missing" }
            }
        }
    }
}

data class Experiment(
    val animationTitle: String,
    val animationIntro: String,
    val fallback: String,
    val labels: Map<String, String>
)
