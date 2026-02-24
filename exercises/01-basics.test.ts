import { describe, it, expect } from 'vitest';
import { subtract, isEven, capitalize } from './01-basics';

describe('Exercise 1: Basics', () => {

  describe('subtract()', () => {
    it('should correctly subtract two numbers', () => {
      expect(subtract(10, 5)).toBe(5);
      expect(subtract(0, 5)).toBe(-5);
    });
  });

  describe('isEven()', () => {
    it('should return true for even numbers', () => {
      expect(isEven(4)).toBe(true);
      expect(isEven(0)).toBe(true);
    });

    it('should return false for odd numbers', () => {
      expect(isEven(3)).toBe(false);
      expect(isEven(-1)).toBe(false);
    });
  });

  describe('capitalize()', () => {
    it('should capitalize the first letter of a word', () => {
      expect(capitalize('hello')).toBe('Hello');
      expect(capitalize('world')).toBe('World');
    });

    it('should handle empty strings', () => {
      expect(capitalize('')).toBe('');
    });
  });
});
