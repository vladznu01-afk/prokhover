package com.prokhover.account

import jakarta.persistence.Column
import jakarta.persistence.Entity
import jakarta.persistence.FetchType
import jakarta.persistence.Id
import jakarta.persistence.JoinColumn
import jakarta.persistence.ManyToOne
import jakarta.persistence.Table
import org.hibernate.annotations.ColumnDefault
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.data.jpa.repository.Modifying
import org.springframework.data.jpa.repository.Query
import java.util.UUID

/** The same article slug identifies all translations. Keep public credit separate from private account data. */
@Entity
@Table(name = "article_authors")
open class ArticleAuthor protected constructor() {
    @Id
    open lateinit var slug: String
        protected set

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    open lateinit var author: User
        protected set

    @Column(nullable = false, length = 80)
    open lateinit var byline: String
        protected set

    @ColumnDefault("0")
    @Column(nullable = false)
    open var views: Long = 0
        protected set

    constructor(slug: String, author: User, byline: String) : this() {
        this.slug = slug
        this.author = author
        this.byline = byline
    }
}

data class Credit(val id: UUID, val name: String)
data class PublishedWork(val slug: String, val byline: String, val views: Long)

interface ArticleAuthors : JpaRepository<ArticleAuthor, String> {
    @Query("select new com.prokhover.account.Credit(a.author.id, a.byline) from ArticleAuthor a where a.slug = :slug")
    fun credit(slug: String): Credit?

    @Query("select new com.prokhover.account.PublishedWork(a.slug, a.byline, a.views) from ArticleAuthor a where a.author.id = :id order by a.slug")
    fun publishedBy(id: UUID): List<PublishedWork>

    @Modifying
    @Query("update ArticleAuthor a set a.views = a.views + 1 where a.slug = :slug and a.author.id <> :reader")
    fun recordView(slug: String, reader: UUID)
}
