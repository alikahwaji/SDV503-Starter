import { describe, it, expect } from 'vitest';
import { greet, add } from '../src/index.ts';

describe('SDV503 Starter Pack Tests', () => {

    describe('greet()', () => {
        it('should return a correct greeting string', () => {
            // ARRAGE: Set up the data we need
            const person = { name: 'Alice', age: 20, isStudent: true };

            // ACT: Call the function we are testing
            const result = greet(person);

            // ASSERT: Check if the result is what we expected
            expect(result).toBe('Hello, Alice! You are 20 years old and you are a student.');
        });

        it('should correctly identify non-students', () => {
            const person = { name: 'Bob', age: 30, isStudent: false };
            const result = greet(person);
            expect(result).toContain('not a student');
        });
    });

    describe('add()', () => {
        it('should add two numbers correctly', () => {
            expect(add(2, 3)).toBe(5);
            expect(add(-1, 1)).toBe(0);
        });
    });
});
