# MultiPost 扩展 API 演示

这是一个简单的演示项目，用于展示 MultiPost 浏览器扩展的 API 功能。

## 功能特性

- 检查扩展服务状态
- 获取支持的平台列表
- 获取账户信息
- 请求权限
- 链接客户端
- 刷新账户信息
- 发布内容到多个平台

## 安装和运行

### 前置条件

- Node.js (推荐 v18 或更高版本)
- pnpm (推荐 v10 或更高版本)

### 安装依赖

```bash
pnpm install
```

### 运行项目

```bash
pnpm start
```

服务器将在 `http://127.0.0.1:64997` 启动。

## 项目结构

```
demo/
├── source/              # TypeScript 源文件
│   ├── background.ts    # 扩展通信核心逻辑
│   └── send.ts          # 发布功能实现
├── src/                 # 演示页面
│   ├── index.html       # 主页面
│   └── js/
│       └── background.js # JavaScript API 实现
├── package.json         # 项目配置
├── pnpm-lock.yaml       # 依赖锁定文件
└── README.md            # 项目文档
```

## API 说明

### 1. 检查服务状态

```javascript
import { checkServiceStatus } from './js/background.js';

const status = await checkServiceStatus();
console.log('Service status:', status);
```

### 2. 获取平台列表

```javascript
import { funcGetPlatformInfos } from './js/background.js';

const platforms = await funcGetPlatformInfos();
console.log('Platforms:', platforms);
```

### 3. 获取账户信息

```javascript
import { getAccountInfos } from './js/background.js';

const accounts = await getAccountInfos();
console.log('Accounts:', accounts);
```

### 4. 请求权限

```javascript
import { funcGetPermission } from './js/background.js';

const permission = await funcGetPermission();
console.log('Permission:', permission);
```

### 5. 链接客户端

```javascript
import { linkExtensionClient } from './js/background.js';

const apiKey = 'your-api-key';
const result = await linkExtensionClient(apiKey);
console.log('Link result:', result);
```

### 6. 刷新账户信息

```javascript
import { requestRefreshAccountInfo } from './js/background.js';

await requestRefreshAccountInfo(true);
console.log('Account info refreshed');
```

### 7. 发布内容

```javascript
import { funcPublish } from './js/background.js';

const publishData = {
  platforms: [
    {
      name: 'DYNAMIC_BILIBILI',
      injectUrl: 'https://t.bilibili.com/',
      extraConfig: {}
    }
  ],
  isAutoPublish: true,
  data: {
    title: 'Test Title',
    content: 'Test Content',
    images: [],
    videos: []
  }
};

await funcPublish(publishData);
console.log('Content published');
```

## 使用示例

1. 启动服务器
2. 打开浏览器访问 `http://127.0.0.1:64997`
3. 输入 API Key
4. 点击按钮测试各个功能
5. 使用发布表单发布内容

## 支持的平台

- Bilibili
- Weibo
- Juejin
- Zhihu

## 许可证

MIT
