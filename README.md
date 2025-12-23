# 比特币库构建演示

这是一个演示项目，展示了如何使用不同的构建工具（Vite和Webpack）构建比特币相关库的前端应用。

## 项目概述

本项目包含两个独立的子项目，它们实现了相同的功能但使用不同的构建工具：

1. **bitcoin-libs-vite** - 使用Vite构建工具
2. **bitcoin-libs-webpack** - 使用Webpack构建工具

## 功能特性

- 集成多种比特币相关库（bip32, bip39, ecpair, bitcoinjs-lib, secp256k1）
- 演示如何在前端项目中使用比特币加密功能
- 提供两种不同构建工具的配置示例
- 生成可在浏览器中使用的比特币库

## 项目结构

```
demo/
├── bitcoin-libs-vite/    # 使用Vite构建的比特币库
│   ├── dist/             # Vite构建输出
│   │   ├── bitcoin-libs.iife.js  # 立即执行函数格式
│   │   └── bitcoin-libs.umd.js   # 通用模块定义格式
│   ├── src/              # 源代码
│   │   ├── BitcoinLibs.js  # 主要的比特币库导出
│   │   ├── buffer.js      # Buffer配置
│   │   └── main.js        # 主入口
│   ├── index.html        # Vite演示页面
│   ├── package.json      # 项目配置
│   ├── pnpm-lock.yaml    # 依赖锁定
│   └── vite.config.ts    # Vite配置
├── bitcoin-libs-webpack/ # 使用Webpack构建的比特币库
│   ├── dist/             # Webpack构建输出
│   │   ├── bitcoin-libs-es5.js  # ES5兼容格式
│   │   └── bitcoin-libs-es5.js.LICENSE.txt # 许可证文本
│   ├── src/              # 源代码
│   │   ├── BitcoinLibs.js  # 主要的比特币库导出
│   │   ├── buffer.js      # Buffer配置
│   │   └── main.js        # 主入口
│   ├── index.html        # Webpack演示页面
│   ├── package.json      # 项目配置
│   ├── pnpm-lock.yaml    # 依赖锁定
│   └── webpack.config.js # Webpack配置
├── node_modules/         # 依赖包
├── .gitignore            # Git忽略文件
├── README.md             # 项目文档
└── LICENSE               # 许可证文件
```

## 子项目说明

### 1. bitcoin-libs-vite

使用现代前端构建工具Vite构建的比特币库应用。

**主要特点：**
- 快速的开发体验
- 现代化的构建配置
- 支持TypeScript配置
- 轻量级的构建输出

### 2. bitcoin-libs-webpack

使用传统前端构建工具Webpack构建的比特币库应用。

**主要特点：**
- 强大的构建能力
- 广泛的插件生态
- 灵活的配置选项
- 适合复杂项目

## 安装和运行

### 前置条件

- Node.js (推荐 v18 或更高版本)
- pnpm (推荐 v10 或更高版本)

### 安装依赖

进入对应的子项目目录，然后运行：

```bash
# 对于Vite项目
cd bitcoin-libs-vite
pnpm install

# 对于Webpack项目
cd bitcoin-libs-webpack
pnpm install
```

### 运行开发服务器

```bash
# 对于Vite项目
pnpm run dev

# 对于Webpack项目
pnpm run dev
```

### 构建生产版本

```bash
# 对于Vite项目
pnpm run build

# 对于Webpack项目
pnpm run build
```

## 使用示例

### 导入比特币库

```javascript
// 从构建后的文件中导入 (Vite)
import { BitcoinLibs } from './dist/bitcoin-libs.umd.js';

// 从构建后的文件中导入 (Webpack)
import { BitcoinLibs } from './dist/bitcoin-libs-es5.js';

// 或直接从源文件导入
import { BitcoinLibs } from './src/BitcoinLibs.js';

// 使用比特币库
const { bip32, bip39, ecpair, bitcoin, ecc } = BitcoinLibs;

// 生成助记词
const mnemonic = bip39.generateMnemonic();
console.log('Mnemonic:', mnemonic);

// 从助记词生成种子
const seed = await bip39.mnemonicToSeed(mnemonic);

// 创建BIP32根节点
const root = bip32.BIP32Factory(ecc).fromSeed(seed);

// 导出公钥
const publicKey = root.publicKey;
console.log('Public Key:', publicKey.toString('hex'));
```

## 集成的比特币库

- **bip32** - BIP32分层确定性钱包
- **bip39** - BIP39助记词生成和管理
- **ecpair** - 椭圆曲线密钥对
- **bitcoinjs-lib** - 比特币JavaScript库
- **@bitcoinerlab/secp256k1** - secp256k1椭圆曲线实现

## 许可证

MIT License
