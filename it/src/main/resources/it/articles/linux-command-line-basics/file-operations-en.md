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

## Remove the practice copy

```bash
pwd
ls -l backup/app.env.saved
rm -i backup/app.env.saved
ls backup
```

`rm -i` asks whether to remove the file. If you confirm, `ls backup` prints nothing. The original `config/app.env` is still there. `rm` normally bypasses the trash, so check the working directory and exact filename before deleting.

[GNU manual on basic file operations](https://www.gnu.org/software/coreutils/manual/html_node/Basic-operations.html) · [Next: find lines with grep](/en/category/it-tech/articles/linux-command-line-basics/grep-search)
