import globals from 'globals';

export default [
  // ignore files globally (correct place)
  {
    ignores: ['node_modules/**', 'dist/**', 'dev-scripts/**'],
  },

  // main config
  {
    files: ['**/*.{js,jsx}'],

    languageOptions: {
      globals: {
        ...globals.browser,
      },
    },

    rules: {
      'no-unused-vars': 'warn',
      'no-console': 'off',
    },
  },
];
