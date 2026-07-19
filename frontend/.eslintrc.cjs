module.exports = {
  root: true,
  env: { browser: true, es2021: true, node: true },
  parser: '@typescript-eslint/parser',
  parserOptions: {
    project: './tsconfig.eslint.json',
    tsconfigRootDir: __dirname,
    ecmaFeatures: { jsx: true },
  },
  extends: [
    'airbnb',
    'airbnb-typescript',
    'airbnb/hooks',
    'plugin:@typescript-eslint/recommended',
    'plugin:jsx-a11y/recommended',
    'prettier',
  ],
  plugins: ['@typescript-eslint', 'react', 'react-hooks', 'jsx-a11y', 'import'],
  settings: {
    react: { version: 'detect' },
    'import/resolver': {
      typescript: { alwaysTryTypes: true },
    },
  },
  // Exclude config files so typed parsing (parserOptions.project) doesn't try to include them
  ignorePatterns: ['dist', 'node_modules', 'coverage', 'playwright-report', '.eslintrc.cjs'],
  rules: {
    'react/react-in-jsx-scope': 'off',
    'react/jsx-filename-extension': ['error', { extensions: ['.tsx'] }],
    'import/prefer-default-export': 'off',
    'react/require-default-props': 'off',
    // Le tsconfig bundler (allowImportingTsExtensions/verbatimModuleSyntax) exige
    // l'extension explicite sur les imports relatifs .ts/.tsx.
    'import/extensions': [
      'error',
      'ignorePackages',
      { ts: 'always', tsx: 'always', js: 'never', jsx: 'never' },
    ],
    'import/no-extraneous-dependencies': [
      'error',
      {
        devDependencies: ['**/*.test.{ts,tsx}', '**/*.config.{ts,js}', 'src/test/**', 'e2e/**'],
      },
    ],
  },
};
