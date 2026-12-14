package com.prokhover.config

import com.prokhover.model.SiteLanguage
import jakarta.servlet.http.HttpServletRequest
import org.springframework.stereotype.Component
import org.springframework.web.servlet.i18n.FixedLocaleResolver
import java.util.Locale

// Spring sets Content-Language from the resolved locale when it renders a view.
@Component("localeResolver")
class SiteLocaleResolver : FixedLocaleResolver() {
    override fun resolveLocale(request: HttpServletRequest): Locale =
        Locale.forLanguageTag(siteLanguage(request).code)

    fun siteLanguage(request: HttpServletRequest): SiteLanguage {
        val path = request.requestURI.removePrefix(request.contextPath)
        return if (path == "/en" || path.startsWith("/en/")) SiteLanguage.EN else SiteLanguage.RU
    }
}
