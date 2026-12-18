# Docker Image in CI

Two branches publish an image called latest. By the time the first job deploys, the name can point to the second build. Give each build a traceable name before pushing it to the registry.

## Which image reached the server?

Here GITHUB_SHA identifies the source revision. The final dot selects the current directory as the build context. Run these commands in a configured CI job with permission to publish to your own registry and replace the example repository name.

```bash
docker build -t ghcr.io/acme/orders:${GITHUB_SHA} .
docker push ghcr.io/acme/orders:${GITHUB_SHA}
```

A tag can be reassigned. Save the digest returned by the push and deploy the image by digest. If two builds of one commit resolve different base images, their tags may match while their digests reveal the difference.

[Related lesson — Deployment Basics](/en/category/it-tech/articles/cicd-basics/deployment-basics)
