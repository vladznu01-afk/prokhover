package com.prokhover.controller

import com.prokhover.service.SeoService
import org.springframework.http.HttpStatus
import org.springframework.web.servlet.view.RedirectView
import org.springframework.http.CacheControl
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.GetMapping
import org.springframework.web.bind.annotation.RestController
import java.time.Duration

@RestController
class SeoController(private val seo: SeoService) {
    private val cache = CacheControl.maxAge(Duration.ofMinutes(5)).cachePublic()

    @GetMapping("/sitemap.xml/", "/en/sitemap.xml", "/ru/sitemap.xml", "/en/sitemap.xml/", "/ru/sitemap.xml/")
    fun legacySitemap() = RedirectView("/sitemap.xml", true).apply {
        setStatusCode(HttpStatus.MOVED_PERMANENTLY)
        setExposeModelAttributes(false)
    }

    @GetMapping("/robots.txt", produces = ["text/plain;charset=UTF-8"])
    fun robots(): ResponseEntity<String> = ResponseEntity.ok().cacheControl(cache).body(seo.robots)

    @GetMapping("/sitemap.xml", produces = ["application/xml;charset=UTF-8"])
    fun sitemap(): ResponseEntity<String> = ResponseEntity.ok().cacheControl(cache).body(seo.sitemap)
}
