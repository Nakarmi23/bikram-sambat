const { resolve } = require('node:path');

const project = resolve(process.cwd(), 'tsconfig.json');

/** @type {import("eslint").Linter.Config} */
module.exports = {
  extends: [
    require.resolve('@vercel/style-guide/eslint/typescript'),
    require.resolve('@vercel/style-guide/eslint/browser'),
    require.resolve('@vercel/style-guide/eslint/react'),
    'turbo',
  ],

  env: {
    browser: true,
    node: true,
  },

  parserOptions: {
    project,
  },
  globals: {
    React: true,
    JSX: true,
  },
  settings: {
    'import/resolver': {
      typescript: {
        project,
      },
    },
  },
  ignorePatterns: [
    'node_modules/',
    'dist/',
    // Ignore dotfiles
    '.*.js',
  ],
  overrides: [
    {
      // TypeScript already checks for undefined names, including types.
      files: ['*.ts', '*.tsx'],
      rules: { 'no-undef': 'off' },
    },
    {
      // tsup loads its config from a default export.
      files: ['tsup.config.ts'],
      rules: { 'import/no-default-export': 'off' },
    },
  ],
};
