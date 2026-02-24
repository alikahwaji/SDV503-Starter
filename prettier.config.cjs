/** @type {import("prettier").Config} */
module.exports = {
  // Use single quotes for strings (consistency)
  singleQuote: true,
  // Use semicolons at the end of statements (standard practice)
  semi: true,
  // Use 2 spaces for indentation (readable)
  tabWidth: 2,
  // Ensure trailing commas where valid in ES5 (better for git diffs)
  trailingComma: 'es5',
  // Maximum line length (prevents horizontal scrolling)
  printWidth: 80,
  // Add spaces inside curly braces (example: { foo: bar })
  bracketSpacing: true,
};
