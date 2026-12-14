import js from '@eslint/js';
import globals from 'globals';

// Security rules from the shared coding rules (dev.rules.security-code).
const securityRules = {
  'no-eval': 'error',
  'no-implied-eval': 'error',
  'no-new-func': 'error',
  'no-script-url': 'error',
};

export default [
  { ignores: ['node_modules/**', '*.zip', 'tests/benchmark_schema_types.js'] },
  js.configs.recommended,
  {
    files: ['background.js', 'content.js', 'options.js', 'onboarding.js'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'script',
      globals: {
        ...globals.browser,
        ...globals.webextensions,
        chrome: 'readonly',
      },
    },
    rules: {
      ...securityRules,
      'no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', caughtErrors: 'none' },
      ],
    },
  },
  {
    files: ['tests/**/*.js', 'build.js', 'babel.config.js', 'jest.config.js'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'commonjs',
      globals: {
        ...globals.node,
        ...globals.jest,
        ...globals.browser,
        chrome: 'writable',
      },
    },
    rules: {
      ...securityRules,
      'no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', caughtErrors: 'none' },
      ],
    },
  },
];
