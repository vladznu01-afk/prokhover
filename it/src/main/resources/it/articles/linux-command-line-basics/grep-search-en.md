# Searching Files with grep

When an application writes hundreds of events to a log, `grep` can find lines containing specific text. This exercise starts with three lines: a successful startup, a connection error, and a retry.

```bash
lab=$(mktemp -d)
cd "$lab"
mkdir logs
printf '%s\n' 'INFO started' 'ERROR database unavailable' 'INFO retry' > logs/app.log
grep -nF 'ERROR' logs/app.log
```

The result is `2:ERROR database unavailable`. `-n` adds the line number and `-F` searches for literal text. Quotes pass the search term as one argument. `grep` prints the whole matching line, so you can see what failed.

## Change what you’re looking for

```bash
grep -nFi 'error database' logs/app.log
grep -rnF 'ERROR' logs
grep -n '^INFO ' logs/app.log
```

- `-i` ignores case. The first command finds the same error even though the query is lowercase.
- `-r` searches through a directory and its subdirectories. The second command prefixes the line number with the filename: `logs/app.log:2:ERROR database unavailable`.
- The third command leaves out `-F`. By default, `grep` interprets a regular expression, a pattern with special characters. `^` means the start of a line, so the command finds the two `INFO` entries.

You can leave out the filename when another command is already printing the lines. In `printf '%s\n' 'INFO ready' 'ERROR failed' | grep -F 'ERROR'`, the pipe `|` sends the regular output of the left-hand command into the right-hand command. The result is one line, `ERROR failed`.

## Tell an empty result from a failure

```bash
grep -F 'TIMEOUT' logs/app.log
printf '%s\n' "$?"
grep -F 'TIMEOUT' logs/missing.log
printf '%s\n' "$?"
```

You get `1`, then `2`. First, the program read the file and found no match. Second, `grep` prints an error because the file is missing. Exit status `0` means that a match was found. To check your understanding, search for `database unavailable` regardless of case and print its line number.

[GNU grep manual](https://www.gnu.org/software/grep/manual/grep.html) · [Next: make HTTP requests with curl](/en/category/it-tech/articles/linux-command-line-basics/curl)
