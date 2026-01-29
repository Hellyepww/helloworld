# Junior Dev Starter Guide (GitHub + Terminal + Command Line)

This README is written for someone using **GitHub**, the **Terminal**, and the **command line** for the first time.

---

## What you need installed

- **Git** (the version control tool)
- **A code editor** (Cursor / VS Code)
- A **GitHub account**

Check Git is installed:

```bash
git --version
```

If that prints a version number, you’re good.

---

## Key ideas (quick, important)

- **Folder (directory)**: a container for files.
- **Terminal**: a text-based way to run commands.
- **Command line**: the commands you type into the terminal.
- **Git**: tracks changes to your code over time.
- **GitHub**: a website that hosts Git repositories online.
- **Repository (repo)**: a project folder tracked by Git.
- **Commit**: a saved snapshot of your changes, with a message.
- **Branch**: a parallel line of work (e.g., `main`, `feature/login`).
- **Remote**: the “online copy” of your repo (usually on GitHub, named `origin`).

---

## Terminal basics (macOS)

### Where am I?

Print your current folder:

```bash
pwd
```

List files:

```bash
ls
```

List files including hidden ones:

```bash
ls -la
```

### Moving around

Go into a folder:

```bash
cd folder-name
```

Go up one folder:

```bash
cd ..
```

Go to your home folder:

```bash
cd ~
```

Tip: If a path has spaces, wrap it in quotes:

```bash
cd "My Projects"
```

---

## Create a project folder

Make a new folder:

```bash
mkdir my-project
cd my-project
```

Create a file:

```bash
touch README.md
```

---

## Git: the minimum workflow you’ll use daily

### 1) Start tracking a folder with Git

Inside your project folder:

```bash
git init
```

### 2) See what changed

```bash
git status
```

### 3) Stage changes (choose what goes into the next snapshot)

Stage everything:

```bash
git add .
```

Or stage one file:

```bash
git add path/to/file.txt
```

### 4) Commit changes (save a snapshot)

```bash
git commit -m "Explain what you changed"
```

Good commit messages are short and specific:

- `Add README with setup steps`
- `Fix login form validation`
- `Update API error handling`

---

## Connect your project to GitHub

### Option A: You already created the repo on GitHub

1) Create a new repo on GitHub (don’t worry about fancy options yet).
2) In your terminal, in your project folder, connect it:

```bash
git remote add origin <PASTE_YOUR_GITHUB_REPO_URL_HERE>
```

Check it worked:

```bash
git remote -v
```

### Push your code to GitHub

If your default branch is `main`:

```bash
git branch -M main
git push -u origin main
```

After the first push, future pushes are usually just:

```bash
git push
```

---

## Cloning an existing GitHub repo (common for starting a job/project)

Pick a folder where you keep projects, then:

```bash
git clone <GITHUB_REPO_URL>
cd <repo-folder-name>
```

---

## The “save your work” loop (repeat often)

When you’ve finished a small chunk of work:

```bash
git status
git add .
git commit -m "What you changed"
git push
```

---

## Branches (how you work without breaking `main`)

Create and switch to a new branch:

```bash
git switch -c feature/my-change
```

See branches:

```bash
git branch
```

Switch back to `main`:

```bash
git switch main
```

Push your branch to GitHub:

```bash
git push -u origin feature/my-change
```

Then open GitHub and create a **Pull Request (PR)** to merge into `main`.

---

## Pull Requests (PRs) in plain English

A PR is how you say: **“Here are my changes—please review and merge them.”**

Typical PR checklist:

- Your code runs locally
- You wrote/updated tests if needed
- You updated docs if behavior changed
- You kept the PR small enough to review

---

## Undoing mistakes (safe first steps)

### “I want to discard changes in a file”

```bash
git restore path/to/file
```

### “I staged the wrong thing”

Unstage everything (keeps your file edits):

```bash
git restore --staged .
```

### “I committed something, but haven’t pushed yet”

This is more advanced—pause and ask a teammate before rewriting history.
If you’re unsure, do **not** force-push.

---

## Helpful inspection commands

See commit history:

```bash
git log --oneline --decorate --graph --all
```

See what changed (unstaged):

```bash
git diff
```

See what changed (staged):

```bash
git diff --staged
```

---

## Common errors and what they usually mean

- **“permission denied”**: you don’t have access to that file/folder, or you need to fix file permissions.
- **“not a git repository”**: you’re not inside a folder with `.git/` (run `git init` or `cd` into the repo).
- **“failed to push” / “non-fast-forward”**: your local branch is behind the remote; you need to pull/rebase before pushing.

---

## Suggested learning path (1–2 hours total)

- Learn terminal navigation: `pwd`, `ls`, `cd`
- Learn Git basics: `status`, `add`, `commit`
- Learn GitHub basics: `clone`, `push`, PRs

---

## Mini glossary

- **Working tree**: your actual files on disk.
- **Staging area**: the “next commit” set of changes.
- **HEAD**: your current position in git history.
- **Origin**: the default name for your GitHub remote.

