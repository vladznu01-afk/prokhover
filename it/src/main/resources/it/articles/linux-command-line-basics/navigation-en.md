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

<figure class="article-figure">
  <img src="/it-assets/images/linux/directory-tree-en.avif" alt="The service directory is inside $lab. From service, cd logs descends into logs and cd .. goes back up." width="760" height="440" loading="lazy" decoding="async">
  <figcaption>The cd .. arrow leads to the parent, no matter how you entered logs. You’ll create release notes later.</figcaption>
</figure>

## Two paths to the same directory

While in `service`, run:

```bash
ls logs
ls "$lab/service/logs"
```

Both commands look in the same empty directory. In the first command, `logs` is a **relative path**. Bash passes it to the program, which looks under the current directory. The second command gets an **absolute path**: `lab` starts with `/`, the filesystem root. That path works from any directory. `cd ~` takes you to your home directory and `cd -` takes you to your previous working directory. You can combine `ls` options: `ls -lah` lists details and hidden names, with sizes shown in readable units.

Try `cd "$lab"; ls logs`. There’s no `logs` at that level. Find it at `service/logs` and check where you are with `pwd`.

<figure class="article-figure">
  <img src="/it-assets/images/linux/path-resolution-en.avif" alt="ls logs starts from service, while ls $lab/service/logs receives a path starting at the root. Both reach the same directory." width="760" height="440" loading="lazy" decoding="async">
  <figcaption>From another working directory, logs may refer to a different location. The absolute path still points to the practice directory.</figcaption>
</figure>

## Why a space can change a path

In the same practice directory, create a folder whose name contains a space. The shell splits unquoted arguments at spaces before handing them to the command.

```bash
cd "$lab"
mkdir 'release notes'
cd 'release notes'
pwd
cd ..
ls -ld 'release notes'
```

Without quotes, `cd release notes` would receive two arguments and report an error. `ls -ld` shows details about the directory itself. Leave off `-d` to list what’s inside. This matters when you’re checking whether a directory exists and what its permissions are.

## How to read a detailed listing

A line such as `drwxr-xr-x 2 alex alex 4096 Dec 7 12:00 logs` starts with `d`, which identifies a directory. The remaining characters in that first field describe permissions. Then come the link count, owner, group, size, modification time and name. The size in a directory’s row describes the directory as a filesystem object. The total size of its files is a separate measurement. For navigation, start with the first character and the last field.

When Linux says `No such file or directory`, verify one component at a time. Start with `pwd` and `ls -a`. `Logs` and `logs` are different names on a typical Linux filesystem. If the path starts with `/`, the first directory is looked up under the root, even if your shell is inside a project.

## Practice: reach a sibling directory

From `"$lab/service/logs"`, run `cd ../..`. The first `..` goes up from `logs` to `service`, and the second takes you back to the practice directory. Try reaching `release notes` from `logs` with one command. The solution is `cd '../../release notes'`. Confirm it with `pwd` and then `ls -a`.

[GNU manual on `ls`](https://www.gnu.org/software/coreutils/manual/html_node/ls-invocation.html) · [Next: create and copy files](/en/category/it-tech/articles/linux-command-line-basics/file-operations)
