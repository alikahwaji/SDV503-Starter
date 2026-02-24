/**
 * SDV503 Starter Pack - JavaScript Example (ESM)
 * 
 * This file is the JavaScript equivalent of index.ts. 
 * Notice how it looks very similar, but without the type annotations!
 */

/**
 * A simple function that greets a person.
 * In JS, we don't have interfaces, but we can still write clean code.
 */
export function greet(person) {
    const status = person.isStudent ? 'a student' : 'not a student';
    return `Hello, ${person.name}! You are ${person.age} years old and you are ${status}.`;
}

// Example usage:
const me = {
    name: 'First Year Student',
    age: 18,
    isStudent: true,
};

console.log('--- JavaScript Output ---');
console.log(greet(me));

/**
 * Simple addition function.
 */
export function add(a, b) {
    return a + b;
}
