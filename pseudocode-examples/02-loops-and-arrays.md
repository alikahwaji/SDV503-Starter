# Loops and Arrays

When working with lists of data (arrays), we often need to repeat actions. We use loops for this in pseudocode.

## Example: Finding the Highest Score

**Goal:** Look through a list of student test scores and find the highest one.

```text
START find_highest_score

  SET scores = [85, 92, 78, 99, 88]
  SET highest_score = 0

  FOR EACH score IN scores DO
    IF score is greater than highest_score THEN
      SET highest_score = score
    END IF
  END FOR

  PRINT "The highest score is: " + highest_score

END find_highest_score
```

This plans out exactly how an array iteration (`for` loop or `.forEach`) will work in your actual code.
