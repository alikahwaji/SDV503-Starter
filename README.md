# SDV503 Starter Pack: Your Master Guide

Welcome, Student! This repository is your "starter toolkit" for modern software development. It isn't just a project; it's a professional setup designed to help you write high-quality code from day one.

---

## 1. Setup Your Environment

To work like a pro, you need your tools ready. Follow these steps exactly:

### Step 1: Fork and Clone
Since this is your personal playground, you need your own copy!
1. Click the **Fork** button at the top right of this GitHub page.
2. Once you have your own fork, click the green **Code** button and copy the URL.
3. Open a terminal and run `git clone [YOUR_URL]`.

### Step 2: Open in VS Code
1. Open up **Visual Studio Code**.
2. Go to `File > Open Folder...` and select the folder you just cloned.
3. **Important:** Look at the bottom-right corner. If it asks to install "Recommended Extensions", click **Install All**. This sets up your "spell-checker" (ESLint) and "beautifier" (Prettier).

### Step 3: Install the Engines
Open your terminal inside VS Code (press ``Ctrl + ` ``) and type:
```bash
npm install
```
*Tip: This downloads all the logic needed for TypeScript, Linting, and Testing into a folder called `node_modules`. You don't need to touch that folder!*

---

## 2. The Tools of the Trade

This repo uses tools that real software engineers use every day. Here is what they do for you:

### Prettier (The Beautifier)
- **What it does:** Automatically fixes messy indentation and inconsistent quotes.
- **How to use it:** Just **Save your file** (`Ctrl + S`). We've configured VS Code to "Format on Save" automatically.

### ESLint (The Spell-Checker)
- **What it does:** Highlights red squiggly lines under code that might be buggy or "bad practice."
- **How to use it:** Hover your mouse over any red/yellow underline to see the suggestion. It will often offer a "Quick Fix."

### TypeScript (The Guard)
- **What it does:** Prevents you from making "Type Errors" (like trying to add a number to a word).
- **File extension:** Look for `.ts` files. These are your protected source files.

### Vitest (The Judge)
- **What it does:** Automatically runs your code through tests to prove it actually works.
- **How to use it:** Run `npm test` in the terminal.

---

## 3. Exploring the Folders

```text
├── .github/workflows/   # Your CI Robot (runs checks on GitHub)
├── .vscode/             # Editor settings (Format on Save, etc.)
├── exercises/           # Practice problems to test your skills
├── pseudocode-examples/ # Plan your logic here using plain English
├── resources/           # Helpful guides (Git, Debugging, etc.)
├── src/                 # THE SOURCE: Where you write your code
│   ├── index.ts         # Main TypeScript file (Start here!)
│   └── index.js         # JavaScript version (for comparison)
├── test/                # THE LAB: Where you write tests for your code
├── package.json         # THE MANIFEST: Lists all scripts and tools
└── tsconfig.json        # THE RULES: How TypeScript checks your code
```

---

## 4. How to Work (Your Daily Workflow)

Follow this cycle to build confidence and keep your code clean:

1. **Edit**: Open `src/index.ts` and change something.
2. **Save**: Watch **Prettier** tidy up your code instantly!
3. **Run**: Type `npm run dev` to see your changes in the console.
4. **Test**: Type `npm test` to make sure your changes didn't break anything.
5. **Lint**: Run `npm run lint` periodically to see if you have any hidden mistakes.
6.  **Save to Git**: Once your tests pass, it's time to record your work.
    ```bash
    git add .
    git commit -m "completed exercise 1"
    git push
    ```

---

## 5. Command Reference

| Command | What it does | When to use it |
| :--- | :--- | :--- |
| `npm run dev` | Runs your code once | When you want to see your output. |
| `npm test` | Runs all test files | Every time you finish a feature. |
| `npm run lint` | Checks for code "smells" | Before you finish for the day. |
| `npm run format`| Fixes ALL files' style | If a file looks messy. |
| `npm run build` | Compiles to JavaScript | Before deploying/submitting. |

---

## Pro Tips for Beginners

- **Read the Errors:** If your code turns red, read the message! TypeScript errors can be long, but the answer is usually at the end. Look at `resources/debugging-guide.md` for help.
- **Ask Good Questions:** Don't just say "it's broken". Read `resources/how-to-ask-for-help.md` to learn how to get unstuck faster.
- **Name Things Well:** The hardest part of coding is naming variables. Check `resources/naming-conventions.md` for the golden rules.
- **Copy & Compare:** Look at `src/index.ts`. It has comments explaining *why* we use certain keywords.
- **Break Things:** Don't be afraid! If you break the code, you can always run `npm test` to find out what happened, or use `Ctrl + Z` to undo. Look at `resources/git-cheatsheet.md` to see how to save your work safely.

*Happy Coding! You're going to do great!*
