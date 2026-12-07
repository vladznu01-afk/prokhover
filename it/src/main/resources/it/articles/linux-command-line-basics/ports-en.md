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

[ss reference](https://man7.org/linux/man-pages/man8/ss.8.html) · [Python’s local HTTP server](https://docs.python.org/3/library/http.server.html#command-line-interface) · [Next: connect over SSH](/en/category/it-tech/articles/linux-command-line-basics/ssh)
