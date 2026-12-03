package com.worldwide.worldwide.config

import org.commonmark.ext.gfm.tables.TablesExtension
import org.commonmark.parser.Parser
import org.commonmark.renderer.html.HtmlRenderer
import org.springframework.context.annotation.Bean
import org.springframework.context.annotation.Configuration

@Configuration(proxyBeanMethods = false)
class MarkdownConfiguration {
    private val extensions = listOf(TablesExtension.create())

    @Bean
    fun markdownParser(): Parser = Parser.builder().extensions(extensions).build()

    @Bean
    fun markdownHtmlRenderer(): HtmlRenderer = HtmlRenderer.builder().extensions(extensions).build()
}
