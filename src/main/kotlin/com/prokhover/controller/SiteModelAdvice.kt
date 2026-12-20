package com.prokhover.controller

import com.prokhover.model.SiteLanguage
import java.security.Principal
import com.prokhover.service.ContentService
import org.springframework.web.bind.annotation.ControllerAdvice
import org.springframework.web.bind.annotation.ModelAttribute

@ControllerAdvice(assignableTypes = [ContentController::class, ItController::class, LaboratoryController::class])
class SiteModelAdvice(private val content: ContentService) {
    @ModelAttribute("signedIn")
    fun signedIn(principal: Principal?) = principal != null

    @ModelAttribute("language")
    fun language() = SiteLanguage.EN

    @ModelAttribute("site")
    fun site(@ModelAttribute("language") language: SiteLanguage) = content.site(language)
}
