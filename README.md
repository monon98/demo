# 前端自动格式化标准模板

**开箱即用的前端代码风格模板**：Prettier 负责排版，ESLint 负责语法与框架规则，Stylelint 负责 CSS 与 Vue 单文件组件中的样式；VSCode 保存时可自动格式化并修复部分问题。适用于 Vue、React、TypeScript / JavaScript、CSS、HTML、JSON 等常见前端栈。

## 特性

- **保存即处理**：通过 VSCode 工作区设置，保存时用 Prettier 格式化，并可触发 ESLint / Stylelint 的自动修复（需在扩展中允许）。
- **多技术栈**：Vue（SFC）、React（JSX / TSX）、TS / JS、CSS、HTML、JSON / YAML / Markdown 等。
- **Prettier 与 ESLint 对齐**：`eslint-config-prettier` 关闭与 Prettier 冲突的规则；`eslint-plugin-prettier` 将格式问题以 ESLint 形式报告。
- **命令行一键检查 / 修复**：`format`、`lint`、`stylelint` 等脚本覆盖全仓库。

## 项目结构

```
你的项目/
├── .vscode/
│   ├── settings.json      # 工作区：默认格式化、保存时 fix
│   └── extensions.json    # 推荐安装 Prettier / ESLint / Stylelint 扩展
├── eslint.config.mjs      # ESLint 10 扁平配置（JS/TS + Vue + React + Prettier）
├── .prettierrc.mjs        # Prettier 规则
├── .prettierignore        # Prettier 忽略路径
├── stylelint.config.mjs   # Stylelint（含 Vue <style> 的解析）
├── .stylelintignore       # Stylelint 忽略路径
├── package.json           # 依赖与 npm scripts（JSON 不支持注释，脚本说明见内联 description）
├── tsconfig.json          # 可选：为 TSX / React 提供 jsx 与类型解析（示例仓库已启用）
└── example/               # 故意写乱的示例，用于验证 format / lint（含 React）
```

`example/` 目录下的 `error-example.*` 用于本地验证：对这些文件执行 `pnpm run format`、`pnpm run lint` 等会看到大量告警或自动修复，属于预期行为。

## 快速使用

### 1. 安装依赖

```bash
pnpm install
```

若复制到其他项目，请至少安装与 `package.json` 中 `devDependencies` 一致的格式化相关包（或使用本模板完整依赖集）。

### 2. 复制到业务仓库的配置文件

建议整体复制并保持路径一致：

- `.vscode/settings.json`、`.vscode/extensions.json`
- `eslint.config.mjs`
- `.prettierrc.mjs`、`.prettierignore`
- `stylelint.config.mjs`、`.stylelintignore`
- `package.json` 中的 `scripts` 与所需 `devDependencies`（可按项目删减 Vue 或 React 相关包并同步修改 `eslint.config.mjs`）

### 3. 安装 VSCode 扩展

仓库通过 `extensions.json` 推荐以下扩展（也可在扩展市场手动搜索）：

1. **Prettier - Code formatter**（`esbenp.prettier-vscode`）
2. **ESLint**（`dbaeumer.vscode-eslint`）
3. **Stylelint**（`stylelint.vscode-stylelint`）

使用 React 或 Vue 时，另建议安装对应语言支持扩展（如 **Vue - Official**），以便更好的语法高亮与语言服务。

### 4. 保存时格式化

在已打开本仓库文件夹的工作区中，保存文件时会按 `settings.json` 使用 Prettier 格式化；ESLint / Stylelint 的 `source.fixAll.*` 设为 `explicit` 时，需在命令面板或快捷键中触发「保存时全部修复」类行为，或按需改为 `true` 以保存即修复。

## 脚本命令

| 命令 | 说明 |
|------|------|
| `pnpm run format` | Prettier 写入格式化（glob 含 js/ts/jsx/tsx/vue/css/html/json/md/yaml 等） |
| `pnpm run format:check` | 仅检查是否符合 Prettier，不写回 |
| `pnpm run lint` / `pnpm run lint:fix` | ESLint 检查 / 自动修复 |
| `pnpm run stylelint` / `pnpm run stylelint:fix` | Stylelint 检查 `*.css` 与 `*.vue` 内样式 / 修复 |

## 默认 Prettier 要点

实际规则以 `.prettierrc.mjs` 为准，当前主要包括：

- 缩进 2 空格，`printWidth` 120
- 换行 `crlf`（可按团队改为 `lf`）
- 单引号、JSX 属性单列、`bracketSameLine` 等

## 忽略范围

- **Prettier**：见 `.prettierignore`（如 `node_modules`、`dist`、`build`、锁文件等）。
- **Stylelint**：见 `.stylelintignore`。

## React 与 Vue 说明

- **React**：`eslint.config.mjs` 中对 `**/*.{jsx,tsx}` 启用 `eslint-plugin-react`（含 `jsx-runtime`）与 `eslint-plugin-react-hooks`。若在 `.js` 中编写 JSX，可将配置中的 `reactFiles` 改为例如 `['**/*.{js,jsx,ts,tsx}']`。
- **Vue**：使用 `eslint-plugin-vue` 的 `flat/essential`，单文件组件中 script 使用 `typescript-eslint` 解析器。
- **示例**：`example/error-example.jsx`、`example/error-example.tsx` 演示混乱格式与典型可修复问题（如无 `key` 的列表、hooks 依赖等）；运行 `lint` 可看到对应规则提示。
- **TypeScript**：根目录 `tsconfig.json` 使用 `jsx: "react-jsx"`，当前仅 `include` 示例中的 `*.tsx`（故意写坏的 `error-example.ts` 未纳入，以免编辑器被语法错误刷屏）。安装依赖后执行 `pnpm install` 即可解析 `react` 与 `@types/react`。

## 适用场景

- 新项目初始化统一格式与静态检查
- 老项目逐步接入 Prettier / ESLint / Stylelint
- 团队共享同一套配置文件与编辑器约定

## License

MIT License - 自由使用、修改、分享
