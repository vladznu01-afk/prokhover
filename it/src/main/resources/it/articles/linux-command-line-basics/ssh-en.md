# Open a terminal on another computer with SSH

SSH lets you run commands on another computer over a network. You’ll first learn how to tell your own terminal from a remote session. To connect, you’ll need a server address and an account you’re authorized to use.

## Find your own computer’s name

```bash
hostname
```

Remember the result. `hostname` prints the name of the computer where the command runs.

## Connect and run the same command

```bash
ssh alex@server.example
```

In this example, `alex` is the account on the server and `server.example` is a placeholder for its address. Use your practice server’s account and address. The first time you connect, SSH may show you the server’s key fingerprint. Compare it with the fingerprint from a trusted source, such as the server administrator. Cancel the connection if you can’t verify it or if the fingerprints differ.

The server then checks who is connecting, for example by asking for a password or checking your key.

<figure class="article-figure">
  <img src="/it-assets/images/linux/ssh-identity-en.avif" alt="The client connects, checks the server host key, proves possession of the user key, and gains access." width="760" height="440" loading="lazy" decoding="async">
  <figcaption>The client checks the server’s identity first. The server authenticates the user afterward.</figcaption>
</figure>

After you log in, run `hostname` again and then run `pwd`. The first shows the server’s name, and the second shows your current directory on that server. Terminal prompts can look similar, so `hostname` is a useful first command in a new session.

## Try it yourself

Run `exit` to close the SSH session. Enter `hostname` again. You should see the name you got at the start.

<details class="it-lesson-extra">
<summary>Understand SSH keys and copy a file</summary>

## How the server checks who you are

For key-based login, you have a public key and a private key. The public key is installed under your account on the server. You keep the private key. The client proves it holds that key without sending the private key itself. If you see `Permission denied (publickey)`, start by checking the username and which public key the administrator installed for that account.

## Run one remote command and copy one file

```bash
ssh alex@server.example 'hostname; pwd'
```

SSH runs both commands on the server and then exits. The quotes pass the whole string to the remote shell. Without quotes, local Bash would split at `;` and run `pwd` on your own machine.

Run the copy commands below in your own terminal after leaving the SSH session.

```bash
lab=$(mktemp -d)
cd "$lab"
printf '%s\n' 'Hello from my laptop' > hello.txt
scp hello.txt alex@server.example:./linux-course-hello.txt
```

The argument on the left is the local file. On the right, the colon separates the server name from the remote path. `./linux-course-hello.txt` names a file in the remote home directory. Use an unused filename to preserve any existing files. Check the copy with `ssh alex@server.example 'cat linux-course-hello.txt'`.

## Diagnose a failure by stage

Before login, the client needs to find the server, connect, and verify the host key. Only then does the server check the user. An error message can tell you where that sequence stopped:

- `Could not resolve hostname` means the client couldn’t turn the name into an address. Check the spelling and whether you need access to your organization’s network.
- `Connection refused` means the connection to the stated port was rejected. Verify the address and SSH port you were given.
- `Permission denied (publickey)` means the client reached account authentication, but the server didn’t accept the key it offered. Check the username and the public key installed for that account.

SSH normally connects to port 22. If your administrator gives you another port, such as 2222, use `-p 2222` with `ssh` and uppercase `-P 2222` with `scp`. To see the settings your local client would apply to an address, run `ssh -G alex@server.example`. It prints the configuration without making a connection.

## Practice: verify a round-trip copy

After the exercise, download your practice file under a different name. The order of the arguments controls the direction of `scp`:

```bash
scp alex@server.example:./linux-course-hello.txt downloaded-hello.txt
cmp hello.txt downloaded-hello.txt
printf '%s\n' "$?"
```

If the contents match, `cmp` prints nothing and returns `0`. If they differ, it reports where the first difference occurs. Before running the commands, use `pwd` to check where your shell is. Run the download locally in the directory where you created `hello.txt`.

<figure class="article-figure">
  <img src="/it-assets/images/linux/scp-directions-en.avif" alt="hello.txt goes from the local machine to the server. On the way back, the remote file becomes the source and the downloaded copy gets a new name." width="760" height="440" loading="lazy" decoding="async">
  <figcaption>Before running cmp you have two local files: the original hello.txt and the downloaded downloaded-hello.txt.</figcaption>
</figure>

</details>

[OpenSSH login manual](https://man.openbsd.org/ssh) · [scp manual](https://man.openbsd.org/scp) · [Back to the course](/en/category/it-tech/courses/linux-command-line)
