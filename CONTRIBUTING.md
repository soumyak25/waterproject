# Contributing to Penguin's Polar Parlor

Welcome! This guide walks you through making a change, step by step, with the exact commands to type. You don't need to understand git deeply. Just follow the recipe.

> **First time?** Do the setup in the [README](README.md#running-the-game-on-your-computer) first (install tools, log in, clone, run the game).

---

## The big picture

```
 main branch  ──●──────────────●────────────●──▶   (the "official" version everyone shares)
                 \            /
 your branch      ●──●──●───●      ← you work here, then ask to merge it back
                 commits     pull request
```

1. **Never work directly on `main`.** `main` is the shared, working version of the game.
2. For every issue, you make your own **branch**: a private copy where you can experiment safely.
3. You save your work in **commits** (snapshots with a message).
4. You **push** the branch to GitHub and open a **pull request (PR)**: "please review my change and merge it into `main`".
5. A teammate reviews it, and once approved, it gets **merged**. 🎉

---

## The recipe (do this for every issue)

All commands are typed in a terminal **inside the project folder**. The easiest way: in VS Code, click **Terminal → New Terminal**. It opens in the right folder automatically.

### 1. Pick an issue

Go to the [Issues tab](https://github.com/soumyak25/waterproject/issues), pick one, and click **Assignees → assign yourself** (on the right side of the issue page). Note the issue **number** (e.g. `#7`) and read the whole issue, especially **Done when** and **Hints**.

### 2. Get the latest code

Switch to `main` and download everyone else's latest changes:

```bash
git checkout main
```

```bash
git pull
```

### 3. Create your branch

Name it `issue-NUMBER-short-description`, all lowercase, words joined with dashes. For issue #7 about arrow-key movement:

```bash
git checkout -b issue-7-arrow-key-movement
```

`checkout -b` means "create a new branch and switch to it". You only use `-b` when *creating* a branch.

### 4. Make your changes

Edit the files listed in the issue. Save often, and keep the game open with Live Server so you see the result instantly. Check the browser console (`F12` → **Console**) for red errors.

### 5. See what you changed

```bash
git status
```

This lists the files you changed (in red = not yet staged). To see the exact lines you changed:

```bash
git diff
```

(Press `q` to exit the diff view.)

### 6. Commit (save a snapshot)

First **stage** the files you want to include. List each file you changed:

```bash
git add src/scenes/SkateScene.js
```

Then commit with a short message describing *what* you did:

```bash
git commit -m "Move penguin with arrow keys"
```

You can commit as many times as you like while working. Small commits are good!

### 7. Push your branch to GitHub

The **first time** you push a new branch:

```bash
git push -u origin issue-7-arrow-key-movement
```

After that, on the same branch, just:

```bash
git push
```

### 8. Open a pull request

1. Go to the repo on GitHub: <https://github.com/soumyak25/waterproject>
2. You'll see a yellow banner: **"issue-7-arrow-key-movement had recent pushes"**. Click **Compare & pull request**.
   (No banner? Click the **Pull requests** tab → **New pull request**, set **compare:** to your branch.)
3. Fill in the template that appears. In the description, write `Closes #7` (your issue number). This links the PR to the issue and closes the issue automatically when merged.
4. If your change is visual, drag a screenshot or GIF into the description box.
5. Click **Create pull request**.

### 9. Ask for review

On the right side of your PR, click **Reviewers** and pick a teammate. Then post the PR link in the team chat.

If the reviewer asks for changes: make them on the **same branch**, then `git add`, `git commit`, `git push` again. The PR updates automatically. No need to open a new one.

### 10. After it's merged

Go back to `main` and get the merged code, so you're ready for the next issue:

```bash
git checkout main
```

```bash
git pull
```

Then start again at step 1 with a new issue (and a new branch!).

---

## Reviewing someone else's PR

Reviewing is a great way to learn. When you're asked to review:

1. Open the PR on GitHub and click the **Files changed** tab to read the code.
2. Try it yourself (replace the branch name with theirs):

   ```bash
   git fetch
   ```

   ```bash
   git checkout issue-7-arrow-key-movement
   ```

   Open the game with Live Server and check every item in the issue's **Done when** list.
3. Leave kind, specific comments. Click the `+` next to a line to comment on it.
4. Click **Review changes** → **Approve** (or **Request changes** with an explanation).
5. Go back to your own work with `git checkout main` (or your own branch name).

---

## Common mistakes

**"I made changes on `main` by accident!"**
If you haven't committed yet, just create a branch now. Your changes come with you:

```bash
git checkout -b issue-7-arrow-key-movement
```

If you already committed on `main`, ask for help before pushing. It's fixable!

**`fatal: not a git repository`**
Your terminal is in the wrong folder. In VS Code use **Terminal → New Terminal** with the `waterproject` folder open. Or run `cd ~/waterproject`.

**`error: failed to push some refs` / `Updates were rejected`**
Someone else pushed to this branch, or you're trying to push to `main`. Make sure you're on your own branch (`git branch` shows it with a `*`), then run `git pull` and `git push` again.

**`Your local changes would be overwritten by checkout`**
You have unsaved (uncommitted) work, and git won't switch branches and lose it. Commit it first (steps 6), then switch.

**`Permission denied` or `403` when pushing**
Either you haven't logged in (run `gh auth login` and `gh auth setup-git` from the README), or you haven't been added to the repo yet. Ask the team lead to add you as a collaborator, then accept the email invite.

**A scary text editor opened (Vim) and I can't get out!**
You ran `git commit` without `-m "message"`. Type `:wq` and press Enter to save and quit. Next time use `git commit -m "your message"`.

**`CONFLICT (content): Merge conflict in …`**
You and someone else changed the same lines. Don't panic. VS Code highlights the conflict with **Accept Current / Accept Incoming / Accept Both** buttons. Pick the right one, save, then `git add` the file and `git commit`. If unsure, ask a teammate to pair with you.

**The game shows a blank screen after my change**
Open the browser console (`F12` → **Console**). The red error tells you the file and line. Common causes: a typo, a missing `)` or `}`, or a new `.js` file you forgot to add to `index.html`.

**I forgot to make a new branch and kept working on my old one**
Commit your work, then create the new branch from where you are. Or ask for help: it's an easy fix with a teammate.

---

## Good habits

- One issue = one branch = one pull request. Keep PRs small.
- Only edit the files the issue lists. If you need to change another file (especially `src/state.js` or `index.html`), mention it in your PR so others know.
- Run the game and click through the **full loop** before opening a PR.
- Commit messages: start with a verb, describe *what* changed. `"Add ingredient buttons"`, not `"stuff"` or `"fixed it"`.
- Ask questions early. Being stuck for an hour helps nobody.
