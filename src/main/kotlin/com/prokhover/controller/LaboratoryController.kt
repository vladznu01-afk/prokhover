package com.prokhover.controller

import com.prokhover.model.SiteLanguage
import org.springframework.http.HttpStatus
import org.springframework.stereotype.Controller
import org.springframework.web.bind.annotation.GetMapping
import org.springframework.web.bind.annotation.ModelAttribute
import org.springframework.web.servlet.view.RedirectView

@Controller
class LaboratoryController {
    @GetMapping(
        "/laboratory", "/laboratory/",
        "/en/laboratory", "/en/laboratory/",
        "/ru/laboratory", "/ru/laboratory/"
    )
    fun legacyLaboratory(@ModelAttribute("language") language: SiteLanguage): RedirectView =
        RedirectView(language.url("/learning-mode/lever#laboratory"), true).apply {
            setStatusCode(HttpStatus.MOVED_PERMANENTLY)
            setExposeModelAttributes(false)
        }
}
