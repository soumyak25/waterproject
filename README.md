# 🐧 Penguin's Polar Parlor

*HackFam: Water Tribe*

A browser game where you play a penguin running a frozen dessert shop on ice.

1. **Take the order.** A customer walks up and tells you what they want.
2. **Build the dessert.** Click ingredients to add them to the cup.
3. **Skate it over.** Deliver the order on ice skates. Watch out for **sea lions** popping out of the ice!
4. **Show off.** Do tricks like a **triple axel** while skating to earn bonus tips.

The game is built with [Phaser 3](https://phaser.io), a JavaScript library for 2D games. No build tools needed: it's plain HTML and JavaScript.

---

## Table of contents

- [Running the game on your computer](#running-the-game-on-your-computer)
- [How the game is organized](#how-the-game-is-organized)
- [How to help](#how-to-help)
- [Learning Phaser](#learning-phaser)
- [Team](#team)

---

## Running the game on your computer

You only need to do steps 1 to 4 **once**. After that, skip to step 5.

### Step 1: Install the tools

Install these three programs (just click through the installers with the default options):

| Tool | What it's for | Download |
|---|---|---|
| **Git** | Downloads the code and tracks your changes | <https://git-scm.com/downloads> (Mac users: see the note below) |
| **VS Code** | The text editor you'll write code in | <https://code.visualstudio.com/> |
| **GitHub CLI** | Lets you log in to GitHub from the terminal | <https://cli.github.com/> |

> **Mac note:** The easiest way to get Git on a Mac is to open the **Terminal** app (press `Cmd + Space`, type `Terminal`, press Enter), type `git --version`, and press Enter. If Git isn't installed, a window pops up offering to install it. Click **Install**.

You also need a free **GitHub account**: <https://github.com/signup>. Send your username to the team lead so they can add you to the repo.

### Step 2: Open a terminal

A **terminal** is a window where you type commands instead of clicking. Each line in the grey boxes below is one command: type it (or copy-paste it), then press **Enter**.

- **Mac:** press `Cmd + Space`, type `Terminal`, press Enter.
- **Windows:** press the Windows key, type `Git Bash`, press Enter. (Git Bash came with Git. Use it instead of "Command Prompt" so the commands below work exactly as written.)

> **Tip:** Don't type the grey box's backticks or anything that isn't inside the box. If a command prints a lot of text, that's normal. If it says `error` or `fatal`, see [CONTRIBUTING.md → Common mistakes](CONTRIBUTING.md#common-mistakes).

### Step 3: Log in to GitHub

```bash
gh auth login
```

Answer the questions with the arrow keys and Enter: choose **GitHub.com**, **HTTPS**, **Yes** (authenticate Git), and **Login with a web browser**. Copy the code it shows you, press Enter, and paste the code into the web page that opens.

Then run this once so `git` uses that login:

```bash
gh auth setup-git
```

### Step 4: Download (clone) the code

This makes a folder called `waterproject` inside your home folder with all the game's code in it:

```bash
cd ~
```

```bash
git clone https://github.com/soumyak25/waterproject.git
```

### Step 5: Open the project in VS Code

1. Open **VS Code**.
2. Click **File → Open Folder…** (Mac: **File → Open…**).
3. Find and select the `waterproject` folder (it's in your home folder), then click **Open**.
4. If VS Code asks "Do you trust the authors of the files in this folder?", click **Yes, I trust the authors**.

You should see `index.html`, `src`, `assets` and the other files in the left sidebar.

### Step 6: Run the game with Live Server

Browsers won't run a game straight from a file on your computer (double-clicking `index.html` shows a blank page). We need a tiny "local web server". The easiest one is a VS Code extension:

1. In VS Code, click the **Extensions** icon in the left bar (it looks like four squares), or press `Ctrl + Shift + X` (Mac: `Cmd + Shift + X`).
2. Search for **Live Server** (by Ritwick Dey) and click **Install**.
3. In the left sidebar, **right-click `index.html`** and choose **Open with Live Server**.

Your browser opens at an address like `http://127.0.0.1:5500` and the game starts. 🎉

Live Server reloads the page **automatically every time you save a file**, so keep it open while you work.

<details>
<summary><b>Alternative: run it from the terminal instead</b></summary>

If you have [Node.js](https://nodejs.org/) installed, open a terminal **inside the project folder** (in VS Code: **Terminal → New Terminal**) and run:

```bash
npx serve
```

Then open the address it prints (usually <http://localhost:3000>) in your browser. Press `Ctrl + C` in the terminal to stop the server.

</details>

### Step 7: Check it works

You should be able to click through every screen in a loop:

**Title → Order → Build → Skate → Results → Order → …**

If you see a blank screen, open the browser's **developer console** to see the error: press `F12` (Mac: `Cmd + Option + J` in Chrome), then click the **Console** tab. Red text means something broke, and it usually tells you the file and line number.

---

## How the game is organized

```
waterproject/
├── index.html              ← the web page; loads Phaser and all our .js files
├── src/
│   ├── main.js             ← game settings (size, physics) and the list of scenes
│   ├── state.js            ← GameState: data shared between scenes (order, cup, score)
│   ├── ui.js               ← helpers: createButton() and createTitle()
│   └── scenes/             ← one file per screen of the game
│       ├── TitleScene.js   ← start screen
│       ├── OrderScene.js   ← customer places an order
│       ├── BuildScene.js   ← build the dessert
│       ├── SkateScene.js   ← skate to the customer, dodge sea lions, do tricks
│       └── ResultsScene.js ← score and tips
├── assets/
│   ├── images/             ← put .png images here
│   └── audio/              ← put .mp3 / .ogg sounds here
├── .github/                ← templates for issues and pull requests
├── CONTRIBUTING.md         ← how to make changes with git (read this next!)
└── README.md               ← you are here
```

### Key ideas

- **Scenes** are screens. Each scene is its own file, so different people can work on different scenes at the same time without stepping on each other. Start by reading the big comment at the top of [`src/scenes/TitleScene.js`](src/scenes/TitleScene.js): it explains how every scene works.
- **`GameState`** (in [`src/state.js`](src/state.js)) is a shared "backpack" of data. OrderScene puts the order in it, BuildScene reads the order and fills the cup, ResultsScene reads the score. Any scene can read or write it.
- **Placeholders:** right now everything is colored rectangles. Real art comes later. Don't wait for art to build features!
- **`TODO` comments** in the code mark where each feature will go. Search for `TODO` in VS Code (`Ctrl + Shift + F`, Mac: `Cmd + Shift + F`) to find them.
- **Adding a new `.js` file?** You must also add a `<script>` tag for it in `index.html`, above `src/main.js`. Otherwise the browser never loads it.

---

## How to help

1. Look at the [Issues tab](https://github.com/soumyak25/waterproject/issues). Start with ones labeled **`good first issue`**, in order of the milestones (Onboarding first).
2. Comment "I'll take this!" on an issue and assign yourself, so nobody else works on it at the same time.
3. Follow **[CONTRIBUTING.md](CONTRIBUTING.md)** step by step to make your change and open a pull request.
4. Stuck for more than 30 minutes? Ask in the team chat or comment on the issue. That's what the team is for!

---

## Learning Phaser

We use **Phaser 3.90**. When googling, add "Phaser 3" to your search: a lot of older tutorials are for Phaser 2 and newer ones are for Phaser 4, and their code is different.

| Resource | Link |
|---|---|
| **Making your first Phaser game** (start here!) | <https://docs.phaser.io/phaser/getting-started/making-your-first-phaser-game> |
| Concepts guide (scenes, input, physics, tweens…) | <https://docs.phaser.io/phaser/concepts/scenes> |
| API reference for Phaser 3.90 (every function) | <https://docs.phaser.io/api-documentation/3.90.0/class/scene> |
| Phaser 3 examples (1,000+ small working demos) | <https://github.com/phaserjs/examples/tree/master/public/src> |
| JavaScript basics (if JS is new to you) | <https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting> |

**How to read an example:** open a `.js` file in the examples link above, read it top to bottom, and copy only the few lines you need into your scene. Every example has the same `preload` / `create` / `update` shape as our scenes.

---

## Team

Add yourself here in your first pull request! Copy the line below and fill it in:

- **Your Name** (`@your-github-username`): *a fun fact about penguins*
- **Aashrita Koyyalamudi** (`@aashritak15`): *male emperor penguins can go up to 115 days without eating*
