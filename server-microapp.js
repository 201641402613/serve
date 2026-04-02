const express = require("express");
const history = require("connect-history-api-fallback");
const { createProxyMiddleware } = require("http-proxy-middleware");
const path = require("path");

const port = 3000;
const app = express();
const distDir = path.join(__dirname, "/public");

// CORS 配置 - 支持微前端跨域访问
app.use((req, res, next) => {
  // 允许所有源访问（生产环境建议指定具体的基座域名）
  res.header("Access-Control-Allow-Origin", "*");
  // 如果只允许特定基座访问，使用：
  // res.header("Access-Control-Allow-Origin", "http://your-main-app.com");

  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
  res.header("Access-Control-Allow-Credentials", "true");

  // 处理预检请求
  if (req.method === "OPTIONS") {
    return res.sendStatus(200);
  }

  next();
});

const apiProxy = createProxyMiddleware({
  target: "http://192.168.103.49:52789",
  changeOrigin: true,
  logLevel: "debug",
  on: {
    proxyReq: (proxyReq, req, res) => {
      console.log("[HPM] ProxyReq:", req.method, req.url);
    },
    error: (err, req, res) => {
      console.error("[HPM] Error:", err);
    },
    close: (req, socket, head) => {
      console.log("[HPM] Client closed");
    },
  },
});

app.use("/api", (req, res, next) => {
  console.log("Incoming API request:", req.method, req.url);
  next();
});

// 1. 代理接口 /api => 后端服务
// app.use(
//   "/api",
//   createProxyMiddleware({
//     target: "http://192.168.12.29:8056",
//     changeOrigin: true,
//     logLevel: "debug",
//     onProxyReq(proxyReq, req) {
//       console.log("[PROXY] Proxying:", req.method, req.url);
//     },
//     onError(err, req, res) {
//       console.error("[PROXY ERROR]", err);
//       res.status(500).send("Proxy error");
//     },
//     // pathRewrite: { "^/api": "" }, // 去除 /api 前缀
//   })
// );
app.use("/api", apiProxy);

app.use("/api", (req, res, next) => {
  console.log("AFTER PROXY MIDDLEWARE - THIS SHOULD NOT RUN");
  next();
});

// 2. 前端路由 fallback
app.use(history());

// 3. 提供静态资源
app.use(express.static(distDir));

app.listen(port, () => console.log(`App listening on port ${port} !`));
