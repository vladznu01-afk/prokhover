package com.prokhover

import org.springframework.boot.autoconfigure.SpringBootApplication
import org.springframework.boot.context.properties.ConfigurationPropertiesScan
import org.springframework.boot.runApplication

@SpringBootApplication
@ConfigurationPropertiesScan
class ProkhoverApplication

fun main(args: Array<String>) {
    runApplication<ProkhoverApplication>(*args)
}
