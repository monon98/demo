const express = require("express");
const { createProxyMiddleware } = require("http-proxy-middleware");

const app = express();

const PORT = 15536;
const server = app.listen(PORT, () => {
  console.log(`Proxy server is running on ${PORT}`);
});

const token = require('./token').token;

// 添加 CSP 头
app.use((req, res, next) => {
  // res.setHeader(
  //   "Content-Security-Policy",
  //   "default-src 'self'; connect-src 'self' ws: wss: *; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline';"
  // );
  res.setHeader("x-auth-token", token)
  next();
});


// 动态创建代理中间件
const dynamicProxy = (req, socket, head) => { 
  req.headers = {...req.headers, "x-auth-token": token}
  // /se/ws?password=a25403760602a902&port=109
  const url = req.url;
  const query = new URLSearchParams(req.url.replace("/se/ws?", ""));
  const password = query.get("password");
  const port = query.get("port") || '30110';
  const ip = query.get("ip") ||  "10.58.233.223";
  const target = `ws://${ip}:${port}`;
  console.log({ target, port, password, url });

  // 创建代理中间件
  const wsProxy = createProxyMiddleware({
    target,
    ws: true,
    changeOrigin: true,
    pathRewrite: (path, req) => {
      console.log("pathRewrite", path, req.url);
      return `${url}`;
    },
    headers: {
      "x-auth-token": token
    },
    on: {
      open: (proxySocket, req, socket, options) => {
        console.log("WebSocket connection opened");
      },
      proxyReqWs: (proxyReq, req, socket, options, head) => {
        console.log("WebSocket proxy request:", req.url);
      },
    },
  });

  // 使用代理中间件处理请求
  wsProxy.upgrade(req, socket, head);
};

// 将WebSocket请求路由到动态代理中间件
server.on("upgrade", (req, socket, head) => {
  dynamicProxy(req, socket, head);
});

app.get("/test", (req, res) => {
  res.send("Hello World!");
});
