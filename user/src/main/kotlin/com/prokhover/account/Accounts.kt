package com.prokhover.account

import org.springframework.dao.DataIntegrityViolationException
import org.springframework.security.core.Authentication
import org.springframework.security.core.userdetails.UserDetailsService
import org.springframework.security.core.userdetails.UsernameNotFoundException
import org.springframework.security.core.userdetails.User as Login
import org.springframework.security.crypto.password.PasswordEncoder
import org.springframework.security.oauth2.core.OAuth2AuthenticationException
import org.springframework.security.oauth2.core.oidc.user.DefaultOidcUser
import org.springframework.security.oauth2.core.oidc.user.OidcUser
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional

@Service
class Accounts(private val users: Users, private val encoder: PasswordEncoder, private val authors: ArticleAuthors) : UserDetailsService {
    override fun loadUserByUsername(username: String): Login {
        val user = users.findByUsername(username.lowercase()) ?: throw UsernameNotFoundException("Unknown account")
        return Login(user.username!!, user.passwordHash!!, user.role.authorities())
    }

    fun register(username: String, password: String): Boolean {
        val login = username.trim().lowercase()
        if (!login.matches(Regex("[a-z0-9_]{3,32}")) || password.length !in 15..128 || password.isBlank()) return false
        return try {
            users.saveAndFlush(User.local(login, requireNotNull(encoder.encode(password))))
            true
        } catch (_: DataIntegrityViolationException) {
            false
        }
    }

    fun signInWithGoogle(identity: OidcUser): OidcUser {
        val subject = identity.subject?.takeIf { it.isNotBlank() } ?: throw OAuth2AuthenticationException("missing_subject")
        val email = identity.email
        if (identity.emailVerified != true || email.isNullOrBlank()) {
            throw OAuth2AuthenticationException("unverified_email")
        }
        // A Google subject identifies a user even when the contact address changes.
        val account = users.findByGoogleSubject(subject) ?: run {
            val name = identity.fullName?.trim()?.takeIf(User::validName) ?: "Reader"
            try {
                users.saveAndFlush(User.google(subject, email, name))
            } catch (e: DataIntegrityViolationException) {
                users.findByGoogleSubject(subject) ?: throw e
            }
        }
        val authorities = identity.authorities + account.role.authorities()
        return DefaultOidcUser(authorities, identity.idToken, identity.userInfo)
    }

    fun current(auth: Authentication): User = requireNotNull(when (val identity = auth.principal) {
        is OidcUser -> users.findByGoogleSubject(requireNotNull(identity.subject))
        else -> users.findByUsername(auth.name)
    })

    // Only totals are stored. No user-to-article reading history is kept.
    @Transactional
    fun recordOpen(auth: Authentication, articleSlug: String?) {
        val id = requireNotNull(current(auth).id)
        if (articleSlug == null) {
            users.recordOpens(id, 0, 1)
        } else {
            users.recordOpens(id, 1, 0)
            authors.recordView(articleSlug, id)
        }
    }

    @Transactional
    fun rename(auth: Authentication, name: String): Boolean {
        val trimmed = name.trim()
        if (!User.validName(trimmed)) return false
        current(auth).displayName = trimmed
        return true
    }
}
