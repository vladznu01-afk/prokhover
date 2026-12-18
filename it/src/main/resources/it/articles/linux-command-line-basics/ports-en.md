# Check whether a program is listening on a port

When several programs accept requests on one computer, port numbers help send each request to the right program. You’ll start a practice server on port `8000` and find it in Linux’s list of listeners.

## Start the server

Use an empty practice directory so the Python 3 server has no personal files to serve. If the directory change fails, stop before starting the listener. Keep this shell open while you inspect its port from another one.

```bash
mkdir -p ~/linux-practice/port-demo
cd ~/linux-practice/port-demo
python3 -m http.server 8000 --bind 127.0.0.1
```

Leave this terminal open. `127.0.0.1:8000` means “port 8000 on this computer.” Binding to `127.0.0.1` makes the server reachable from this machine.

<figure class="article-figure">
  <img src="/it-assets/images/linux/loopback-en.avif" alt="The server listens on 127.0.0.1:8000. curl on the same host can connect, but another machine cannot use that address to reach it." width="760" height="440" loading="lazy" decoding="async">
  <figcaption>127.0.0.1 always points back to the computer sending the request.</figcaption>
</figure>

## Find the port in a second terminal

```bash
ss -ltn
```

This lists TCP ports that are accepting connections. TCP is one way for programs to establish a connection. Find the row with `LISTEN` and `127.0.0.1:8000`. Then run `curl http://127.0.0.1:8000/`. If you see HTML, the server also answered your request. Each command checks something different: `ss` finds the listening port, while `curl` shows the program’s response.

## Try it yourself

Press **Ctrl+C** in the first terminal. Run `ss -ltn` again in the second. Once the server stops, the row for port `8000` disappears, and the same `curl` request can no longer connect.

<details class="it-lesson-extra">
<summary>Handle an occupied port and compare two listeners</summary>

## What “address already in use” means

If Python reports `Address already in use`, something is already using that address and port. Check it with the command from the lesson, then pick a free port and use it in all subsequent requests.

## What each check actually confirms

A `LISTEN` row says the operating system is ready to deliver new TCP connections to a particular process. If it’s an HTTP server, test the application response separately. With the practice server running, `/` normally returns `200` and a missing file returns `404`. The `LISTEN` row is the same in both cases. What changes is the application’s decision about the requested URL.

Read the full local address to check what the server is bound to. If it listens only on `127.0.0.1:8000`, a different device can’t connect via this computer’s network address. `localhost` usually points to a loopback address, but can resolve to the IPv6 address `::1`. The examples explicitly use IPv4 `127.0.0.1` so the two addresses stay separate.

## Practice: compare two listeners

Restart the server on `8000` and check that `8001` is free. In a separate terminal, launch another server from **a new temporary directory**, as in the first exercise, but specify `8001`. In a third terminal, compare:

```bash
ss -ltn 'sport = :8000'
ss -ltn 'sport = :8001'
curl -sS -o /dev/null -w '%{http_code}\n' http://127.0.0.1:8001/
```

You should see two rows with different ports and a `200` response for the second server. Stop the second server with Ctrl+C. Another `ss` on `8001` shows just the header, while `8000` keeps listening. Then stop the first server. The exercise shows why to check one particular port and why closing one listener need not affect the other.

<figure class="article-figure">
  <img src="/it-assets/images/linux/two-listeners-en.avif" alt="Before shutdown, ss shows listeners on 8000 and 8001. After the second server stops, only 8000 remains." width="760" height="440" loading="lazy" decoding="async">
  <figcaption>Compare the LISTEN rows. The port belonging to the stopped process disappears.</figcaption>
</figure>

</details>

[ss reference](https://man7.org/linux/man-pages/man8/ss.8.html) · [Python’s local HTTP server](https://docs.python.org/3/library/http.server.html#command-line-interface) · [Next: connect over SSH](/en/category/it-tech/articles/linux-command-line-basics/ssh)
