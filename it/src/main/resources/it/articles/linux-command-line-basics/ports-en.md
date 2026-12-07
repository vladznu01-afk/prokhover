# Linux Ports: Which Process Is Listening?

In `http://127.0.0.1:8000/`, `8000` is the **port**. The IP address `127.0.0.1` points to this machine, and the port helps the system deliver a TCP connection to the right program. A server ready to accept connections is **listening** on an address and port.

## Find your practice server’s port

If the server from the curl lesson is still running, use it. Otherwise start Python in a new temporary directory in one terminal:

```bash
lab=$(mktemp -d)
cd "$lab"
python3 -m http.server 8000 --bind 127.0.0.1
```

Open a second terminal. The `ss` command comes with Linux’s iproute2 tools.

```bash
ss -ltnp 'sport = :8000'
curl -i http://127.0.0.1:8000/
```

`-l` keeps listening sockets, `-t` selects TCP, `-n` displays numeric addresses and ports, and `-p` asks for process information. The filter `sport = :8000` selects local port 8000. Look for a `LISTEN` row with `127.0.0.1:8000` in the local address column. For your own server you’ll usually see `python3` and its PID. Details about other users’ processes may be unavailable. `curl` checks the next layer: whether the application answers over HTTP.

`127.0.0.1` accepts local connections only. A Linux listener shown as `0.0.0.0:8000` is listening on all local IPv4 addresses. Whether other machines can reach it also depends on network rules.

## What “address already in use” means

While the first server is running, try launching the same Python command in the second terminal from your temporary directory. The system reports `Address already in use` because the first server is already listening on that address and port. Stop your first server with Ctrl+C and run `ss` again. The `LISTEN` row disappears. If another application already uses the original port, choose a free port, such as `8001`, and use it in every command for the exercise.

## What each check actually confirms

A `LISTEN` row says the operating system is ready to deliver new TCP connections to a particular process. If it’s an HTTP server, test the application response separately. With the practice server running, `/` normally returns `200` and a missing file returns `404`. The `LISTEN` row is the same in both cases. What changes is the application’s decision about the requested URL.

Read the full local address to check what the server is bound to. If it listens only on `127.0.0.1:8000`, a different device can’t connect via this computer’s network address. `localhost` usually points to a loopback address, but can resolve to the IPv6 address `::1`. The examples explicitly use IPv4 `127.0.0.1` so the two addresses stay separate.

<figure class="article-figure">
  <img src="/it-assets/images/linux/loopback-en.avif" alt="The server listens on 127.0.0.1:8000. curl on the same host can connect, but another machine cannot use that address to reach it." width="760" height="440" loading="lazy" decoding="async">
  <figcaption>127.0.0.1 always points back to the computer sending the request.</figcaption>
</figure>

## Practice: compare two listeners

Leave the server on `8000` and check that `8001` is free. In a separate terminal, launch another server from **a new temporary directory**, as in the first exercise, but specify `8001`. In a third terminal, compare:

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

[ss reference](https://man7.org/linux/man-pages/man8/ss.8.html) · [Python’s local HTTP server](https://docs.python.org/3/library/http.server.html#command-line-interface) · [Next: connect over SSH](/en/category/it-tech/articles/linux-command-line-basics/ssh)
