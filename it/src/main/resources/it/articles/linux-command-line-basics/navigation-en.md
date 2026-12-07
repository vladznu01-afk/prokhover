# Paths and Directories in Linux

When a path doesn’t start with `/`, a command normally looks it up from the **current directory**. The same command can work in one directory and report a missing file in another. Use `pwd` to see where you are and `ls` to see what’s there.

## Walk through a directory tree

```bash
lab=$(mktemp -d)
mkdir -p "$lab/service/logs"
cd "$lab"
ls
cd service
pwd
ls -a
cd logs
cd ..
pwd
```

`mktemp -d` makes a fresh temporary directory. The `$(...)` expression captures its path in the variable `lab`. Quotes keep the path together as one argument. The first `ls` prints `service`. The first `pwd` shows a path ending in `/service`. The `-a` option includes names that start with a dot. Among them are `.`, the current directory, and `..`, its parent. After `cd logs`, `cd ..` takes you back to `service`, which the second `pwd` confirms.

## Two paths to the same directory

While in `service`, run:

```bash
ls logs
ls "$lab/service/logs"
```

Both commands look in the same empty directory. In the first command, `logs` is a **relative path**. Bash passes it to the program, which looks under the current directory. The second command gets an **absolute path**: `lab` starts with `/`, the filesystem root. That path works from any directory. `cd ~` takes you to your home directory and `cd -` takes you to your previous working directory. You can combine `ls` options: `ls -lah` lists details and hidden names, with sizes shown in readable units.

Try `cd "$lab"; ls logs`. There’s no `logs` at that level. Find it at `service/logs` and check where you are with `pwd`.

[GNU manual on `ls`](https://www.gnu.org/software/coreutils/manual/html_node/ls-invocation.html) · [Next: create and copy files](/en/category/it-tech/articles/linux-command-line-basics/file-operations)
