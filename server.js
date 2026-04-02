const express = require("express");
const history = require("connect-history-api-fallback");
const { createProxyMiddleware } = require("http-proxy-middleware");
const path = require("path");

const port = 3000; // 服务端口，新框架：3000，旧框架：1803    尽量保持一致
const app = express();
const distDir = path.join(__dirname, "/public");

const apiProxy = createProxyMiddleware({
  target: "http://192.168.103.49:52789", // 后端服务地址，由于前端项目打包时会配置完整api地址，所以这个目前可以不用管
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
