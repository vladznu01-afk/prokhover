package com.worldwide.worldwide.controller

import com.worldwide.worldwide.model.SiteLanguage
import com.worldwide.worldwide.service.ContentService
import jakarta.servlet.http.HttpServletRequest
import org.springframework.web.bind.annotation.ControllerAdvice
import org.springframework.web.bind.annotation.ModelAttribute

@ControllerAdvice(assignableTypes = [ContentController::class, ItController::class])
class SiteModelAdvice(private val content: ContentService) {
    @ModelAttribute("language")
    fun language(request: HttpServletRequest): SiteLanguage {
        val path = request.requestURI.removePrefix(request.contextPath)
        return if (path == "/en" || path.startsWith("/en/")) SiteLanguage.EN else SiteLanguage.RU
    }

    @ModelAttribute("site")
    fun site(@ModelAttribute("language") language: SiteLanguage) = content.site(language)
}
