# 方案一：使用专用工具一键导出

这个方案使用 `browser-storage-exporter` 工具，通过命令行直接连接正在运行的Chrome浏览器，导出包含所有必要信息（cookies, localStorage）的完整状态文件。

## 操作步骤

### 1. 启动Chrome并开启调试端口

首先，你需要关闭所有Chrome实例，然后通过命令行重新启动它，并带上 `--remote-debugging-port` 参数。

#### Windows
```powershell
"C:\Program Files\Google\Chrome\Application\chrome.exe" --remote-debugging-port=9222
```

#### macOS
```bash
/Applications/Google\ Chrome.app/Contents/MacOS/Google\ Chrome --remote-debugging-port=9222
```

#### Linux
```bash
google-chrome --remote-debugging-port=9222
```

### 2. 在浏览器中登录

浏览器启动后，在浏览器中正常登录你需要的网站。

### 3. 使用npx运行导出工具

打开另一个终端窗口，直接运行以下命令，工具就会连接到你的浏览器并导出状态。

```bash
npx browser-storage-exporter -d http://localhost:9222/json/version
```

执行成功后，它会在当前目录生成一个类似 `browser-auth-complete.json` 的文件。

## 自动化脚本

你也可以使用提供的自动化脚本 `export-session.sh` 来简化这个过程。

### 使用脚本

```bash
# Windows PowerShell
.\export-session.ps1

# Linux/macOS
chmod +x export-session.sh
./export-session.sh
```

## 注意事项

- **平台差异**：在 macOS 上，如果直接读取Chrome的Cookies文件，可能会遇到加密问题。上述方案通过连接正在运行的浏览器，绕过了文件锁和大部分解密难题，这是最稳定的方法。

- **首次权限**：在macOS上，首次运行任何需要访问Chrome内部信息的工具时，系统可能会弹出钥匙串访问提示，需要你点击"始终允许"以授予权限。

- **安全性**：导出的 json 文件包含了你的登录态凭证，等同于你的账户权限。请务必妥善保管，不要将其提交到代码仓库或分享给他人。