# Your First Command in the Linux Terminal

A terminal is the window where you type commands. **Bash** is a program that reads and runs them. Open a terminal on Linux. If you’re using a different shell, type `bash` and press Enter. Run one line at a time in the exercises.

## Find out where you are

```bash
pwd
```

This prints the path to your current folder, for example `/home/alex`. Your name after `/home/` may be different. Now run `ls`. This lists the files and folders at that location. An empty folder produces an empty list.

## Give the command a more specific job

```bash
ls -l /tmp
```

`ls` means list the contents. `-l` asks for details. `/tmp` tells the command which folder to list. Leave off `/tmp` and it lists the current folder. The diagram breaks down that same line.

<figure class="article-figure">
  <img src="/it-assets/images/linux/command-parts-en.avif" alt="Bash separates ls -l /tmp into the command ls, the option -l, and the argument /tmp." width="760" height="440" loading="lazy" decoding="async">
  <figcaption>Replace /tmp with /home to list a different directory. The -l option still requests a detailed listing.</figcaption>
</figure>

## Check your understanding

Compare `ls /tmp` and `ls -l /tmp`. The names come from the same folder. The detailed view adds information beside the names. Then run `pwd` again. Your current folder is still the same because `ls` only lists its contents.

<details class="it-lesson-extra">
<summary>When a command fails: messages and exit codes</summary>

## Output, errors, and exit status

```bash
true
printf '%s\n' "$?"
false
printf '%s\n' "$?"
```

You’ll see `0`, then `1`. The `true` and `false` commands themselves print nothing. Bash stores the previous command’s exit status in `$?`. Zero usually means success, and other values depend on the command. Read `$?` right away because the next command replaces it. Programs typically write error messages to a separate stream, **stderr**. Regular output goes to **stdout**. Both appear in the terminal by default.

Try `sleep 15`. The prompt stays away while the command runs. Press Ctrl+C to interrupt the wait and get the prompt back.

Trigger an error deliberately inside a new temporary directory. The `>` redirection saves regular output, and `2>` saves error messages. Capture the status right after `ls`, before the inspection commands replace it.

```bash
lab=$(mktemp -d)
ls "$lab/missing" > "$lab/stdout.log" 2> "$lab/stderr.log"
status=$?
wc -c < "$lab/stdout.log"
cat "$lab/stderr.log"
printf '%s\n' "$status"
```

<figure class="article-figure">
  <img src="/it-assets/images/linux/output-streams-en.avif" alt="For the missing path under $lab, ls leaves stdout empty, writes a message to stderr, and returns an exit status to the shell." width="760" height="440" loading="lazy" decoding="async">
  <figcaption>stdout.log has zero bytes. stderr.log contains the missing-path message. GNU ls returns status 2.</figcaption>
</figure>

## Why Bash sometimes waits for another line

Type `printf '%s\n' 'Hello` and press Enter. Bash shows a continuation prompt, usually `>`. It sees an opening quote and is waiting for the rest of the input, so `printf` has yet to run. Press Ctrl+C to cancel the unfinished command. This also helps if you accidentally paste only part of a multiline command.

A prompt such as `alex@laptop:~$` typically shows the account name before `@`, the computer name after it, and `~` for your home directory. That’s useful when several terminals are open. Prompts are customizable, so use `pwd` to verify the current directory and `hostname` to check the machine.

## Work out who is reporting the error

```bash
command -v curl
command -v no-such-training-command
printf '%s\n' "$?"
ls /no-such-training-directory
printf '%s\n' "$?"
```

The first line shows what Bash would invoke for `curl` if it’s installed. For the invented name, `command -v` normally prints nothing and exits with `1`. In the last case, `ls` was found and ran, but couldn’t read the specified directory. It prints an explanation and returns a nonzero status. If you enter the invented name as a command, Bash reports `command not found` and normally returns `127`. These clues lead to different questions: “Is the command installed?” and “Did I give it the right path?”

</details>

[Bash manual on exit status](https://www.gnu.org/software/bash/manual/html_node/Exit-Status.html) · [Next: navigate directories and read paths](/en/category/it-tech/articles/linux-command-line-basics/navigation)
