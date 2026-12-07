package com.prokhover.controller

import com.prokhover.laboratory.LaboratoryCatalog
import com.prokhover.model.SiteLanguage
import com.prokhover.service.SeoService
import org.springframework.stereotype.Controller
import org.springframework.ui.Model
import org.springframework.web.bind.annotation.GetMapping
import org.springframework.web.bind.annotation.ModelAttribute

@Controller
class LaboratoryController(private val catalog: LaboratoryCatalog, private val seo: SeoService) {
    @GetMapping(LaboratoryCatalog.PATH, "/en" + LaboratoryCatalog.PATH)
    fun laboratory(@ModelAttribute("language") language: SiteLanguage, model: Model): String {
        val page = catalog.page(language.code)
        model.addAttribute("localizedPath", LaboratoryCatalog.PATH)
        model.addAttribute("laboratoryPage", page)
        model.addAttribute("laboratoryScript", catalog.ui.script)
        model.addAttribute("laboratoryStylesheet", catalog.ui.stylesheet)
        model.addAttribute("seo", seo.page(language, LaboratoryCatalog.PATH, page.title, page.intro, noIndex = true))
        return "laboratory/index"
    }
}
