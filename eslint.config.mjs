import { flatESLintConfig } from '@eslint/js';
import prettierRecommended from 'eslint-plugin-prettier/recommended';

// Usualmente esto es un archivo ".eslintrc.js"

export default flatESLintConfig([
  {
    ignores: ['eslint.config.mjs'],
  },
  {
    languageOptions: {
      globals: {
        node: true,
        jest: true,
      },
      sourceType: 'module',
      parserOptions: {
        project: './tsconfig.json',
        tsconfigRootDir: __dirname,
      },
    },
  },
  {
    plugins: {
      prettier: prettierRecommended,
    },
    rules: {
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-floating-promises': 'warn',
      '@typescript-eslint/no-unsafe-argument': 'warn',
    },
  },
]);
