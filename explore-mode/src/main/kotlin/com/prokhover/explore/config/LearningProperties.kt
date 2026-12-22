package com.prokhover.explore.config

import org.springframework.boot.context.properties.ConfigurationProperties

@ConfigurationProperties("prokhover.explore")
data class LearningProperties(
    val catalog: List<Chapter>,
    val lessons: Map<String, Lesson>,
    val terms: Map<String, Map<String, String>> = emptyMap()
) {
    data class Chapter(val slug: String, val title: Map<String, String>, val topics: List<Topic>)
    data class Topic(
        val slug: String,
        val title: Map<String, String>,
        val lesson: String? = null,
        val locked: Boolean = false,
        val followUpLessons: List<String> = emptyList(),
        val urlSlug: String = slug
    ) {
        val availableLesson: String? get() = lesson?.takeUnless { locked }
        val path: String get() = "/learning-mode/$urlSlug"
    }

    data class Lesson(
        val markdown: Map<String, String>,
        val illustration: Illustration,
        val points: Map<String, Point> = emptyMap(),
        val layout: Layout = Layout.ANNOTATED
    )

    enum class Layout(val cssClass: String, val pins: Boolean) {
        ANNOTATED("lesson-spread--annotated", true),
        FEATURE("lesson-spread--feature", false),
        DIAGRAM("lesson-spread--diagram", true),
        SEQUENCE("lesson-spread--sequence", false)
    }

    data class Illustration(
        val src: String,
        val width: Int,
        val height: Int,
        val alt: Map<String, String> = emptyMap(),
        val panels: Map<String, Panel> = emptyMap(),
        val animated: Boolean = false
    ) {
        init {
            require(width > 0 && height > 0) { "Illustration dimensions must be positive" }
        }
    }

    // Horizontal bounds in source pixels for illustrations shared by several notes.
    data class Panel(val left: Int, val width: Int, val alt: String)

    data class Point(val x: Int, val y: Int) {
        init {
            require(x in 0..100 && y in 0..100) { "Illustration point coordinates must be percentages" }
        }
    }
}
