package com.worldwide.worldwide.model

enum class SiteLanguage(val code: String, private val prefix: String) {
    RU("ru", ""),
    EN("en", "/en");

    fun url(path: String) = prefix + path
}
