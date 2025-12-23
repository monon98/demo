# Chrome会话导出演示项目

这是一个演示项目，展示了如何从本地已登录的Chrome浏览器导出会话信息。项目使用Chrome的远程调试功能，连接正在运行的浏览器实例，直接读取其Cookie和存储状态。

## 项目概述

本项目利用Chrome的远程调试功能，连接正在运行的浏览器实例，直接读取其Cookie和存储状态。这为自动化测试、数据采集、会话复用等场景提供了便利。

## 项目结构

```
chrome-session-exporter/
├── scripts/                # 脚本目录
│   └── export-session.ps1 # Chrome会话导出脚本
├── output/                # 输出目录（自动创建）
├── package.json            # 项目配置文件
└── README.md              # 本文件
```

## 前置条件

### 1. 安装Node.js

确保已安装Node.js (推荐 v18 或更高版本)

```bash
node --version
```

### 2. 安装依赖

```bash
npm install
```

## 快速开始

本项目提供了自动化PowerShell脚本，支持两种运行模式：

### 生产模式（自动清理）

```bash
npm run export:chrome
```

**特点**：
- ✅ 自动启动Chrome并开启远程调试
- ✅ 等待用户登录目标网站
- ✅ 导出会话数据
- ✅ 自动关闭Chrome浏览器
- ✅ 自动清理临时目录
- ✅ 输出文件保存在当前目录的 `output/` 文件夹

### 开发模式（不自动清理）

```bash
npm run export:chrome:dev
```

**特点**：
- ✅ 自动启动Chrome并开启远程调试
- ✅ 等待用户登录目标网站
- ✅ 导出会话数据
- ❌ **不自动关闭Chrome浏览器**
- ❌ **不清理临时目录**
- ✅ 输出文件保存在当前目录的 `output/` 文件夹
- ✅ 适合多次测试和调试

### 使用步骤

1. 运行命令：`npm run export:chrome` 或 `npm run export:chrome:dev`
2. 脚本会自动启动Chrome浏览器
3. **在新打开的Chrome中**，导航到您的目标网站
4. 登录到该网站
5. 浏览几个页面，确保所有cookie都被设置
6. 按任意键继续导出
7. 导出的文件会保存在当前目录的 `output/` 文件夹中

### 输出目录说明

- **输出位置**：运行命令时所在目录的 `output/` 文件夹
- **自动创建**：脚本会自动创建 `output/` 目录
- **输出文件**：`browser-auth-complete.json`（包含cookies和storage）

**示例**：
```bash
# 在项目根目录运行
cd d:/code/demo
npm run export:chrome
# 输出：d:/code/demo/output/

# 在其他目录运行
cd d:/code/demo/my-folder
npm run export:chrome
# 输出：d:/code/demo/my-folder/output/
```

## 脚本功能说明

### 自动化功能

- ✅ **自动检测Chrome**：检查并关闭运行中的Chrome实例
- ✅ **自动启动Chrome**：使用正确的参数启动远程调试
- ✅ **连接验证**：验证Chrome远程调试端口是否正常工作
- ✅ **登录指导**：提供清晰的登录步骤说明
- ✅ **内容验证**：显示导出的cookie数量和域名
- ✅ **自动清理**：生产模式下自动关闭Chrome并清理临时文件

### 开发模式 vs 生产模式

| 功能 | 生产模式 | 开发模式 |
|------|----------|----------|
| 启动Chrome | ✅ | ✅ |
| 等待登录 | ✅ | ✅ |
| 导出会话 | ✅ | ✅ |
| 验证内容 | ✅ | ✅ |
| 关闭Chrome | ✅ 自动 | ❌ 手动 |
| 清理临时目录 | ✅ 自动 | ❌ 手动 |

### 输出文件内容

导出的 `browser-auth-complete.json` 文件包含：

```json
{
  "cookies": [
    {
      "name": "cookie_name",
      "value": "cookie_value",
      "domain": ".example.com",
      "path": "/",
      "expires": 1234567890.123,
      "httpOnly": true,
      "secure": true,
      "sameSite": "None"
    }
  ],
  "origins": [
    {
      "origin": "https://example.com",
      "localStorage": [
        {
          "key": "storage_key",
          "value": "storage_value"
        }
      ]
    }
  ]
}
```

## 注意事项

### 安全性

- **敏感信息**：导出的JSON文件包含了你的登录态凭证，等同于你的账户权限
- **妥善保管**：不要将导出的文件提交到代码仓库或分享给他人
- **及时删除**：使用完毕后，建议删除导出的会话文件

### 平台差异

- **macOS**：首次运行任何需要访问Chrome内部信息的工具时，系统可能会弹出钥匙串访问提示，需要点击"始终允许"
- **Windows/Linux**：通常不会遇到权限问题，但需要确保Chrome已正确启动

### 兼容性

- 确保Chrome浏览器版本支持远程调试功能
- 不同版本的Chrome可能会有细微差异
- 建议使用最新版本的Chrome浏览器

## 常见问题

### 1. 无法连接到Chrome

**问题**：运行脚本时提示"无法连接到Chrome"

**解决方案**：
- 确保Chrome已启动并开启了调试端口
- 检查端口9222是否被其他程序占用
- 尝试关闭所有Chrome实例，重新启动

### 2. 导出的数据为空

**问题**：导出的JSON文件中没有Cookie或localStorage数据

**解决方案**：
- 确保在浏览器中已登录目标网站
- 检查网站是否使用了Cookie或localStorage
- 尝试刷新页面后再导出

### 3. macOS权限问题

**问题**：macOS系统弹出钥匙串访问提示

**解决方案**：
- 点击"始终允许"授予权限
- 如果问题持续，可以在系统偏好设置中手动授权

### 4. 输出目录问题

**问题**：输出文件不在预期位置

**解决方案**：
- 检查运行命令时所在的目录
- 脚本会在当前目录创建 `output/` 文件夹
- 确保有写入权限

## 许可证

MIT License

## 贡献

欢迎提交Issue和Pull Request来改进这个项目。