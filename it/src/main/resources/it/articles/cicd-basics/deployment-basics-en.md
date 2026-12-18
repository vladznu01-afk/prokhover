# Deployment Basics

Imagine a new build returns a blank order history. Can you tell which version served the request? A deployment starts with an identified artifact and ends when the running service has passed a meaningful check.

## What happens between a push and a live release?

Suppose release A is serving customers and B has passed its tests. Keep A available, start B with the target environment’s configuration and read back its version. A process can be running while a database migration prevents it from serving orders.

```text
A serves traffic → build B → test B → start B
→ check B with a known order → send traffic to B
```

Request a known test order through the public route. If B fails, route traffic back to A and confirm that the order reappears. Rehearse this with compatible schema changes in staging first. Switching the binary cannot undo lost data.

[Related lesson — Docker Image in CI](/en/category/it-tech/articles/cicd-basics/docker-image)
