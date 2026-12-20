package com.prokhover.account

import jakarta.servlet.http.HttpServletRequest
import jakarta.servlet.http.HttpServletResponse
import org.springframework.security.core.Authentication
import org.springframework.stereotype.Component
import org.springframework.web.servlet.HandlerInterceptor
import org.springframework.web.servlet.HandlerMapping
import org.springframework.web.servlet.ModelAndView
import org.springframework.web.servlet.config.annotation.InterceptorRegistry
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer

@Component
class ReadingActivity(private val accounts: Accounts) : WebMvcConfigurer, HandlerInterceptor {
    override fun addInterceptors(registry: InterceptorRegistry) {
        registry.addInterceptor(this)
    }

    override fun postHandle(request: HttpServletRequest, response: HttpServletResponse, handler: Any, modelAndView: ModelAndView?) {
        if (modelAndView == null || request.method != "GET" || response.status != 200 || request.getHeader("Sec-Purpose") == "prefetch") return
        val auth = request.userPrincipal as? Authentication ?: return
        when (modelAndView.viewName) {
            "article" -> {
                val params = request.getAttribute(HandlerMapping.URI_TEMPLATE_VARIABLES_ATTRIBUTE) as Map<*, *>
                accounts.recordOpen(auth, params["slug"] as String)
            }
            "explore/lesson", "it/article" -> accounts.recordOpen(auth, null)
        }
    }
}
