# The Essential Git Cheatsheet

Git is how we save our work and collaborate. Think of it like a timeline of your project.

## The Daily Loop

When you sit down to work and when you finish, you should follow this exact loop:

### 1. Check your status
Before you do anything, see what has changed.
```bash
git status
```
*Red files mean "changed but not saved to the timeline yet". Green files mean "ready to be saved".*

### 2. Stage your changes
Tell Git which files you want to include in your next save. The `.` means "everything in this folder".
```bash
git add .
```

### 3. Save to the timeline (Commit)
Take a "snapshot" of the files you just staged. The message (`-m`) should briefly explain what you changed.
```bash
git commit -m "added the age checker function"
```

### 4. Send it to GitHub (Push)
Your commits are only on your local computer until you push them up to the cloud!
```bash
git push
```

---

## Oh No, I Messed Up!

### I want to undo a file I haven't committed yet
If you ruined a file and just want to go back to the last saved version:
```bash
git restore src/index.ts
```

### "Merge Conflict!"
This sounds scary, but it just means two people edited the exact same line of code.
VS Code will highlight the conflict in your file with `<<<<<<<<` and `========` and `>>>>>>>>`.
1. Look at the code.
2. Click "Accept Current Change" (your code) OR "Accept Incoming Change" (their code) OR "Accept Both".
3. Save the file.
4. Run your daily loop again (`git add .`, `git commit -m "fixed conflict"`, `git push`).
