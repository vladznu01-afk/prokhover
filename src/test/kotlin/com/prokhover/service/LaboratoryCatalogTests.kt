package com.prokhover.service

import com.prokhover.laboratory.Experiment
import com.prokhover.laboratory.LaboratoryCatalog
import com.prokhover.laboratory.LaboratoryCatalog.Challenge
import com.prokhover.laboratory.LaboratoryCatalog.TopicExperiment
import com.prokhover.laboratory.LaboratoryCatalog.UiAssets
import kotlin.test.assertFailsWith
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test

class LaboratoryCatalogTests {
    private fun <T> translated(value: T) = mapOf("ru" to value, "en" to value)
    private fun labels(vararg keys: String) = keys.associateWith { it }
    private val guidance = translated(labels("guided", "free", "task", "goal", "previous", "prediction",
        "checkPrediction", "running", "solved", "aboveGoal", "belowGoal"))
    private val copy = Experiment("title", "intro", "description", "fallback", labels("run", "reset", "force", "speed"))
    private val goal = Challenge("accelerate", "force", "speed", 10.0,
        translated(labels("title", "question", "explanation", "hint")))
    private val topic = TopicExperiment("mechanics", translated(copy), listOf(goal))

    private fun catalog(entry: TopicExperiment = topic, topics: Set<String> = setOf("motion")) =
        LaboratoryCatalog(UiAssets("main.js", "main.css", topics), translated("Lab"), guidance, mapOf("motion" to entry))

    @Test
    fun `reject unmatched UI and YAML in both directions`() {
        catalog()
        val failure = assertFailsWith<IllegalArgumentException> { catalog(topics = setOf("unknown")) }
        assertTrue("motion" in failure.message!! && "unknown" in failure.message!!)
    }

    @Test
    fun `reject missing locales and inconsistent scene labels`() {
        assertFailsWith<IllegalArgumentException> { catalog(topic.copy(translations = topic.translations - "ru")) }
        val incomplete = copy.copy(labels = copy.labels - "speed")
        assertFailsWith<IllegalArgumentException> {
            catalog(topic.copy(translations = topic.translations + ("en" to incomplete)))
        }
    }

    @Test
    fun `validate every challenge including the second one`() {
        val second = goal.copy(id = "next")
        for (invalid in listOf(goal, second.copy(metric = "unknown"), second.copy(tolerance = -1.0),
            second.copy(translations = goal.translations - "en"))) {
            assertFailsWith<IllegalArgumentException> { catalog(topic.copy(challenges = listOf(goal, invalid))) }
        }
    }
}
