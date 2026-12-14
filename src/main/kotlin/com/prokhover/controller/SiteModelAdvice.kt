package com.prokhover.controller

import com.prokhover.config.SiteLocaleResolver
import com.prokhover.model.SiteLanguage
import com.prokhover.service.ContentService
import jakarta.servlet.http.HttpServletRequest
import org.springframework.web.bind.annotation.ControllerAdvice
import org.springframework.web.bind.annotation.ModelAttribute

@ControllerAdvice(assignableTypes = [ContentController::class, ItController::class, LaboratoryController::class])
class SiteModelAdvice(private val content: ContentService, private val locale: SiteLocaleResolver) {
    @ModelAttribute("language")
    fun language(request: HttpServletRequest) = locale.siteLanguage(request)

    @ModelAttribute("site")
    fun site(@ModelAttribute("language") language: SiteLanguage) = content.site(language)
}
