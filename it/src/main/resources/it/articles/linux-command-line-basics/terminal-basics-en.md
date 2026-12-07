# The Terminal, Bash, and Your First Command

A terminal is the window where you type commands and see what they return. A **shell** reads those commands and decides what to run. Bash is one shell. Open a terminal on Linux and type `bash` to follow the examples in this course. Type `exit` to return to your previous shell.

## How to read a command

The line where the terminal waits for input is the prompt. Examples often show it as `$`. Copy only what follows the prompt. The command `ls -l /tmp` has three parts:

- `ls` is the command name. It lists the contents of a directory.
- `-l` is an option. It asks for a detailed listing.
- `/tmp` is an argument. It tells the command which directory to list.

Run one line at a time. The lines under “Example output” are what the program prints.

```bash
printf '%s\n' 'Hello, Linux'
pwd
```

Example output:

```text
Hello, Linux
/home/alex
```

`printf` prints the text you give it. `%s` inserts a string and `\n` ends the line. `pwd` prints the current directory, so the second line will look different on your machine. The quotes around `'Hello, Linux'` keep the words and the space together as one argument.

Bash finds the command name and passes two arguments to the program. The `ls` program interprets `-l` as its own option.

<figure class="article-figure">
  <img src="/it-assets/images/linux/command-parts-en.avif" alt="Bash separates ls -l /tmp into the command ls, the option -l, and the argument /tmp." width="760" height="440" loading="lazy" decoding="async">
  <figcaption>Replace /tmp with /home to list a different directory. The -l option still requests a detailed listing.</figcaption>
</figure>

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

## Practice: predict what Enter will do

Compare `printf '[%s]\n' one two` with `printf '[%s]\n' 'one two'`. The first prints two lines, `[one]` and `[two]`. The second prints one line, `[one two]`. Then run `pwd` and check `$?`. The path appears in regular output and status `0` confirms success. You’ve now checked how the shell divided the input, what the program printed, and how the command ended.

[Bash manual on exit status](https://www.gnu.org/software/bash/manual/html_node/Exit-Status.html) · [Next: navigate directories and read paths](/en/category/it-tech/articles/linux-command-line-basics/navigation)
