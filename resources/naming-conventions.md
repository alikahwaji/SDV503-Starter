# The Golden Rules of Naming Things

As a beginner, one of the hardest things is figuring out what to call your variables and functions. Good names make your code easy to read. Bad names make it a nightmare!

## 1. Variables are Nouns (Things)
Variables hold data, so they should be named after what that data is.

**BAD :** `let calculate = 25;` (Wait, is this a function?)
**BAD :** `let x = "John";` (What does 'x' stand for?)
**GOOD:** `let userAge = 25;`
**GOOD:** `let firstName = "John";`

## 2. Functions are Verbs (Actions)
Functions DO things, so they should sound like an action or a command.

**BAD :** `function userAge() { ... }` (Is this storing an age, or getting an age?)
**BAD :** `function data() { ... }` (What is it doing to the data?)
**GOOD:** `function calculateUserAge() { ... }`
**GOOD:** `function fetchUserData() { ... }`
**GOOD:** `function printMessage() { ... }`

## 3. Be Specific, Not Short
It is always better to have a slightly long names than a short, confusing names. You only type it once, but you will read it a hundred times!

**BAD :** `let d = new Date();`
**GOOD:** `let todaysDate = new Date();`

**BAD :** `function chk(pw) { ... }`
**GOOD:** `function checkPasswordLength(password) { ... }`

## 4. Use camelCase in JavaScript/TypeScript
When combining words, start with a lowercase letter and capitalize every word after it. (It looks like a camel's humps!)

- `userprofile` -> Hard to read
- `user_profile` -> This is "snake_case" (used in Python, but rarely in JS)
- `userProfile` -> Perfect camelCase!
