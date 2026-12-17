package com.prokhover.controller

import com.prokhover.it.service.ItCatalogService
import com.prokhover.model.SiteLanguage
import com.prokhover.model.SiteRoutes
import com.prokhover.service.SeoService
import com.prokhover.service.SeoService.Breadcrumb
import org.springframework.http.HttpStatus
import org.springframework.stereotype.Controller
import org.springframework.ui.Model
import org.springframework.web.bind.annotation.GetMapping
import org.springframework.web.bind.annotation.ModelAttribute
import org.springframework.web.bind.annotation.PathVariable
import org.springframework.web.bind.annotation.RequestMapping
import org.springframework.web.server.ResponseStatusException

@Controller
@RequestMapping(SiteRoutes.it, "/en" + SiteRoutes.it)
class ItController(private val catalog: ItCatalogService, private val seo: SeoService) {
    @ModelAttribute("itLabels")
    fun labels(@ModelAttribute("language") language: SiteLanguage) = catalog.labels(language.code)

    @GetMapping
    fun home(@ModelAttribute("language") language: SiteLanguage, model: Model): String {
        val description = if (language == SiteLanguage.RU)
            "Теория разработки ПО с примерами и схемами. Java, Spring Boot, веб-API, базы данных и инструменты разработки."
        else
            "Learn software development with illustrated explanations of Java, Spring Boot, web APIs, databases, and tooling."
        model.addAttribute("localizedPath", SiteRoutes.it)
        model.addAttribute("seo", seo.page(language, SiteRoutes.it, "IT Tech", description))
        model.addAttribute("courses", catalog.courses)
        return "it/index"
    }

    @GetMapping("/courses/{slug}")
    fun course(
        @ModelAttribute("language") language: SiteLanguage,
        @PathVariable slug: String,
        model: Model
    ): String {
        val course = catalog.course(slug) ?: throw ResponseStatusException(HttpStatus.NOT_FOUND)
        val path = SiteRoutes.course(slug)
        val title = course.title.text(language.code)
        model.addAttribute("localizedPath", path)
        model.addAttribute("seo", seo.page(
            language, path, title, course.description.text(language.code), course.image,
            breadcrumbs = listOf(Breadcrumb("IT Tech", SiteRoutes.it), Breadcrumb(title, path))
        ))
        model.addAttribute("course", course)
        model.addAttribute("articles", catalog.courseArticles(language.code, course))
        return "it/course"
    }

    @GetMapping("/articles/{folder}/{slug}")
    fun article(
        @ModelAttribute("language") language: SiteLanguage,
        @PathVariable folder: String,
        @PathVariable slug: String,
        model: Model
    ): String {
        val key = "$folder/$slug"
        val article = catalog.article(language.code, key) ?: throw ResponseStatusException(HttpStatus.NOT_FOUND)
        val course = checkNotNull(catalog.courseForArticle(key))
        val path = SiteRoutes.itArticle(key)
        model.addAttribute("localizedPath", path)
        model.addAttribute("course", course)
        model.addAttribute("itArticle", article)
        val lessons = catalog.courseArticles(language.code, course)
        val position = lessons.indexOf(article)
        model.addAttribute("previousArticle", lessons.getOrNull(position - 1))
        model.addAttribute("nextArticle", lessons.getOrNull(position + 1))
        model.addAttribute("glossary", catalog.glossary(language.code, key))
        model.addAttribute("seo", seo.page(
            language, path, article.title, article.description, article = true,
            publishedOn = article.publishedOn,
            breadcrumbs = listOf(
                Breadcrumb("IT Tech", SiteRoutes.it),
                Breadcrumb(course.title.text(language.code), SiteRoutes.course(course.slug)),
                Breadcrumb(article.title, path)
            )
        ))
        return "it/article"
    }
}
