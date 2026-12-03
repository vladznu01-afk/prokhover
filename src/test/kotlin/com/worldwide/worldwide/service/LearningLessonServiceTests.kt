package com.worldwide.worldwide.service

import com.worldwide.worldwide.explore.service.LearningLessonService
import com.worldwide.worldwide.model.SiteLanguage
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
        val rope = learning.chapter("first-things")!!.topics.single { it.slug == "rope" }
        val lever = learning.chapter("mechanics")!!.topics.single { it.slug == "lever" }

        assertTrue(rope.locked)
        assertNull(rope.availableLesson)
        assertNull(rope.copy(locked = false).availableLesson)
        assertEquals("lever", lever.availableLesson)
        assertNull(lever.copy(locked = true).availableLesson)
    }

    @Test
    fun `localized Markdown produces point labels and separate reading sections`() {
        val russian = learning.lesson("lever", SiteLanguage.RU.code)
        val english = learning.lesson("lever", SiteLanguage.EN.code)

        assertEquals("Как работает рычаг", russian.title)
        assertEquals("How a lever works", english.title)
        assertEquals(listOf("load", "pivot", "effort"), russian.notes.map { it.id })
        assertEquals(russian.notes.map { it.point }, english.notes.map { it.point })
        assertEquals(russian.illustration, english.illustration)

        for (lesson in listOf(russian, english)) {
            assertTrue(lesson.introHtml.startsWith("<p>"))
            assertTrue(lesson.sections.single().html.startsWith("<p>"))
            assertTrue(lesson.notes.all { it.section.html.startsWith("<p>") })
            assertTrue(lesson.notes.all { note -> note.point?.let { it.x in 0..100 && it.y in 0..100 } == true })
            assertFalse(lesson.notes.any { "{#" in it.section.title })
        }
    }
}
