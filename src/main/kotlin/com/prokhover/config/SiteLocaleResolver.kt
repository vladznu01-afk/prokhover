package com.prokhover.config

import org.springframework.stereotype.Component
import org.springframework.web.servlet.i18n.FixedLocaleResolver
import java.util.Locale

// Spring sets Content-Language from the resolved locale when it renders a view.
@Component("localeResolver")
class SiteLocaleResolver : FixedLocaleResolver(Locale.ENGLISH)
