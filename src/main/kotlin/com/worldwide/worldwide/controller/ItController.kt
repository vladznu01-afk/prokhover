package com.worldwide.worldwide.controller

import com.worldwide.worldwide.it.service.ItCatalogService
import com.worldwide.worldwide.model.SiteLanguage
import org.springframework.http.HttpStatus
import org.springframework.stereotype.Controller
import org.springframework.ui.Model
import org.springframework.web.bind.annotation.GetMapping
import org.springframework.web.bind.annotation.ModelAttribute
import org.springframework.web.bind.annotation.PathVariable
import org.springframework.web.bind.annotation.RequestMapping
import org.springframework.web.server.ResponseStatusException

@Controller
@RequestMapping("/category/it-tech", "/en/category/it-tech")
class ItController(private val catalog: ItCatalogService) {
    @ModelAttribute("itLabels")
    fun labels(@ModelAttribute("language") language: SiteLanguage) = catalog.labels(language.code)

    @GetMapping
    fun home(model: Model): String {
        model.addAttribute("localizedPath", "/category/it-tech")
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
        model.addAttribute("localizedPath", "/category/it-tech/courses/$slug")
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
        model.addAttribute("localizedPath", "/category/it-tech/articles/$key")
        model.addAttribute("course", checkNotNull(catalog.courseForArticle(key)))
        model.addAttribute("itArticle", article)
        model.addAttribute("glossary", catalog.glossary(language.code, key))
        return "it/article"
    }
}
