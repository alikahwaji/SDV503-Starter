/**
 * SDV503 Starter Pack - TypeScript Example
 * 
 * This file demonstrates basic TypeScript syntax and ESM exports.
 * TypeScript helps us catch errors early by checking types!
 */

// We define a 'Person' interface to describe the shape of an object.
// This is like a "blueprint" for our data.
export interface Person {
    name: string;
    age: number;
    isStudent: boolean;
}

/**
 * A simple function that greets a person.
 * We specify that the 'person' parameter must follow the 'Person' interface.
 */
export function greet(person: Person): string {
    const status = person.isStudent ? 'a student' : 'not a student';

    // Using backticks (``) allows us to use "template literals" to inject variables.
    return `Hello, ${person.name}! You are ${person.age} years old and you are ${status}.`;
}

// Example usage:
const me: Person = {
    name: 'First Year Student',
    age: 18,
    isStudent: true,
};

console.log('--- TypeScript Output ---');
console.log(greet(me));

/**
 * MATH CHALLENGE for students:
 * Try creating a function that adds two numbers together below!
 */
export function add(a: number, b: number): number {
    return a + b;
}
