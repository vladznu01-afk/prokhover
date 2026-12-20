package com.prokhover.account

import jakarta.servlet.FilterChain
import jakarta.servlet.http.HttpServletRequest
import jakarta.servlet.http.HttpServletResponse
import org.springframework.security.oauth2.client.web.OAuth2AuthorizationRequestRedirectFilter
import org.springframework.web.filter.OncePerRequestFilter
import org.springframework.beans.factory.ObjectProvider
import org.springframework.beans.factory.annotation.Value
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty
import org.springframework.context.annotation.Bean
import org.springframework.context.annotation.Configuration
import org.springframework.security.config.annotation.web.builders.HttpSecurity
import org.springframework.security.config.oauth2.client.CommonOAuth2Provider
import org.springframework.security.crypto.password.Pbkdf2PasswordEncoder
import org.springframework.security.oauth2.client.oidc.userinfo.OidcUserService
import org.springframework.security.oauth2.client.registration.ClientRegistrationRepository
import org.springframework.security.oauth2.client.registration.InMemoryClientRegistrationRepository
import org.springframework.security.web.SecurityFilterChain

@Configuration(proxyBeanMethods = false)
class AccountSecurity {
    @Bean
    fun encoder() = Pbkdf2PasswordEncoder.defaultsForSpringSecurity_v5_8()

    @Bean
    @ConditionalOnProperty(name = ["google.client.id", "google.client.secret"])
    fun google(@Value("\${google.client.id}") id: String, @Value("\${google.client.secret}") secret: String) =
        InMemoryClientRegistrationRepository(
            CommonOAuth2Provider.GOOGLE.getBuilder("google")
                .clientId(id).clientSecret(secret)
                .scope("openid", "email", "profile")
                .redirectUri("https://prokhover.com/login/oauth2/code/google")
                .build()
        )

    @Bean
    fun security(http: HttpSecurity, accounts: Accounts, clients: ObjectProvider<ClientRegistrationRepository>): SecurityFilterChain {
        http.authorizeHttpRequests {
            it.requestMatchers("/profile", "/profile/**").authenticated().anyRequest().permitAll()
        }
        http.addFilterBefore(AccountEligibility(), OAuth2AuthorizationRequestRedirectFilter::class.java)
        http.formLogin {
            it.loginPage("/login").defaultSuccessUrl("/profile", true).failureUrl("/login?error")
        }
        http.logout { it.logoutSuccessUrl("/").invalidateHttpSession(true).deleteCookies("JSESSIONID") }
        if (clients.ifAvailable != null) {
            val google = OidcUserService()
            http.oauth2Login {
                it.loginPage("/login").defaultSuccessUrl("/profile", true).failureUrl("/login?googleError")
                it.userInfoEndpoint { endpoint ->
                    endpoint.oidcUserService { request -> google.loadUser(request).let(accounts::signInWithGoogle) }
                }
            }
        }
        return http.build()
    }
}

// Require an age declaration before either sign-in flow, without collecting birth dates.
private class AccountEligibility : OncePerRequestFilter() {
    override fun shouldNotFilter(request: HttpServletRequest): Boolean =
        !(request.servletPath == "/login" && request.method == "POST" ||
            request.servletPath == "/oauth2/authorization/google")

    override fun doFilterInternal(request: HttpServletRequest, response: HttpServletResponse, chain: FilterChain) {
        if (request.getParameter("eligible") == "yes") chain.doFilter(request, response)
        else response.sendRedirect("/login?age")
    }
}
