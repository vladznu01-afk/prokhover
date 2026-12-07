# How to Move Between Folders in Linux

The terminal always has a current folder. `pwd` shows where you are, `ls` shows what’s there, and `cd` takes you to another folder.

## Make a place to practice

```bash
cd ~
mkdir -p linux-practice
cd linux-practice
mkdir -p service
cd service
mkdir -p logs
pwd
```

`cd ~` takes you home. `mkdir` makes a folder, and `cd` moves you into it. By the last line, the path should end in `linux-practice/service`.

## Go down one level and come back up

```bash
cd logs
pwd
cd ..
pwd
```

The first path ends in `/service/logs`. The second ends in `/service`. `..` means the folder one level above. On the diagram, `$lab` stands for your `linux-practice` folder. You can follow the diagram without typing `$lab` yet.

<figure class="article-figure">
  <img src="/it-assets/images/linux/directory-tree-en.avif" alt="The service directory is inside $lab. From service, cd logs descends into logs and cd .. goes back up." width="760" height="440" loading="lazy" decoding="async">
  <figcaption>The cd .. arrow leads to the parent, no matter how you entered logs. You’ll create release notes later.</figcaption>
</figure>

## Check your understanding

In `service`, run `ls`. You’ll see `logs`. Now run `cd ..` and `ls` again. You’ll see `service` because you’re looking from one level up.

<details class="it-lesson-extra">
<summary>Read full paths and folder names with spaces</summary>

## Two paths to the same directory

The first line saves the full path to the practice folder under the name `lab`.

```bash
lab="$HOME/linux-practice"
cd "$lab/service"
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
mkdir -p 'release notes'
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

</details>

[GNU manual on `ls`](https://www.gnu.org/software/coreutils/manual/html_node/ls-invocation.html) · [Next: create and copy files](/en/category/it-tech/articles/linux-command-line-basics/file-operations)
