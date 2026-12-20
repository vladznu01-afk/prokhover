package com.prokhover.account

import org.springframework.beans.factory.ObjectProvider
import org.springframework.security.core.Authentication
import org.springframework.security.oauth2.client.registration.ClientRegistrationRepository
import org.springframework.stereotype.Controller
import org.springframework.ui.Model
import org.springframework.web.bind.annotation.GetMapping
import org.springframework.web.bind.annotation.PostMapping
import org.springframework.web.bind.annotation.RequestParam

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
    fun register(@RequestParam username: String, @RequestParam password: String,
                 @RequestParam(required = false) eligible: String?, auth: Authentication?): String {
        if (auth != null) return "redirect:/profile"
        if (eligible != "yes") return "redirect:/register?age"
        return if (accounts.register(username, password)) "redirect:/login?registered" else "redirect:/register?error"
    }

    @GetMapping("/terms")
    fun terms() = "account/terms"

    @GetMapping("/privacy")
    fun privacy() = "account/privacy"
}
