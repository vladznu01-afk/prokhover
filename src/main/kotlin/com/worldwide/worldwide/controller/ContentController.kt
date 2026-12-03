package com.worldwide.worldwide.controller

import com.worldwide.worldwide.model.SiteLanguage
import com.worldwide.worldwide.service.ContentService
import com.worldwide.worldwide.explore.service.LearningLessonService
import org.springframework.http.HttpStatus
import org.springframework.stereotype.Controller
import org.springframework.ui.Model
import org.springframework.web.bind.annotation.GetMapping
import org.springframework.web.bind.annotation.ModelAttribute
import org.springframework.web.bind.annotation.PathVariable
import org.springframework.web.bind.annotation.RequestMapping
import org.springframework.web.bind.annotation.RequestParam
import org.springframework.web.server.ResponseStatusException
import org.springframework.web.servlet.view.RedirectView

@Controller
@RequestMapping("", "/en")
class ContentController(
    private val content: ContentService,
    private val learning: LearningLessonService
) {
    private val articlesPerPage = 12
    private val formerCategories = mapOf(
        "animals" to ("geography-nature" to null),
        "technology" to ("science" to null),
        "architecture" to ("culture" to "architecture"),
        "sport-health" to ("medicine" to "sport"),
        "food" to ("home-garden" to "food"),
        "productivity" to ("home-garden" to "everyday-habits")
    )

    @GetMapping("", "/")
    fun home(model: Model): String {
        model.addAttribute("localizedPath", "/")
        return "index"
    }

    @GetMapping("/learning-mode")
    fun learningMode(
        @RequestParam(defaultValue = "1") page: Int,
        @RequestParam(required = false) topic: String?,
        model: Model
    ): String {
        val topicChapter = topic?.substringBefore('/')?.let(learning::chapter)
        val topicPage = topicChapter?.takeIf { chapter ->
            chapter.topics.any { "${chapter.slug}/${it.slug}" == topic }
        }?.let { learning.chapterPages.getValue(it.slug) }
        val catalogPage = learning.catalogPage(topicPage ?: page)
        model.addAttribute("localizedPath", topicPage?.let { "/learning-mode?topic=$topic" } ?: catalogPath(catalogPage.number))
        model.addAttribute("catalogPage", catalogPage)
        model.addAttribute("chapters", learning.chapters)
        model.addAttribute("chapterPaths", learning.chapterPages.mapValues { (slug, number) ->
            "${catalogPath(number)}#chapter-$slug"
        })
        model.addAttribute("previousCatalogPath", catalogPage.previous?.let(::catalogPath))
        model.addAttribute("nextCatalogPath", catalogPage.next?.let(::catalogPath))
        return "explore/catalog"
    }

    @GetMapping("/learning-mode/{topicSlug}")
    fun learningTopic(
        @ModelAttribute("language") language: SiteLanguage,
        @PathVariable topicSlug: String,
        model: Model
    ): String {
        val (chapter, topic) = learning.topic(topicSlug)
            ?: throw ResponseStatusException(HttpStatus.NOT_FOUND)
        model.addAttribute("localizedPath", topic.path)
        model.addAttribute("chapter", chapter)
        model.addAttribute("topicCatalogPath", "${catalogPath(learning.chapterPages.getValue(chapter.slug))}#chapter-${chapter.slug}")
        model.addAttribute("topic", topic)
        val firstLesson = topic.availableLesson ?: return "explore/topic"
        val spreads = (listOf(firstLesson) + topic.followUpLessons).associateWith { learning.lesson(it, language.code) }
        model.addAttribute("lessonTitle", spreads.getValue(firstLesson).title)
        model.addAttribute("lessonSpreads", spreads)
        return "explore/lesson"
    }

    @GetMapping("/learning-mode/{chapterSlug}/{topicSlug}", "/learning-mode/{chapterSlug}/{topicSlug}/{pageSlug}")
    fun legacyLearningTopic(
        @ModelAttribute("language") language: SiteLanguage,
        @PathVariable chapterSlug: String,
        @PathVariable topicSlug: String,
        @PathVariable(required = false) pageSlug: String?
    ): RedirectView {
        val topic = learning.chapter(chapterSlug)?.topics?.firstOrNull { it.slug == topicSlug }
            ?: throw ResponseStatusException(HttpStatus.NOT_FOUND)
        if (pageSlug != null && (topic.availableLesson == null || pageSlug !in topic.followUpLessons)) {
            throw ResponseStatusException(HttpStatus.NOT_FOUND)
        }

        val anchor = pageSlug?.let { "#lesson-$it" }.orEmpty()
        return RedirectView(language.url(topic.path) + anchor, true).apply {
            setStatusCode(HttpStatus.MOVED_PERMANENTLY)
            setExposeModelAttributes(false)
            setPropagateQueryParams(true)
        }
    }

    private fun catalogPath(page: Int): String = if (page == 1) "/learning-mode" else "/learning-mode?page=$page"

    @GetMapping("/categories")
    fun categories(model: Model): String {
        model.addAttribute("localizedPath", "/categories")
        return "categories"
    }

    @GetMapping("/category/{slug}", "/category/{slug}/{subcategory}")
    fun category(
        @ModelAttribute("language") language: SiteLanguage,
        @PathVariable slug: String,
        @PathVariable(required = false) subcategory: String?,
        @RequestParam(defaultValue = "1") page: Int,
        model: Model
    ): String {
        val former = formerCategories[slug]
        val category = content.site(language).category(former?.first ?: slug)
            ?: return "redirect:${language.url("/")}"
        val categoryPath = "/category/${category.slug}"
        val topic = subcategory ?: former?.second
        val selected = category.subcategories.find { it.slug == topic }
        val path = if (selected == null) categoryPath else "$categoryPath/${selected.slug}"
        if (former != null || (topic != null && selected == null)) {
            return "redirect:${language.url(path)}"
        }
        val articles = selected?.articles ?: category.articles
        val pageCount = maxOf(1, (articles.size + articlesPerPage - 1) / articlesPerPage)
        val currentPage = page.coerceIn(1, pageCount)
        val offset = (currentPage - 1) * articlesPerPage

        model.addAttribute("pageTitle", selected?.name ?: category.name)
        model.addAttribute("activeCategory", category.slug)
        model.addAttribute("category", category)
        model.addAttribute("subcategory", selected)
        model.addAttribute("articles", articles.subList(offset, minOf(offset + articlesPerPage, articles.size)))
        model.addAttribute("articleOffset", offset)
        model.addAttribute("currentPage", currentPage)
        model.addAttribute("totalPages", pageCount)
        model.addAttribute("categoryPath", path)
        model.addAttribute("localizedPath", if (currentPage > 1) "$path?page=$currentPage" else path)
        return "category"
    }

    @GetMapping("/article/{slug}")
    fun article(
        @ModelAttribute("language") language: SiteLanguage,
        @PathVariable slug: String,
        model: Model
    ): String {
        val article = content.site(language).article(slug) ?: return "redirect:${language.url("/")}"
        model.addAttribute("article", article)
        model.addAttribute("activeCategory", article.category)
        model.addAttribute("localizedPath", "/article/$slug")
        if (article.entry.lifeWheel) model.addAttribute("lifeWheelAreas", content.lifeWheelAreas)
        return "article"
    }
}
