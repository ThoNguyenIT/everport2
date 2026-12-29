import js from '@eslint/js';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  {
    ignores: [
      '**/dist/**',
      '**/dist-test/**',
      '**/.vscode-test/**',
      '**/node_modules/**',
      '**/.wrangler/**',
      'planning/**',
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    // The website runs in the browser
    files: ['site/**/*.js'],
    languageOptions: {
      globals: Object.fromEntries(
        [
          'document',
          'navigator',
          'matchMedia',
          'getSelection',
          'IntersectionObserver',
          'URL',
          'setTimeout',
          'clearTimeout',
          'setInterval',
          'clearInterval',
        ].map((name) => [name, 'readonly']),
      ),
    },
  },
);
