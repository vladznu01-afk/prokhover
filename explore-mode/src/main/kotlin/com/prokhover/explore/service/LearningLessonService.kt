package com.prokhover.explore.service

import com.prokhover.explore.config.LearningProperties
import com.prokhover.explore.model.CatalogPage
import com.prokhover.explore.model.LearningLesson
import org.commonmark.node.AbstractVisitor
import org.commonmark.node.Document
import org.commonmark.node.Heading
import org.commonmark.node.HtmlInline
import org.commonmark.node.Link
import org.commonmark.node.Text
import org.commonmark.parser.Parser
import org.commonmark.renderer.html.HtmlRenderer
import org.commonmark.renderer.html.HtmlWriter
import org.commonmark.renderer.text.TextContentRenderer
import org.springframework.core.io.ClassPathResource
import org.springframework.stereotype.Service

@Service
class LearningLessonService(
    properties: LearningProperties,
    parser: Parser,
    renderer: HtmlRenderer
) {
    private val headingWithAnchor = Regex("""(.+) \{#([a-z][a-z0-9-]*)}""")
    private val plainText = TextContentRenderer.builder().build()
    private val terms = properties.terms

    private val chaptersPerPage = 3
    val chapters = properties.catalog
    val chapterPages = chapters.mapIndexed { index, chapter -> chapter.slug to (index / chaptersPerPage + 1) }.toMap()
    private val chaptersBySlug = chapters.associateBy { it.slug }
    private val topicsByUrlSlug = chapters.flatMap { chapter -> chapter.topics.map { chapter to it } }
        .associateBy { (_, topic) -> topic.urlSlug }
    private val locales = setOf("en")
    private val lessons = properties.lessons.mapValues { (id, lesson) ->
        require(lesson.markdown.keys == locales && locales.all { !lesson.illustration.alt[it].isNullOrBlank() }) {
            "Missing English Markdown or illustration alt for $id"
        }
        lesson.markdown.mapValues { (language, path) -> loadLesson(lesson, language, path, parser, renderer) }
    }

    init {
        require(chaptersBySlug.size == chapters.size) { "Explore chapter slugs must be unique" }
        require(topicsByUrlSlug.size == chapters.sumOf { it.topics.size }) { "Explore topic URL slugs must be globally unique" }
        for (chapter in chapters) {
            require(locales.all { !chapter.title[it].isNullOrBlank() }) { "Missing chapter title: ${chapter.slug}" }
            require(chapter.topics.isNotEmpty()) { "Explore chapter ${chapter.slug} must have topics" }
            require(chapter.topics.distinctBy { it.slug }.size == chapter.topics.size) {
                "Explore topic slugs must be unique in ${chapter.slug}"
            }
            for (topic in chapter.topics) {
                require(locales.all { !topic.title[it].isNullOrBlank() }) { "Missing topic title: ${topic.slug}" }
                val lessonIds = listOfNotNull(topic.lesson) + topic.followUpLessons
                require(topic.followUpLessons.isEmpty() || topic.lesson != null) {
                    "Explore topic ${topic.slug} needs a first lesson"
                }
                require(lessonIds.distinct().size == lessonIds.size && lessonIds.all { it in lessons }) {
                    "Invalid lesson sequence for Explore topic ${topic.slug}"
                }
            }
        }
    }

    fun catalogPage(requestedPage: Int): CatalogPage {
        val total = maxOf(1, (chapters.size + chaptersPerPage - 1) / chaptersPerPage)
        val current = requestedPage.coerceIn(1, total)
        val chaptersOnPage = chapters.drop((current - 1) * chaptersPerPage).take(chaptersPerPage)
        return CatalogPage(
            current, total, chaptersOnPage,
            (current - 1).takeIf { it > 0 },
            (current + 1).takeIf { it <= total }
        )
    }

    fun chapter(slug: String): LearningProperties.Chapter? = chaptersBySlug[slug]

    fun topic(urlSlug: String): Pair<LearningProperties.Chapter, LearningProperties.Topic>? = topicsByUrlSlug[urlSlug]

    fun lesson(id: String, languageCode: String): LearningLesson = lessons.getValue(id).getValue(languageCode)

    private fun loadLesson(
        lesson: LearningProperties.Lesson,
        language: String,
        path: String,
        parser: Parser,
        renderer: HtmlRenderer
    ): LearningLesson {
        val resource = ClassPathResource(path)
        val document = parser.parse(resource.getContentAsString(Charsets.UTF_8))
        val heading = document.firstChild
        require(heading is Heading && heading.level == 1) { "${resource.path} must start with a heading" }
        val title = plainText.render(heading).trim()
        heading.unlink()

        val intro = Document()
        var section = intro
        val blocks = mutableListOf<Pair<String, Document>>()
        while (document.firstChild != null) {
            val node = document.firstChild
            if (node is Heading && node.level == 2) {
                section = Document()
                blocks.add(plainText.render(node).trim() to section)
                node.unlink()
            } else {
                section.appendChild(node)
            }
        }

        val notes = mutableListOf<LearningLesson.Note>()
        val sections = mutableListOf<LearningLesson.Section>()
        for ((label, body) in blocks) {
            renderTerms(body, language, path)
            val anchor = headingWithAnchor.matchEntire(label)
            if (anchor == null) {
                sections.add(LearningLesson.Section(label, renderer.render(body)))
            } else {
                val (noteTitle, id) = anchor.destructured
                notes.add(LearningLesson.Note(id, lesson.points[id], LearningLesson.Section(noteTitle, renderer.render(body))))
            }
        }
        val noteIds = notes.map { it.id }.toSet()
        val expectedPoints = if (lesson.layout.pins) noteIds else emptySet()
        require(noteIds.size == notes.size && lesson.points.keys == expectedPoints) {
            "Invalid note anchors or illustration points in ${resource.path}"
        }
        val illustration = lesson.illustration
        if (illustration.panels.isNotEmpty()) {
            require(lesson.layout == LearningProperties.Layout.SEQUENCE && illustration.panels.keys == noteIds &&
                illustration.panels.values.all {
                    it.left >= 0 && it.width > 0 && it.left + it.width <= illustration.width && it.alt.isNotBlank()
                }) { "Invalid illustration panels in ${resource.path}" }
        }
        val description = plainText.render(intro).trim()
        renderTerms(intro, language, path)
        return LearningLesson(title, description, renderer.render(intro), lesson.illustration, lesson.layout, notes, sections)
    }

    private fun renderTerms(document: Document, language: String, path: String) {
        document.accept(object : AbstractVisitor() {
            override fun visit(link: Link) {
                if (!link.destination.startsWith("term:")) {
                    super.visit(link)
                    return
                }

                val key = link.destination.removePrefix("term:")
                val definition = requireNotNull(terms[key]?.get(language)?.takeIf(String::isNotBlank)) {
                    "Missing definition for term '$key' in $path ($language)"
                }
                val label = (link.firstChild as? Text)?.takeIf { it.next == null }?.literal
                require(!label.isNullOrBlank()) { "Term '$key' needs a plain-text label in $path" }
                val accessibleLabel = "What does “$label” mean?"
                val html = buildString {
                    val writer = HtmlWriter(this)
                    writer.tag("span", mapOf("class" to "lesson-term"))
                    writer.text(label)
                    writer.tag("button", mapOf(
                        "type" to "button", "class" to "lesson-term-trigger", "hidden" to "",
                        "aria-label" to accessibleLabel, "aria-expanded" to "false"
                    ))
                    writer.tag("span", mapOf("aria-hidden" to "true"))
                    writer.text("i")
                    writer.tag("/span")
                    writer.tag("/button")
                    writer.tag("span", mapOf("class" to "lesson-term-definition", "hidden" to ""))
                    writer.text(definition)
                    writer.tag("/span")
                    writer.tag("/span")
                }
                link.insertBefore(HtmlInline().apply { literal = html })
                link.unlink()
            }
        })
    }
}
