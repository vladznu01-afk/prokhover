# Profile and project cleanup

## Scope and outcomes

- Moved authentication, Google OAuth, user and authorship persistence, private activity, profile controllers, templates, styles and icons into the Gradle `user` module. The main application supplies article metadata through `PublicationCatalog`. Integration tests run against the assembled application.
- Consolidated JVM toolchain and Kotlin compiler settings for five projects in `gradle/kotlin-module.gradle`. Removed repeated configuration, the superseded profile layout and unused account styles.
- Reused one Whop plan, fallback URL, dialog, script and stylesheet for Donate and Support the author. The profile uses a monogram in place of another site logo.
- Removed stored raw Markdown from the article model. The 86 English sources total 578,068 bytes. The rendered HTML remains available. This source size does not measure heap savings.
- Moved related article selection to startup. A slug lookup replaces a category scan and a second search for position on each article request. An ordering regression test checks every article.
- Changed author credit lookup to project the author ID and byline. An author page loads the author's credit summaries in one query and matches them against the in-memory publication index. It renders eight entries per page with lazy thumbnails. Sorting still runs over that author's published entries.
- The duplicate content check compared 327 English sources. Maximum five-word sequence similarity was 4.7%. A separate byte comparison found no duplicate groups among tracked main-source files larger than 100 bytes before cleanup. No articles or illustrations were deleted.

## Checks and boundaries

A clean Gradle build passed 32 JVM tests and 37 laboratory tests. The local site check covered 369 published pages and 1,195 local URLs. Chrome checks covered the byline, back navigation, pagination, donation dialog, English name validation, profile activity and the header at 320, 360, 768 and 1280 pixels. No payment was submitted.

Personal counts include signed-in visits reaching the application. Each counted visit adds a database write for the reader, and editorial articles also update the article counter for other readers. The counters exclude anonymous visits and do not establish completion or unique readership. Repeated visits can increase them. There is no per-reader article log or historical backfill. Public profiles omit these counters.

The review focused on the server, Gradle configuration, shared templates and account flow. It did not benchmark production latency or inspect unrelated in-progress local changes.
