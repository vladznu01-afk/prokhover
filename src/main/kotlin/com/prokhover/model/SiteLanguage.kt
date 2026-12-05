package com.prokhover.model

import java.time.LocalDate
import java.time.format.DateTimeFormatter
import java.util.Locale

enum class SiteLanguage(val code: String, private val prefix: String) {
    RU("ru", ""),
    EN("en", "/en");

    private val dateFormatter = DateTimeFormatter.ofPattern("d MMMM uuuu", Locale.forLanguageTag(code))

    fun url(path: String) = prefix + path
    fun formatDate(date: LocalDate): String = date.format(dateFormatter)
}
