# Creating, Copying, and Removing Files

Suppose you want to keep an original settings file before changing it. `cp` makes a copy, `mv` moves or renames a file, and `rm` removes its name. All the paths in this exercise are inside a new temporary directory.

## Create a file and read it back

```bash
lab=$(mktemp -d)
cd "$lab"
mkdir -p config backup
touch config/app.env
printf '%s\n' 'PORT=8080' > config/app.env
cat config/app.env
```

`mkdir -p` creates directories and any missing parents. `touch` creates an empty file if it doesn’t exist, or updates timestamps if it does. `>` is a shell redirection: it opens the file for writing and clears existing content. It can also create the file, so `touch` in this example is optional. `cat` prints the content, `PORT=8080`.

## Make a copy and change just the original

```bash
cp -i config/app.env backup/app.env
printf '%s\n' 'PORT=9090' > config/app.env
cat config/app.env backup/app.env
mv -i backup/app.env backup/app.env.saved
ls backup
```

`cat` prints `PORT=9090` and then `PORT=8080`, in the order you passed the files. After `mv`, `backup` contains `app.env.saved`. The `-i` option makes `cp` and `mv` ask before overwriting a destination file. If you give either command an existing directory as the destination, it uses the original filename inside that directory.

<figure class="article-figure">
  <img src="/it-assets/images/linux/file-copy-en.avif" alt="cp creates backup/app.env with 8080. A later write changes the original to 9090, while the copy retains 8080." width="760" height="440" loading="lazy" decoding="async">
  <figcaption>Compare the lower files after the write. The backup still contains the original value.</figcaption>
</figure>

## Remove the practice copy

```bash
pwd
ls -l backup/app.env.saved
rm -i backup/app.env.saved
ls backup
```

`rm -i` asks whether to remove the file. If you confirm, `ls backup` prints nothing. The original `config/app.env` is still there. `rm` normally bypasses the trash, so check the working directory and exact filename before deleting.

## Replace a file or append to it

Suppose you’re keeping a change log. Every time you use `>`, Bash opens the file and truncates it. `>>` keeps the existing lines and writes the new ones at the end.

```bash
printf '%s\n' 'created config' > changes.log
printf '%s\n' 'changed port' >> changes.log
cat changes.log
```

You get two lines in the order they were written. Replace `>>` with `>` in the second command and only `changed port` remains. Bash sets up the redirection before running `printf`. If the destination directory is missing, the error appears before the program can write anything. That’s why the exercise starts with `mkdir -p`.

<figure class="article-figure">
  <img src="/it-assets/images/linux/append-or-replace-en.avif" alt="Starting with created config, &gt; leaves only changed port, while &gt;&gt; preserves both lines." width="760" height="440" loading="lazy" decoding="async">
  <figcaption>Both branches start from the same file contents. The chosen operator determines the result.</figcaption>
</figure>

## Copy a whole directory

```bash
cp -R config config-copy
ls config-copy
cat config-copy/app.env
```

On the first run, `cp -R` creates `config-copy` and copies `app.env` into it. The copy contains `PORT=9090`. If you repeat the command once `config-copy` exists, a copy of the entire `config` directory goes inside it. Before copying, ask whether the second argument is already a directory or is the name you intend to create.

## Practice: restore a setting

Make another copy of the configuration as `config/app.env.bak`, write `PORT=7070` to the original, and confirm the backup still contains `PORT=9090`. Restore the original value with `cp -i config/app.env.bak config/app.env`. `-i` prompts before overwriting. After you confirm, `cat config/app.env` should print `PORT=9090`. If it still says `PORT=7070`, check the order of the source and destination and what you entered at the prompt.

[GNU manual on basic file operations](https://www.gnu.org/software/coreutils/manual/html_node/Basic-operations.html) · [Next: find lines with grep](/en/category/it-tech/articles/linux-command-line-basics/grep-search)
