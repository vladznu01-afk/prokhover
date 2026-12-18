package com.prokhover.service

import com.prokhover.explore.service.LearningLessonService
import com.prokhover.model.SiteLanguage
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertNull
import kotlin.test.assertTrue
import org.junit.jupiter.api.Test
import org.springframework.beans.factory.annotation.Autowired
import org.springframework.boot.test.context.SpringBootTest

@SpringBootTest
class LearningLessonServiceTests @Autowired constructor(private val learning: LearningLessonService) {
    @Test
    fun `only unlocked topics with a lesson are available`() {
        val topics = learning.chapter("first-things")!!.topics
        val rope = topics.single { it.slug == "rope" }
        val mechanics = learning.chapter("mechanics")!!.topics
        val lenses = learning.chapter("optics")!!.topics.single { it.slug == "lenses-and-refraction" }
        val lever = mechanics.single { it.slug == "lever" }

        for (topic in topics + mechanics) {
            assertEquals(if (topic.locked) null else topic.lesson, topic.availableLesson)
        }
        assertTrue(lenses.locked)
        assertNull(lenses.availableLesson)
        assertNull(lenses.copy(locked = false).availableLesson)
        assertEquals("rope", rope.availableLesson)
        assertEquals("lever", lever.availableLesson)
        assertNull(lever.copy(locked = true).availableLesson)
    }

    @Test
    fun `localized Markdown produces point labels and separate reading sections`() {
        val english = learning.lesson("lever", SiteLanguage.EN.code)

        assertEquals("How a lever works", english.title)
        assertEquals(listOf("load", "pivot", "effort"), english.notes.map { it.id })

        assertTrue(english.introHtml.startsWith("<p>"))
        assertTrue(english.sections.first().html.startsWith("<p>"))
        val example = english.sections.first().html
        assertTrue(example.contains("<blockquote>"))
        assertTrue(example.contains("<table>"))
        assertTrue(example.contains("1,25") || example.contains("1.25"))
        assertTrue(english.notes.all { it.section.html.startsWith("<p>") })
        assertTrue(english.notes.all { note -> note.point?.let { it.x in 0..100 && it.y in 0..100 } == true })
        assertFalse(english.notes.any { "{#" in it.section.title })
    }
}
