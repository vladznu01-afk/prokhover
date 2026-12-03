package com.worldwide.worldwide

import org.springframework.boot.autoconfigure.SpringBootApplication
import org.springframework.boot.context.properties.ConfigurationPropertiesScan
import org.springframework.boot.runApplication

@SpringBootApplication
@ConfigurationPropertiesScan
class WorldwideApplication

fun main(args: Array<String>) {
    runApplication<WorldwideApplication>(*args)
}
