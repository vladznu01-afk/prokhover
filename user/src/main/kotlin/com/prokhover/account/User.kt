package com.prokhover.account

import jakarta.persistence.Column
import jakarta.persistence.Entity
import jakarta.persistence.EnumType
import jakarta.persistence.Enumerated
import jakarta.persistence.GeneratedValue
import org.hibernate.annotations.ColumnDefault
import org.springframework.security.core.authority.SimpleGrantedAuthority
import jakarta.persistence.Id
import jakarta.persistence.Table
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.data.jpa.repository.Modifying
import org.springframework.data.jpa.repository.Query
import java.time.Instant
import java.util.UUID

enum class Role {
    READER, WRITER, MODERATOR, ADMIN;

    val label get() = name.lowercase().replaceFirstChar { it.uppercase() }

    fun grants() = when (this) {
        ADMIN -> entries.toSet()
        else -> setOf(READER, this)
    }

    fun authorities() = grants().map { SimpleGrantedAuthority("ROLE_$it") }
}

@Entity
@Table(name = "site_users")
open class User protected constructor() {
    @Id @GeneratedValue
    open var id: UUID? = null
        protected set

    @Enumerated(EnumType.STRING)
    @ColumnDefault("'READER'")
    @Column(name = "account_role", nullable = false, length = 16)
    open var role: Role = Role.READER
        protected set

    @Column(nullable = false, length = 80)
    open var displayName: String = ""

    @ColumnDefault("0")
    @Column(nullable = false, updatable = false)
    open var articleOpens: Long = 0
        protected set

    @ColumnDefault("0")
    @Column(nullable = false, updatable = false)
    open var lessonOpens: Long = 0
        protected set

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
        const val NAME_PATTERN = "[A-Za-z]+(?:[ '\\-][A-Za-z]+)*"
        private val namePattern = Regex(NAME_PATTERN)
        fun validName(value: String) = value.length <= 80 && namePattern.matches(value)

        fun local(login: String, hash: String) = User().apply {
            username = login
            displayName = login.takeIf { validName(it) } ?: "Reader"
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
    @Modifying
    @Query("update User u set u.articleOpens = u.articleOpens + :articles, u.lessonOpens = u.lessonOpens + :lessons where u.id = :id")
    fun recordOpens(id: UUID, articles: Int, lessons: Int)

    fun findByUsername(username: String): User?
    fun findByGoogleSubject(googleSubject: String): User?
}
