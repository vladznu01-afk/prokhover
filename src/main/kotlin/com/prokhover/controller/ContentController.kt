package com.prokhover.controller

import com.prokhover.config.ContentProperties.InfoPage
import com.prokhover.explore.service.LearningLessonService
import com.prokhover.laboratory.LaboratoryCatalog
import com.prokhover.model.SiteLanguage
import com.prokhover.model.SiteRoutes
import com.prokhover.service.ContentService
import com.prokhover.service.SeoService
import com.prokhover.service.SeoService.Breadcrumb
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
    private val learning: LearningLessonService,
    private val laboratory: LaboratoryCatalog,
    private val seo: SeoService
) {
    init {
        for ((slug, experiment) in laboratory.experiments) {
            val (chapter, topic) = requireNotNull(learning.topic(slug)) { "Unknown laboratory topic: $slug" }
            require(chapter.slug == experiment.chapter && topic.availableLesson != null) {
                "Laboratory $slug must belong to a published topic in ${experiment.chapter}"
            }
            require(experiment.demoAfter == null || experiment.demoAfter == topic.lesson ||
                experiment.demoAfter in topic.followUpLessons) { "Unknown demonstration spread for $slug" }
        }
    }

    private val formerCategories = mapOf(
        "animals" to ("geography-nature" to null),
        "technology" to ("science" to null),
        "architecture" to ("culture" to "architecture"),
        "sport-health" to ("medicine" to "sport"),
        "food" to ("home-garden" to "food"),
        "productivity" to ("home-garden" to "everyday-habits")
    )

    @GetMapping("", "/")
    fun home(@ModelAttribute("language") language: SiteLanguage, model: Model): String {
        val labels = content.site(language).labels
        model.addAttribute("localizedPath", "/")
        model.addAttribute("seo", seo.page(language, "/", labels.homeSeoTitle, labels.homeSeoDescription))
        return "index"
    }

    @GetMapping(SiteRoutes.about)
    fun about(@ModelAttribute("language") language: SiteLanguage, model: Model): String =
        informationPage(language, model, SiteRoutes.about, content.site(language).pages.about,
            language.url(SiteRoutes.learningCatalog))

    @GetMapping(SiteRoutes.contact)
    fun contact(@ModelAttribute("language") language: SiteLanguage, model: Model): String {
        val page = content.site(language).pages.contact
        return informationPage(language, model, SiteRoutes.contact, page, "mailto:${page.actionLabel}")
    }

    private fun informationPage(language: SiteLanguage, model: Model, path: String, page: InfoPage, actionHref: String): String {
        model.addAttribute("localizedPath", path)
        model.addAttribute("infoPage", page)
        model.addAttribute("infoActionHref", actionHref)
        model.addAttribute("seo", seo.page(language, path, page.title, page.intro.ifBlank { page.actionLabel }))
        return "information"
    }

    @GetMapping("/learning-mode")
    fun learningMode(
        @ModelAttribute("language") language: SiteLanguage,
        @RequestParam(required = false) page: Int?,
        @RequestParam(required = false) topic: String?,
        model: Model
    ): Any {
        if (topic != null) {
            val topicSlug = topic.substringAfter('/', "")
            val chapter = catalogChapter(topic.substringBefore('/'), topicSlug)
                ?: throw ResponseStatusException(HttpStatus.NOT_FOUND)
            val selected = chapter.topics.firstOrNull { it.slug == topicSlug }
                ?: throw ResponseStatusException(HttpStatus.NOT_FOUND)
            val path = if (selected.availableLesson != null) selected.path else {
                val catalog = catalogPath(learning.chapterPages.getValue(chapter.slug))
                "$catalog#topic-${chapter.slug}/$topicSlug"
            }
            return permanentRedirect(language.url(path))
        }
        val catalogPage = learning.catalogPage(page ?: 1)
        val labels = content.site(language).labels
        val path = catalogPath(catalogPage.number)
        if (page != null && (page == 1 || page != catalogPage.number)) {
            return permanentRedirect(language.url(path))
        }
        val sections = catalogPage.chapters.joinToString(", ") { it.title.getValue(language.code) }
        val description = if (language == SiteLanguage.RU) "Разделы оглавления: $sections."
            else "Chapters in this part of the catalog: $sections."
        model.addAttribute("seo", seo.page(
            language, path, paginatedTitle(labels.learningMode, labels.explorePage, catalogPage.number), description
        ))
        model.addAttribute("localizedPath", path)
        model.addAttribute("catalogPage", catalogPage)
        model.addAttribute("laboratoryChapters", laboratory.chapters)
        model.addAttribute("laboratoryLabel", laboratory.label(language.code))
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
        val labels = content.site(language).labels
        val firstLesson = topic.availableLesson
        if (firstLesson == null) {
            model.addAttribute("seo", seo.page(
                language, topic.path, topic.title.getValue(language.code), labels.exploreComingSoon, noIndex = true
            ))
            return "explore/topic"
        }
        val spreads = (listOf(firstLesson) + topic.followUpLessons).associateWith { learning.lesson(it, language.code) }
        val lesson = spreads.getValue(firstLesson)
        model.addAttribute("lessonSpreads", spreads)
        laboratory.experiment(topic.urlSlug, language.code)?.let { experiment ->
            val config = laboratory.experiments.getValue(topic.urlSlug)
            model.addAttribute("laboratoryChallenges", config.challenges)
            model.addAttribute("demoBeforeSections", config.demoBeforeSections)
            model.addAttribute("demoAfter", config.demoAfter ?: spreads.keys.last())
            model.addAttribute("laboratoryExperiment", experiment)
            model.addAttribute("laboratoryLabel", laboratory.label(language.code))
            model.addAttribute("laboratoryUi", laboratory.ui)
        }
        model.addAttribute("seo", seo.page(
            language, topic.path, lesson.title, lesson.description, lesson.illustration.src, article = true,
            breadcrumbs = listOf(Breadcrumb(labels.learningMode, SiteRoutes.learningCatalog), Breadcrumb(lesson.title, topic.path))
        ))
        return "explore/lesson"
    }

    @GetMapping("/learning-mode/{chapterSlug}/{topicSlug}", "/learning-mode/{chapterSlug}/{topicSlug}/{pageSlug}")
    fun legacyLearningTopic(
        @ModelAttribute("language") language: SiteLanguage,
        @PathVariable chapterSlug: String,
        @PathVariable topicSlug: String,
        @PathVariable(required = false) pageSlug: String?
    ): RedirectView {
        val topic = catalogChapter(chapterSlug, topicSlug)?.topics?.firstOrNull { it.slug == topicSlug }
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

    private fun catalogChapter(chapterSlug: String, topicSlug: String) =
        learning.chapter(if (chapterSlug == "mechanics" && topicSlug == "loom-and-sewing-machine") "industry" else chapterSlug)

    private fun permanentRedirect(path: String) = RedirectView(path, true).apply {
        setStatusCode(HttpStatus.MOVED_PERMANENTLY)
        setExposeModelAttributes(false)
    }

    private fun catalogPath(page: Int): String = SiteRoutes.page(SiteRoutes.learningCatalog, page)

    private fun paginatedTitle(title: String, pageLabel: String, page: Int): String =
        if (page == 1) title else "$title · $pageLabel $page"

    @GetMapping("/categories")
    fun categories(@ModelAttribute("language") language: SiteLanguage, model: Model): String {
        val labels = content.site(language).labels
        val description = if (language == SiteLanguage.RU)
            "Все рубрики журнала Prokhover о природе, науке, культуре, здоровье, повседневной жизни и IT."
        else
            "Browse all Prokhover topics, including nature, science, culture, health, everyday life, and IT."
        model.addAttribute("localizedPath", SiteRoutes.categories)
        model.addAttribute("seo", seo.page(language, SiteRoutes.categories, labels.mainNavigation, description))
        return "categories"
    }

    @GetMapping("/category/{slug}", "/category/{slug}/{subcategory}")
    fun category(
        @ModelAttribute("language") language: SiteLanguage,
        @PathVariable slug: String,
        @PathVariable(required = false) subcategory: String?,
        @RequestParam(required = false) page: Int?,
        model: Model
    ): Any {
        val former = formerCategories[slug]
        val site = content.site(language)
        val category = site.category(former?.first ?: slug) ?: throw ResponseStatusException(HttpStatus.NOT_FOUND)
        val categoryPath = SiteRoutes.category(category.slug)
        val topic = subcategory ?: former?.second
        val selected = category.subcategories.find { it.slug == topic }
        val path = if (selected == null) categoryPath else "$categoryPath/${selected.slug}"
        if (former == null && topic != null && selected == null) {
            throw ResponseStatusException(HttpStatus.NOT_FOUND)
        }
        val articles = selected?.articles ?: category.articles
        val pageCount = SiteRoutes.categoryPageCount(articles.size)
        val currentPage = (page ?: 1).coerceIn(1, pageCount)
        val pagePath = SiteRoutes.page(path, currentPage)
        if (former != null || (page != null && (page == 1 || page != currentPage))) {
            return permanentRedirect(language.url(pagePath))
        }
        val articlesPerPage = SiteRoutes.articlesPerPage
        val offset = (currentPage - 1) * articlesPerPage
        val pageTitle = selected?.name ?: category.name
        val visibleArticles = articles.subList(offset, minOf(offset + articlesPerPage, articles.size))
        val description = if (currentPage > 1) visibleArticles.take(3).joinToString(" · ") { it.entry.title }
            else selected?.let { "${it.name}. ${category.description}" } ?: category.description
        val breadcrumbs = buildList {
            add(Breadcrumb(site.labels.mainNavigation, SiteRoutes.categories))
            add(Breadcrumb(category.name, if (selected == null) pagePath else categoryPath))
            if (selected != null) add(Breadcrumb(selected.name, pagePath))
        }

        model.addAttribute("pageTitle", pageTitle)
        model.addAttribute("activeCategory", category.slug)
        model.addAttribute("category", category)
        model.addAttribute("subcategory", selected)
        model.addAttribute("articles", visibleArticles)
        model.addAttribute("articleOffset", offset)
        model.addAttribute("currentPage", currentPage)
        model.addAttribute("totalPages", pageCount)
        model.addAttribute("pagePaths", (1..pageCount).associateWith { SiteRoutes.page(path, it) })
        model.addAttribute("localizedPath", pagePath)
        model.addAttribute("seo", seo.page(
            language, pagePath, paginatedTitle(pageTitle, site.labels.explorePage, currentPage), description,
            breadcrumbs = breadcrumbs
        ))
        return "category"
    }

    @GetMapping("/article/{slug}")
    fun article(
        @ModelAttribute("language") language: SiteLanguage,
        @PathVariable slug: String,
        model: Model
    ): String {
        val article = content.site(language).article(slug) ?: throw ResponseStatusException(HttpStatus.NOT_FOUND)
        val path = SiteRoutes.article(slug)
        model.addAttribute("article", article)
        model.addAttribute("activeCategory", article.category)
        model.addAttribute("localizedPath", path)
        model.addAttribute("seo", seo.page(
            language, path, article.entry.title, article.entry.excerpt,
            article.entry.image.takeIf { it.isNotBlank() }?.let { "/images/$it" }, article = true,
            publishedOn = article.entry.publishedOn,
            breadcrumbs = listOf(Breadcrumb(article.categoryName, SiteRoutes.category(article.category)), Breadcrumb(article.entry.title, path))
        ))
        if (article.entry.lifeWheel) model.addAttribute("lifeWheelAreas", content.lifeWheelAreas)
        return "article"
    }
}
