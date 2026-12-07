# Linux Processes: Finding and Stopping a Program

A command can create a **process**, a running instance of a program. If two people start `sleep`, each gets a separate process. The kernel assigns each a numeric **process ID**, or PID. You can use it to inspect a particular process and send a signal to it.

## Start a process and find it

```bash
sleep 120 &
demo_pid=$!
ps -p "$demo_pid" -o pid,ppid,stat,etime,args
```

`&` starts the command in the background, so Bash returns the prompt immediately. `$!` holds the PID of the latest background job. In `ps`, `-p` selects that PID and `-o` sets the columns. Example output:

```text
    PID    PPID STAT     ELAPSED COMMAND
   2410    2053 S          00:01 sleep 120
```

`PPID` is the parent’s PID, here your shell. `S` means the process is sleeping, or waiting for an event. `ELAPSED` shows the time since launch, and `COMMAND` shows the command and its arguments. The IDs and time will vary.

`ps` takes a snapshot. To watch CPU or memory use change, open `top`, then press `q` to leave. Low CPU use is normal for `sleep`.

## Stop the practice process

```bash
kill -TERM "$demo_pid"
wait "$demo_pid"
ps -p "$demo_pid" -o pid,args
```

`kill` sends a signal. `TERM` asks the process to shut down. A program can handle it and close files before exiting. `wait` waits for your child process to finish. Bash may print a termination message, and the final `ps` shows its header with no process row. If the PID is already gone, `sleep` finished on its own. For a service managed by a service manager, identify the service and use its regular stop command. A PID can later be assigned to a different process.

[ps reference](https://man7.org/linux/man-pages/man1/ps.1.html) · [Bash manual on job control](https://www.gnu.org/software/bash/manual/html_node/Job-Control-Builtins.html) · [Next: addresses and ports](/en/category/it-tech/articles/linux-command-line-basics/ports)
