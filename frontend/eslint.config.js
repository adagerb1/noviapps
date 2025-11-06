import vue from 'eslint-plugin-vue';
import typescript from '@typescript-eslint/eslint-plugin';
import parser from '@typescript-eslint/parser';
import prettier from 'eslint-plugin-prettier';
import tailwindcss from 'eslint-plugin-tailwindcss';

export default [
  {
    files: ['**/*.ts', '**/*.tsx', '**/*.vue'],
    ignores: ['dist', 'coverage', 'node_modules'],
    languageOptions: {
      parser,
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
        extraFileExtensions: ['.vue']
      }
    },
    plugins: {
      vue,
      '@typescript-eslint': typescript,
      prettier,
      tailwindcss
    },
    rules: {
      ...vue.configs['vue3-essential'].rules,
      ...typescript.configs['recommended'].rules,
      'prettier/prettier': 'error',
      'tailwindcss/classnames-order': 'warn',
      'tailwindcss/enforces-negative-arbitrary-values': 'warn',
      'tailwindcss/no-custom-classname': 'off'
    }
  }
];
