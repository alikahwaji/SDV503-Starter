# The Beginner's Debugging Guide

When your code breaks, don't panic! It happens to every software engineer, every single day. Here is how you solve it.

## 1. Read the Red Text (The Stack Trace)

When your program crashes, it spits out a wall of red text called a "stack trace."
*   **Don't ignore it.** The answer is usually in there.
*   **Look for your files.** Scroll until you see a file name that *you* wrote (like `src/index.ts:25`). The `:25` means the error happened on line 25!

## 2. The Power of `console.log()`

If your code isn't doing what you expect, ask it what it's thinking!
Print out variables right before the tricky part happens.

```javascript
function calculateTotal(price, tax) {
  console.log("Price is:", price);
  console.log("Tax is:", tax);     // Did you pass in 0.15 or 15? Check here!

  return price + (price * tax);
}
```

## 3. Common Errors Translated

### TypeError: Cannot read properties of undefined
*   **What it means:** You tried to look inside a variable (like `user.name`), but the variable `user` doesn't exist yet, or wasn't passed into the function correctly.

### SyntaxError: Unexpected token
*   **What it means:** You made a typo. You probably forgot a closing bracket `}`, a parenthesis `)`, or a comma `,`. Look closely at the line number the error gives you.

### ReferenceError: X is not defined
*   **What it means:** You tried to use a variable or function called `X`, but JavaScript has never heard of it. Did you misspell it? Or forget to import it at the top of the file?

## 4. The Rubber Duck Method

If you are totally stuck, explain your code line-by-line out loud to a rubber duck (or a classmate).

"First I take the array. Then I loop over it. Inside the loop I check if the number is... oh! I'm checking the wrong variable!"

Saying it out loud forces your brain to slow down and spot missing logic.
