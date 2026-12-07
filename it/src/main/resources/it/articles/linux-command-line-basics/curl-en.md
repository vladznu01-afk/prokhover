# HTTP Requests with curl

`curl` contacts a server and shows its response. A browser displays a page, while `curl` lets you see the HTTP status, headers, and raw body. The status shows how the server handled the request. Headers describe the response, such as its format. The body carries the document or data itself.

## Start a local server

This exercise requires `python3` and `curl`. In your first terminal, run:

```bash
lab=$(mktemp -d)
cd "$lab"
printf '%s\n' '{"status":"ok"}' > health.json
python3 -m http.server 8000 --bind 127.0.0.1
```

Python serves the files in the temporary directory. Binding to `127.0.0.1` makes it reachable only from this machine. Leave the first terminal open and run this in a second one:

```bash
curl -i http://127.0.0.1:8000/health.json
```

curl sends a `GET` request by default. `-i` shows the response headers along with its body. Look for `200 OK`, the `Content-Type` header, and the blank line before `{"status":"ok"}`. The HTTP version and other headers may vary.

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

[curl option reference](https://curl.se/docs/manpage.html) · [Next: environment variables](/en/category/it-tech/articles/linux-command-line-basics/environment-variables)
