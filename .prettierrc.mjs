/**
 * Prettier 格式化规则（与编辑器「默认格式化」、eslint-plugin-prettier 共用）
 * 修改后建议执行 pnpm run format 或保存时自动格式化以对齐全仓库。
 */
/** @type {import("prettier").Config} */
const config = {
  tabWidth: 2,
  printWidth: 120,
  // 与 VS Code 默认 LF、多数仓库一致；用 crlf 时若编辑器未统一换行，会出现「已格式化仍报 prettier/prettier」
  endOfLine: 'lf',
  // 普通 JS/TS 字符串用单引号
  singleQuote: true,
  // JSX/TSX 标签属性默认仍是双引号，须单独打开才会与 singleQuote 一致
  jsxSingleQuote: true,
};

export default config;
