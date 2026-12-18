# Stage 17 - Logging and Correlation IDs

When a user says “checkout failed at 14:03”, you need to find all log lines for that one request. A correlation id connects controller, service, repository, and downstream calls.

Two checkout requests can produce interleaved messages. Give each request a distinct identifier and include it in both the response and the logging context.

![Stage 17 - Logging and Correlation IDs](/it-assets/images/spring/diagrams/spring-mvc-flow.avif)

## Which log line belongs to this request?

This servlet filter creates an identifier and places it in the mapped diagnostic context, or MDC. Configure the logging layout to include requestId. The finally block removes it even when the controller throws.

```java
class RequestIdFilter extends OncePerRequestFilter {
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain chain)
            throws IOException, ServletException {
        String id = UUID.randomUUID().toString();
        MDC.put("requestId", id);
        response.setHeader("X-Request-Id", id);
        try { chain.doFilter(request, response); }
        finally { MDC.remove("requestId"); }
    }
}
```

Send two requests through the same worker pool. Check that each response ID selects only its own events. A separate executor does not automatically inherit every logging context. Propagate the required fields explicitly and clear them when the task ends.

[Related lesson — Why Logging Matters](/en/category/it-tech/articles/logging-monitoring-basics/why-logging)
