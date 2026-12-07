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

<figure class="article-figure">
  <img src="/it-assets/images/linux/grep-filter-en.avif" alt="grep reads three log lines. Only line 2 matches ERROR, so grep returns that line with its number." width="760" height="440" loading="lazy" decoding="async">
  <figcaption>grep -nF keeps all of line 2. ERROR determines which line passes the filter.</figcaption>
</figure>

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

## Find the surrounding context

An `ERROR` line often shows the symptom, while nearby lines tell you what happened just before. Use `-B` for lines before a match and `-A` for lines after it. The numbers tell grep how many lines to include on each side.

```bash
grep -n -B 1 -A 1 -F 'ERROR' logs/app.log
grep -nFv 'INFO' logs/app.log
grep -ncF 'INFO' logs/app.log
```

The first command shows the startup, error, and retry. The second keeps just the `ERROR` line, because `-v` selects lines without a match. The third prints `2`. `-c` counts matching lines, even if a phrase appears several times on one line.

<figure class="article-figure">
  <img src="/it-assets/images/linux/grep-context-en.avif" alt="grep finds ERROR on line 3. -B 1 adds line 2, which contains a disk usage warning." width="760" height="440" loading="lazy" decoding="async">
  <figcaption>Only ERROR matches the pattern. WARN appears because of -B 1. You’ll create this log in the final exercise.</figcaption>
</figure>

## Why a dot matches more than you expect

Try `printf '%s\n' '10.0.0.1' '10x0x0x1' | grep '10.0.0.1'`. Both lines appear because a `.` in a regular expression matches any one character. Repeat with `grep -F '10.0.0.1'`. Now only the exact address matches. Single quotes protect the pattern from the shell’s parsing. The mode selected in `grep` determines what the dot means.

## Practice: find events across several files

```bash
printf '%s\n' 'INFO ready' 'WARN disk usage high' 'ERROR write failed' > logs/worker.log
grep -rnF 'ERROR' logs
grep -n -B 1 -F 'ERROR' logs/worker.log
```

The recursive search finds one error in `app.log` and one in `worker.log`. The last command shows that the write error in `worker.log` follows a disk warning. That’s a reason to check available space. Two neighboring entries alone do not establish which event caused the failure.

[GNU grep manual](https://www.gnu.org/software/grep/manual/grep.html) · [Next: make HTTP requests with curl](/en/category/it-tech/articles/linux-command-line-basics/curl)
