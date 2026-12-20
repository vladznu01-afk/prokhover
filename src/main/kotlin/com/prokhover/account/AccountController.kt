package com.prokhover.account

import org.springframework.beans.factory.ObjectProvider
import org.springframework.security.core.Authentication
import org.springframework.security.oauth2.client.registration.ClientRegistrationRepository
import org.springframework.stereotype.Controller
import org.springframework.ui.Model
import org.springframework.web.bind.annotation.GetMapping
import org.springframework.web.bind.annotation.PostMapping
import org.springframework.web.bind.annotation.RequestParam
import org.springframework.web.servlet.mvc.support.RedirectAttributes

@Controller
class AccountController(
    private val accounts: Accounts,
    private val clients: ObjectProvider<ClientRegistrationRepository>
) {
    @GetMapping("/login")
    fun login(auth: Authentication?, model: Model): String {
        if (auth != null) return "redirect:/profile"
        model.addAttribute("googleEnabled", clients.ifAvailable != null)
        return "account/login"
    }

    @GetMapping("/register")
    fun register(auth: Authentication?) = if (auth == null) "account/register" else "redirect:/profile"

    @PostMapping("/register")
    fun register(@RequestParam username: String, @RequestParam password: String, auth: Authentication?): String {
        if (auth != null) return "redirect:/profile"
        return if (accounts.register(username, password)) "redirect:/login?registered" else "redirect:/register?error"
    }

    @GetMapping("/profile")
    fun profile(auth: Authentication, model: Model): String {
        val user = accounts.current(auth)
        model.addAttribute("displayName", user.displayName)
        model.addAttribute("loginName", user.username ?: user.email)
        model.addAttribute("provider", if (user.googleSubject == null) "Username" else "Google account")
        return "account/profile"
    }

    @PostMapping("/profile")
    fun profile(auth: Authentication, @RequestParam displayName: String, flash: RedirectAttributes): String {
        flash.addFlashAttribute("saved", accounts.rename(auth, displayName))
        return "redirect:/profile"
    }

    @GetMapping("/privacy")
    fun privacy() = "account/privacy"
}
