# HTTP Requests with curl

`curl` contacts a server and shows its response. A browser displays a page, while `curl` lets you see the HTTP status, headers, and raw body. The status shows how the server handled the request. Headers describe the response, such as its format. The body carries the document or data itself.

## Start a local server

This exercise requires `python3` and `curl`. In your first terminal, run:

```bash
lab=$(mktemp -d)
cd "$lab"
printf '%s\n' '{"status":"ok"}' > health.json
pwd
python3 -m http.server 8000 --bind 127.0.0.1
```

Python serves the files in the temporary directory. Binding to `127.0.0.1` makes it reachable only from this machine. Leave the first terminal open and run this in a second one:

```bash
curl -i http://127.0.0.1:8000/health.json
```

curl sends a `GET` request by default. `-i` shows the response headers along with its body. Look for `200 OK`, the `Content-Type` header, and the blank line before `{"status":"ok"}`. The HTTP version and other headers may vary.

<figure class="article-figure">
  <img src="/it-assets/images/linux/http-exchange-en.avif" alt="curl sends GET /health.json. Python sends one response with a status, a Content-Type header, and the JSON body." width="760" height="440" loading="lazy" decoding="async">
  <figcaption>Find those three parts in your own curl -i output. A blank line separates the headers from the body.</figcaption>
</figure>

## A response can still report an error

```bash
curl -sS -o /dev/null -w '%{http_code}\n' http://127.0.0.1:8000/missing.json
printf '%s\n' "$?"
curl -fsS http://127.0.0.1:8000/missing.json
printf '%s\n' "$?"
```

The first command prints `404`, followed by an exit status of `0`. The server couldn’t find the file, but curl successfully received the response. `-sS` hides the progress meter and preserves errors, `-o /dev/null` discards the body, and `-w` prints the status. In the second command, `-f` makes the HTTP error produce exit status `22`.

To send data, `-H` adds a request header and `--data` sets the body. Try sending JSON to the practice server:

```bash
curl -i -H 'Content-Type: application/json' --data '{"name":"demo"}' http://127.0.0.1:8000/
```

`--data` selects `POST`. The practice server serves files and has no handler for `POST`, so it responds with `501`. When you’re done, stop the server with Ctrl+C in the first terminal.

## See where a redirect leads

Restart the practice server if you already stopped it. Create a `guide` directory with an `index.html` file in the server’s working directory. Use a separate terminal and navigate to the path shown by `pwd` before starting the server. If you don’t know that path, stop the server with Ctrl+C, create the directory in that terminal, and restart it.

```bash
mkdir -p guide
printf '%s\n' 'Guide is here' > guide/index.html
```

In the second terminal, compare:

```bash
curl -i http://127.0.0.1:8000/guide
curl -iL http://127.0.0.1:8000/guide
```

The first request gets `301` and a `Location: /guide/` header. Python adds a trailing slash to the directory URL. `-L` tells curl to make a second request, so you also get `200` and `Guide is here`. You can diagnose ordinary redirects to HTTPS or a different path in the same way: start by looking at the destination the server sends.

<figure class="article-figure">
  <img src="/it-assets/images/linux/http-redirect-en.avif" alt="GET /guide receives a 301 pointing to /guide/. With -L, curl sends a second GET and receives 200." width="760" height="440" loading="lazy" decoding="async">
  <figcaption>Read from top to bottom. The 301 ends the first request. The URL in Location becomes the target of the second.</figcaption>
</figure>

## Practice: tell three outcomes apart

With the server running, request `/health.json` and `/missing.json`. Then stop the server with Ctrl+C and try `/health.json` again:

```bash
curl -sS --connect-timeout 2 --max-time 5 http://127.0.0.1:8000/health.json
printf '%s\n' "$?"
```

First you received a file, then an HTTP `404` from a working server. With the server stopped and the port free, curl usually reports `Failed to connect` and exits with `7`. There was no HTTP response at all. `--connect-timeout` limits the connection phase, while `--max-time` limits the entire operation. This tells you whether to check the application path or the process and port themselves.

[curl option reference](https://curl.se/docs/manpage.html) · [Next: environment variables](/en/category/it-tech/articles/linux-command-line-basics/environment-variables)
