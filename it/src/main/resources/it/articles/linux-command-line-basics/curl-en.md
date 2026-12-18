# Request a file with curl

When you open a page, your browser sends a request and receives a response. `curl` does the same from a terminal. You’ll start a practice server on your computer and ask it for a single file.

## Start the server in the first terminal

Create a tiny JSON file in a dedicated directory. Check that `cd` succeeds before writing the file. The Python 3 server will return those exact bytes, so you can compare the response with the file you made.

```bash
mkdir -p ~/linux-practice/http-demo
cd ~/linux-practice/http-demo
echo '{"status":"ok"}' > health.json
python3 -m http.server 8000 --bind 127.0.0.1
```

The server serves files from the current directory. `127.0.0.1` points to your computer, and `8000` is the port number where the server accepts requests. Leave this terminal open.

If the port is already in use, pick a free port, such as 8002, and use it in every command in this lesson.

## Request the file from a second terminal

```bash
curl http://127.0.0.1:8000/health.json
```

`curl` prints `{"status":"ok"}`. This is the response body: the same data you put in the file. The server logs the request in the first terminal.

Now run `curl -i http://127.0.0.1:8000/health.json`. Above the file contents, you’ll see headers and a line with the status `200 OK`. The status tells you the server was able to send the file.

<figure class="article-figure">
  <img src="/it-assets/images/linux/http-exchange-en.avif" alt="curl sends GET /health.json. Python sends one response with a status, a Content-Type header, and the JSON body." width="760" height="440" loading="lazy" decoding="async">
  <figcaption>Find those three parts in your own curl -i output. A blank line separates the headers from the body.</figcaption>
</figure>

## Try it yourself

Keep `-i` and request `missing.json` instead of `health.json`. A `404` means the server replied but could not find a file at that address. To finish, stop the server with **Ctrl+C** in the first terminal. Leave it running if you want to try the example below.

<details class="it-lesson-extra">
<summary>Follow a redirect and interpret a response code</summary>

## See where a redirect leads

Run these commands in the second terminal to add a page to the server’s practice folder. If you stopped the server, start it again with the command from the start of the lesson.

```bash
cd ~/linux-practice/http-demo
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

`--data` selects `POST`. The practice server serves files and has no handler for `POST`, so it responds with `501`.

## Practice: tell three outcomes apart

With the server running, request `/health.json` and `/missing.json`. Then stop the server with Ctrl+C and try `/health.json` again:

```bash
curl -sS --connect-timeout 2 --max-time 5 http://127.0.0.1:8000/health.json
printf '%s\n' "$?"
```

First you received a file, then an HTTP `404` from a working server. With the server stopped and the port free, curl usually reports `Failed to connect` and exits with `7`. There was no HTTP response at all. `--connect-timeout` limits the connection phase, while `--max-time` limits the entire operation. This tells you whether to check the application path or the process and port themselves.

</details>

[curl option reference](https://curl.se/docs/manpage.html) · [Next: environment variables](/en/category/it-tech/articles/linux-command-line-basics/environment-variables)
