# Pass a setting to a program

Programs can read settings from environment variables. A program might get its port number from a variable named `DEMO_PORT`. You’ll give that setting to a program you start from Bash.

## Set a value in your Bash shell

```bash
unset DEMO_PORT
DEMO_PORT=8080
echo "$DEMO_PORT"
```

The first command clears the value if you tried this exercise before. The second saves `8080` under the name `DEMO_PORT`. The `$` in the third tells Bash to substitute the saved value. You should see `8080`.

## Pass the value to a new program

```bash
bash -c 'echo "Port: $DEMO_PORT"'
```

This starts another Bash. The `-c` option tells it to run the command in single quotes. It prints only `Port:` because it hasn’t received a value yet.

```bash
export DEMO_PORT
bash -c 'echo "Port: $DEMO_PORT"'
```

After `export`, the new Bash receives a copy of the value. It now prints `Port: 8080`. Other programs you start from this Bash can receive the variable in the same way.

<figure class="article-figure">
  <img src="/it-assets/images/linux/env-inheritance-en.avif" alt="The first child Bash starts before export and cannot see DEMO_PORT. A child started after export receives 8080." width="760" height="440" loading="lazy" decoding="async">
  <figcaption>Compare two separate launches. export changes the environment supplied to future child processes.</figcaption>
</figure>

## Try it yourself

Change the value with `DEMO_PORT=9090` and run `bash -c 'echo "Port: $DEMO_PORT"'` again. The variable is already exported, so the output should be `Port: 9090`.

<details class="it-lesson-extra">
<summary>Give a single command a different value</summary>

## Give one command a different value

Reset the value from the first example before trying this extension.

```bash
export DEMO_PORT=8080
DEMO_PORT=9090 bash -c 'printf "%s\n" "$DEMO_PORT"'
printf '%s\n' "$DEMO_PORT"
```

You get `9090`, then `8080`. The assignment before `bash` changes the environment of that invocation. A process that is already running will keep its settings until it reloads them or starts again with a new environment.

<figure class="article-figure">
  <img src="/it-assets/images/linux/env-override-en.avif" alt="The assignment before the command gives the new Bash 9090, while the original shell retains 8080." width="760" height="440" loading="lazy" decoding="async">
  <figcaption>The two branches show the value of the same variable in different processes.</figcaption>
</figure>

## How Bash finds a program

`PATH` is a list of directories separated by colons. When you type an external command name without a `/`, Bash searches those directories for an executable with that name. `command -v curl` shows what would run, and `printf '%s\n' "$PATH"` displays the search list. A `.env` file needs a tool or application to load it before its values are available.

Use dummy values in practice. Keep passwords and tokens out of commands recorded in shell history and out of logs.

## Quotes and the equals sign

Bash assignments have no spaces around `=`. If you write `DEMO_MODE = test`, the shell tries to run `DEMO_MODE` as a command with `=` and `test` as arguments. If the value itself contains a space, quote it.

```bash
DEMO_LABEL='development server'
export DEMO_LABEL
bash -c 'printf "[%s]\n" "$DEMO_LABEL"'
unset DEMO_LABEL
bash -c 'printf "[%s]\n" "$DEMO_LABEL"'
```

You’ll see `[development server]`, then `[]`. Quoting `"$DEMO_LABEL"` passes the value as one argument. `unset` removes the variable from the current shell and from the environment of future child processes.

## Why two terminals can have different values

Two terminal windows usually run separate shells. If you `export DEMO_PORT=8080` in one, the other window won’t acquire that update. An export in an interactive SSH session likewise applies to that remote shell and its descendants. A systemd-managed service starts through the service manager with its own configured settings. If it sees a different port, inspect how the service is launched as well as what `echo` prints in your terminal.

## Practice: set a fallback value

```bash
unset DEMO_PORT
bash -c 'printf "%s\n" "${DEMO_PORT:-8000}"'
DEMO_PORT=9000 bash -c 'printf "%s\n" "${DEMO_PORT:-8000}"'
```

You’ll get `8000` and `9000`. `${DEMO_PORT:-8000}` uses the fallback when the variable is missing or empty. Check the second case by putting an empty assignment, `DEMO_PORT=`, before `bash`. The command prints `8000` again. This form is useful for a setting that may be omitted, such as a port in a practice script.

</details>

[Bash manual on the environment](https://www.gnu.org/software/bash/manual/html_node/Environment.html) · [Next: processes and PIDs](/en/category/it-tech/articles/linux-command-line-basics/processes)
