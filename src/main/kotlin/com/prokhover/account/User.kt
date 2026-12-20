package com.prokhover.account

import jakarta.persistence.Column
import jakarta.persistence.Entity
import jakarta.persistence.GeneratedValue
import jakarta.persistence.Id
import jakarta.persistence.Table
import org.springframework.data.jpa.repository.JpaRepository
import java.time.Instant
import java.util.UUID

@Entity
@Table(name = "site_users")
open class User protected constructor() {
    @Id @GeneratedValue
    open var id: UUID? = null
        protected set

    @Column(nullable = false, length = 80)
    open var displayName: String = ""

    @Column(unique = true, length = 32)
    open var username: String? = null
        protected set

    open var passwordHash: String? = null
        protected set

    @Column(unique = true)
    open var googleSubject: String? = null
        protected set

    open var email: String? = null
        protected set

    @Column(nullable = false, updatable = false)
    open var createdAt: Instant = Instant.now()
        protected set

    companion object {
        fun local(login: String, hash: String) = User().apply {
            username = login
            displayName = login
            passwordHash = hash
        }

        fun google(subject: String, address: String, name: String) = User().apply {
            googleSubject = subject
            email = address
            displayName = name
        }
    }
}

interface Users : JpaRepository<User, UUID> {
    fun findByUsername(username: String): User?
    fun findByGoogleSubject(googleSubject: String): User?
}
