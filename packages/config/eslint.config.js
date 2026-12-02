// Shared ESLint flat config for all TypeScript workspaces.
import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';

/** @param {{ ignores?: string[] }} [opts] */
export function medibyteConfig(opts = {}) {
  return tseslint.config(
    { ignores: ['**/dist/**', '**/.next/**', '**/node_modules/**', '**/storybook-static/**', '**/*.gen.ts', ...(opts.ignores ?? [])] },
    js.configs.recommended,
    ...tseslint.configs.strict,
    {
      plugins: { 'react-hooks': reactHooks },
      languageOptions: { globals: { ...globals.browser, ...globals.node } },
      rules: {
        ...reactHooks.configs.recommended.rules,
        '@typescript-eslint/no-explicit-any': 'error',
        '@typescript-eslint/consistent-type-imports': 'error',
        '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
      },
    },
  );
}

export default medibyteConfig();
