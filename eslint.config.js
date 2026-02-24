import js from '@eslint/js';
import ts from 'typescript-eslint';
import prettier from 'eslint-config-prettier';

/** @type {import('eslint').Linter.Config[]} */
export default [
    // Base JavaScript rules
    js.configs.recommended,
    // TypeScript rules
    ...ts.configs.recommended,
    // Disable rules that conflict with Prettier
    prettier,
    {
        rules: {
            // Allow console.log for beginners to debug
            'no-console': 'off',
            // Encourage clean code but don't be too strict on beginners
            '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
            // Allow any if necessary for learning, but warn
            '@typescript-eslint/no-explicit-any': 'warn',
        },
    },
    {
        // Ignore build artifacts
        ignores: ['dist/**', 'node_modules/**', 'coverage/**'],
    },
];
