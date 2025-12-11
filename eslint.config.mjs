import js from '@eslint/js';
import globals from 'globals';
import { defineConfig } from 'eslint/config';
import jest from 'eslint-plugin-jest';

export default defineConfig([
  {
    languageOptions: { globals: { ...globals.browser, ...globals.node } }
  },
  {
    files: ['src/**/*.js'],
    rules: {
      'no-unused-vars': 'error', // Запрещает неиспользуемые переменные
      'no-console': 'off', // Предупреждение на console.log
      'eqeqeq': 'error', // Требует === вместо ==
      'curly': 'error', // Требует фигурные скобки для блоков
      'no-var': 'error',  // Запрещает var
      'prefer-const': 'error', // Требует const для неизменяемых переменных

      'quotes': ['error', 'single'], // Одинарные кавычки
      'semi': ['error', 'always'], // Требует точку с запятой
      'indent': ['error', 4], // Отступы в 4 пробела
      'linebreak-style': ['error', 'unix'], // Unix-стиль переносов (\n)
      'eol-last': ['error', 'always'], // Перенос строки в конце файла
      'no-trailing-spaces': 'error', // Запрещает пробелы в конце строк
      'comma-dangle': ['error', 'never'], // Без висячих запятых
      'object-curly-spacing': ['error', 'always'], // Пробелы внутри { key: value }
      'array-bracket-spacing': ['error', 'never'], // Без пробелов в [1, 2]
      'space-before-function-paren': ['error', 'never'], // Без пробела перед ()
      'no-multiple-empty-lines': ['error', { 'max': 1, 'maxEOF': 1 }], // Не более 1 пустой строки
      'max-len': ['error', { 'code': 120 }] // Максимальная длина строки 120 символов
    }
  },
  {
    ignores: [
        'dist/', '*.json'
    ] // отключение проверок для папки dist и json'ов
  },
  {
    files: ['**/*.{js,mjs,cjs}'],
    plugins: { js },
    extends: ['js/recommended']
  },
  {
    files: ['**/*.test.js'],
    ...jest.configs['flat/recommended'],
    rules: {
      ...jest.configs['flat/recommended'].rules,
      'jest/prefer-expect-assertions': 'off',
      'jest/expect-expect': 'error',
    },
  }
]);
