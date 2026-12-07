# Environment Variables: Passing Settings to a Program

A shell variable stores a value in your current Bash session. The **environment** is a set of name–value pairs that the shell passes to a program it starts. A server, for example, might read `PORT` from its environment at startup. The same program can receive different settings on different runs.

## What a child Bash can see

```bash
unset DEMO_PORT
DEMO_PORT=8080
printf '%s\n' "$DEMO_PORT"
bash -c 'printf "%s\n" "$DEMO_PORT"'
export DEMO_PORT
bash -c 'printf "%s\n" "$DEMO_PORT"'
```

The first `printf` prints `8080`, the next prints a blank line, and the last prints `8080` again. `bash -c` launches another Bash and runs the command you supply. The single quotes leave `$DEMO_PORT` for the child shell to expand. Before `export`, the child doesn’t receive the value. After `export`, newly launched programs can read it.

## Give one command a different value

```bash
DEMO_PORT=9090 bash -c 'printf "%s\n" "$DEMO_PORT"'
printf '%s\n' "$DEMO_PORT"
```

You get `9090`, then `8080`. The assignment before `bash` changes the environment of that invocation. A process that is already running will keep its settings until it reloads them or starts again with a new environment.

## How Bash finds a program

`PATH` is a list of directories separated by colons. When you type an external command name without a `/`, Bash searches those directories for an executable with that name. `command -v curl` shows what would run, and `printf '%s\n' "$PATH"` displays the search list. A `.env` file needs a tool or application to load it before its values are available.

Use dummy values in practice. Keep passwords and tokens out of commands recorded in shell history and out of logs.

[Bash manual on the environment](https://www.gnu.org/software/bash/manual/html_node/Environment.html) · [Next: processes and PIDs](/en/category/it-tech/articles/linux-command-line-basics/processes)
