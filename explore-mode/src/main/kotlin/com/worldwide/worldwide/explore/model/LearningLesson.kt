package com.worldwide.worldwide.explore.model

import com.worldwide.worldwide.explore.config.LearningProperties

data class LearningLesson(
    val title: String,
    val introHtml: String,
    val illustration: LearningProperties.Illustration,
    val layout: LearningProperties.Layout,
    val notes: List<Note>,
    val sections: List<Section>
) {
    data class Note(val id: String, val point: LearningProperties.Point?, val section: Section)
    data class Section(val title: String, val html: String)
}
