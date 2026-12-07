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

<figure class="article-figure">
  <img src="/it-assets/images/linux/process-spawn-en.avif" alt="After sleep 120 &amp;, Bash returns the prompt while sleep continues on a separate timeline." width="760" height="440" loading="lazy" decoding="async">
  <figcaption>You can keep entering commands along the upper line while sleep waits for 120 seconds along the lower line.</figcaption>
</figure>

## Stop the practice process

```bash
kill -TERM "$demo_pid"
wait "$demo_pid"
ps -p "$demo_pid" -o pid,args
```

`kill` sends a signal. `TERM` asks the process to shut down. A program can handle it and close files before exiting. `wait` waits for your child process to finish. Bash may print a termination message, and the final `ps` shows its header with no process row. If the PID is already gone, `sleep` finished on its own. For a service managed by a service manager, identify the service and use its regular stop command. A PID can later be assigned to a different process.

## When several processes have the same name

Suppose two instances of a program are running. The command name alone can’t tell you which one belongs to your task. Check the arguments and elapsed time. Start two processes of your own for practice:

```bash
sleep 90 &
short_pid=$!
sleep 120 &
long_pid=$!
ps -p "$short_pid,$long_pid" -o pid,ppid,etime,args
```

The result has two rows, one ending in `sleep 90` and the other in `sleep 120`. Their PIDs differ. Their PPID is usually the same, because one Bash launched both programs. `jobs -l` in that terminal shows the shell’s background jobs and their IDs. The job list in a new terminal is different, although `ps` can still look up a running process by its saved PID.

## Sending a signal and finishing are separate events

A successful `kill -TERM` means the signal was delivered. A process may need time to finish. A server, for example, might complete current requests and close its log. The delay is usually imperceptible with `sleep`. Use `wait` with your own child processes to wait for the outcome. After signal termination, its exit status is normally nonzero.

## Practice: stop just one process

Run `kill -TERM "$short_pid"`, then `wait "$short_pid"`. Repeat the `ps` command from the example. Only `sleep 120` should remain if it hasn’t run out of time. Finish by stopping it with `kill -TERM "$long_pid"`. The habit to keep is to verify the PID and command before acting and check the result afterward.

<figure class="article-figure">
  <img src="/it-assets/images/linux/process-signal-en.avif" alt="Before TERM, ps shows PIDs 2410 and 2411. After signaling 2410, PID 2411 keeps running." width="760" height="440" loading="lazy" decoding="async">
  <figcaption>The diagram uses example PIDs. The exercise uses short_pid, then ps shows which process remains.</figcaption>
</figure>

[ps reference](https://man7.org/linux/man-pages/man1/ps.1.html) · [Bash manual on job control](https://www.gnu.org/software/bash/manual/html_node/Job-Control-Builtins.html) · [Next: addresses and ports](/en/category/it-tech/articles/linux-command-line-basics/ports)
