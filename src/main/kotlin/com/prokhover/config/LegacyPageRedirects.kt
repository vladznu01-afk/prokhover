package com.prokhover.config

import com.prokhover.model.SiteLanguage
import jakarta.servlet.http.HttpServletRequest
import jakarta.servlet.http.HttpServletResponse
import org.springframework.context.annotation.Configuration
import org.springframework.http.HttpStatus
import org.springframework.web.servlet.HandlerInterceptor
import org.springframework.web.servlet.ModelAndView
import org.springframework.web.servlet.config.annotation.InterceptorRegistry
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer
import org.springframework.web.servlet.view.RedirectView

@Configuration
class LegacyPageRedirects : WebMvcConfigurer, HandlerInterceptor {
    override fun addInterceptors(registry: InterceptorRegistry) {
        registry.addInterceptor(this).excludePathPatterns("/en", "/en/**")
    }

    // Resolve the page first so unknown URLs stay 404 and older redirects go straight to their destination.
    override fun postHandle(
        request: HttpServletRequest, response: HttpServletResponse, handler: Any, modelAndView: ModelAndView?
    ) {
        val page = modelAndView ?: return
        if (page.view is RedirectView) return
        val path = page.model["localizedPath"] as? String ?: return
        page.view = RedirectView(SiteLanguage.EN.url(path.substringBefore('?')), true).apply {
            setStatusCode(HttpStatus.MOVED_PERMANENTLY)
            setPropagateQueryParams(true)
            setExposeModelAttributes(false)
        }
    }
}
