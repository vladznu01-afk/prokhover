package com.prokhover.account

import org.springframework.http.HttpStatus
import org.springframework.security.core.Authentication
import org.springframework.stereotype.Controller
import org.springframework.ui.Model
import org.springframework.web.bind.annotation.GetMapping
import org.springframework.web.bind.annotation.PathVariable
import org.springframework.web.bind.annotation.PostMapping
import org.springframework.web.bind.annotation.RequestParam
import org.springframework.web.server.ResponseStatusException
import org.springframework.web.servlet.mvc.support.RedirectAttributes
import java.time.LocalDate
import java.time.ZoneOffset
import java.util.UUID

data class Publication(
    val slug: String, val title: String, val category: String, val minutes: Int,
    val date: LocalDate, val image: String, val views: Long? = null
)

fun interface PublicationCatalog {
    fun publication(slug: String): Publication?
}

@Controller
class Profiles(
    private val accounts: Accounts,
    private val authors: ArticleAuthors,
    private val catalog: PublicationCatalog
) {
    @GetMapping("/profile")
    fun own(auth: Authentication, @RequestParam(defaultValue = "1") page: Int, model: Model): String {
        val user = accounts.current(auth)
        model.addAttribute("joined", user.createdAt.atZone(ZoneOffset.UTC).toLocalDate())
        model.addAttribute("articleOpens", user.articleOpens)
        model.addAttribute("lessonOpens", user.lessonOpens)
        model.addAttribute("namePattern", User.NAME_PATTERN)
        return profile(requireNotNull(user.id), user, page, model)
    }

    @GetMapping("/authors/{id}")
    fun author(@PathVariable id: UUID, @RequestParam(defaultValue = "1") page: Int, model: Model) =
        profile(id, null, page, model)

    private fun profile(id: UUID, owner: User?, page: Int, model: Model): String {
        val credits = authors.publishedBy(id)
        val articles = credits.mapNotNull { credit ->
            val publication = catalog.publication(credit.slug) ?: return@mapNotNull null
            if (owner == null) publication else publication.copy(views = credit.views)
        }.sortedWith(compareByDescending<Publication> { it.date }.thenBy { it.slug })
        if (owner == null && articles.isEmpty()) throw ResponseStatusException(HttpStatus.NOT_FOUND)
        val name = owner?.displayName?.takeIf(User::validName) ?: credits.firstOrNull()?.byline ?: "Reader"
        model.addAttribute("own", owner != null)
        model.addAttribute("displayName", name)
        model.addAttribute("initials", name.split(' ').take(2).joinToString("") { it.take(1).uppercase() })
        model.addAttribute("profileRole", (owner?.role ?: Role.WRITER).label)
        val pageSize = 8
        val pages = maxOf(1, (articles.size + pageSize - 1) / pageSize)
        if (page !in 1..pages) throw ResponseStatusException(HttpStatus.NOT_FOUND)
        model.addAttribute("page", page)
        model.addAttribute("pages", pages)
        model.addAttribute("articleCount", articles.size)
        model.addAttribute("articles", articles.subList((page - 1) * pageSize, minOf(articles.size, page * pageSize)))
        model.addAttribute("categories", articles.groupingBy { it.category }.eachCount())
        model.addAttribute("minutes", articles.sumOf { it.minutes })
        if (owner != null) {
            model.addAttribute("views", articles.sumOf { it.views ?: 0 })
            if (articles.isNotEmpty()) model.addAttribute("publicId", id)
        }
        return "account/profile"
    }

    @PostMapping("/profile")
    fun rename(auth: Authentication, @RequestParam displayName: String, flash: RedirectAttributes): String {
        flash.addFlashAttribute("saved", accounts.rename(auth, displayName))
        return "redirect:/profile"
    }
}
