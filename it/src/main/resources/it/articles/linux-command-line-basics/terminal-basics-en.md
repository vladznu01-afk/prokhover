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

## Output, errors, and exit status

```bash
true
printf '%s\n' "$?"
false
printf '%s\n' "$?"
```

You’ll see `0`, then `1`. The `true` and `false` commands themselves print nothing. Bash stores the previous command’s exit status in `$?`. Zero usually means success, and other values depend on the command. Read `$?` right away because the next command replaces it. Programs typically write error messages to a separate stream, **stderr**. Regular output goes to **stdout**. Both appear in the terminal by default.

Try `sleep 15`. The prompt stays away while the command runs. Press Ctrl+C to interrupt the wait and get the prompt back.

[Bash manual on exit status](https://www.gnu.org/software/bash/manual/html_node/Exit-Status.html) · [Next: navigate directories and read paths](/en/category/it-tech/articles/linux-command-line-basics/navigation)
