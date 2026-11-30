import { defineConfig } from 'eslint/config';

export default defineConfig([
  { ignores: ['dist/**', 'validation/**', 'playwright-report/**', 'test-results/**'] },
  {
    files: ['**/*.js'],
    rules: {
      'no-unused-vars': ['error', { args: 'none' }],
      'no-undef-init': 'error',
      'no-unreachable': 'error',
      'no-dupe-keys': 'error',
      'no-constant-condition': 'error',
      'no-debugger': 'error',
      'no-empty': ['error', { allowEmptyCatch: true }],
      'prefer-const': 'error',
      'eqeqeq': 'error',
    },
  },
]);
