# Functions and Objects

Functions are reusable blocks of code, and objects are ways to store related data together.

## Example: Validating a User Object

**Goal:** Create a function that checks if a user registration form is filled out correctly.

```text
START validate_user(user_object)

  IF user_object.username is empty THEN
    RETURN "Error: Username is required"
  END IF

  IF user_object.password length is less than 8 THEN
    RETURN "Error: Password must be at least 8 characters"
  END IF

  IF user_object.email does not contain "@" THEN
    RETURN "Error: Invalid email address"
  END IF

  RETURN "Success: User is valid"

END validate_user
```

Writing this out helps you understand what input your function needs and what it should return before you worry about the exact syntax.
