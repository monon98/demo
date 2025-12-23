/**
 * ESLint 10 扁平配置（Flat Config）
 * - JS / TS：@eslint/js + typescript-eslint
 * - Vue：eslint-plugin-vue（SFC 内 script 走 TypeScript 解析器）
 * - React：jsx/tsx 上 react + react-hooks（jsx-runtime，适配 React 17+）
 * - 格式：eslint-plugin-prettier + eslint-config-prettier（关闭与 Prettier 冲突的规则）
 */
import js from '@eslint/js';
import eslintConfigPrettier from 'eslint-config-prettier';
import eslintPluginPrettier from 'eslint-plugin-prettier';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import pluginVue from 'eslint-plugin-vue';
import tseslint from 'typescript-eslint';

/** 应用 React 相关规则的 glob；若在 .js 里写 JSX，可改为 ['**\/*.{js,jsx,ts,tsx}'] */
const reactFiles = ['**/*.{jsx,tsx}'];

export default tseslint.config(
  // 不参与检查的产物与依赖
  { ignores: ['**/node_modules/**', '**/dist/**', '**/build/**'] },

  js.configs.recommended,
  ...tseslint.configs.recommended,

  // Vue SFC：模板与基础规则
  ...pluginVue.configs['flat/essential'],
  {
    files: ['**/*.vue'],
    languageOptions: {
      parserOptions: {
        parser: tseslint.parser,
        extraFileExtensions: ['.vue'],
      },
    },
  },

  // React：推荐规则 + 新 JSX 转换（无需每个文件 import React）
  {
    files: reactFiles,
    settings: {
      react: {
        version: 'detect',
      },
    },
    ...react.configs.flat.recommended,
    ...react.configs.flat['jsx-runtime'],
  },
  {
    files: reactFiles,
    ...reactHooks.configs.flat['recommended-latest'],
  },

  // 全文件：Prettier 作为 ESLint 规则；TS 未使用变量由 typescript-eslint 接管
  {
    plugins: { prettier: eslintPluginPrettier },
    rules: {
      'prettier/prettier': 'error',
      'no-unused-vars': 'off',
      quotes: ['error', 'single'],
      endOfLine: ['error', 'lf'],
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
    },
  },
  eslintConfigPrettier,
);
