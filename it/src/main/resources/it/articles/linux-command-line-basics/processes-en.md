# Find and stop a process

When you run a command, Linux can start a process for it. Each running process has a number, called a process ID or PID. You’ll find the PID of a command that simply waits for two minutes.

## Start a command in the background

Open a separate Bash terminal for this exercise.

```bash
sleep 120 &
jobs -l
```

`sleep 120` waits for 120 seconds. The `&` runs it in the background so your terminal can take more commands right away. `jobs -l` lists background jobs in this Bash session. A line might read `[1]+ 2410 Running sleep 120 &`. Here `1` is the Bash job number and `2410` is an example of a Linux PID. Yours will be different.

<figure class="article-figure">
  <img src="/it-assets/images/linux/process-spawn-en.avif" alt="After sleep 120 &amp;, Bash returns the prompt while sleep continues on a separate timeline." width="760" height="440" loading="lazy" decoding="async">
  <figcaption>You can keep entering commands along the upper line while sleep waits for 120 seconds along the lower line.</figcaption>
</figure>

## Bring it to the foreground

Enter `fg %1`, using your own job number if it differs from `1`. Bash now waits for `sleep` to finish. Press **Ctrl+C** to interrupt it. If two minutes have already passed, the job will have finished on its own.

## Try it yourself

Run `jobs -l` again. You’ll no longer see `sleep 120` running. Start it again and compare the PID: this is a new process with its own number.

<details class="it-lesson-extra">
<summary>Stop one of two processes with the same name</summary>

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

After signaling the second job, run `wait "$long_pid"` to finish the exercise.

</details>

[ps reference](https://man7.org/linux/man-pages/man1/ps.1.html) · [Bash manual on job control](https://www.gnu.org/software/bash/manual/html_node/Job-Control-Builtins.html) · [Next: addresses and ports](/en/category/it-tech/articles/linux-command-line-basics/ports)
