# 前端静态资源服务 (Static File Server)

这是一个基于 Node.js (Express) 的简易服务器，主要用于在生产环境部署前端打包后的静态资源（如 Vue、React 构建生成的 `dist` 目录），并提供 API 代理功能以解决跨域问题。

## 功能特性

- **静态资源托管**: 直接将前端构建产物部署并运行。
- **前端路由支持**: 内部集成了 `connect-history-api-fallback`，支持前端 History 路由模式，防止页面刷新出现 404。
- **API 接口代理**: 使用 `http-proxy-middleware` 将带有特定前缀（如 `/api`）的请求转发到真实的后端服务器，完美解决前端跨域限制。

## 目录结构

```text
.
├── public/           # 必须：存放前端打包后的静态文件 (如 index.html, css/, js/)
├── server.js         # 服务器核心代码
├── package.json      # 项目依赖配置
└── README.md         # 项目说明文档
```

## 快速开始

### 1. 安装依赖

确保你的系统已安装 [Node.js](https://nodejs.org/)（**版本要求：Node.js >= 20.18.0**）。然后在当前项目根目录下执行：

```bash
npm install
```

### 2. 准备静态资源

将前端项目打包生成的产物（通常是前端项目 `dist` 文件夹下的所有内容）完整复制到本项目的 `public` 文件夹中。

### 3. 修改配置 (按需)

打开 `server.js`，根据实际情况修改以下配置：

- **服务端口**: 默认监听 `3000` 端口，可修改 `const port = 3000;`。新框架：3000，旧框架：1803    尽量保持一致

### 4. 启动服务

运行以下命令启动服务器：

```bash
node server.js
```

服务启动成功后，控制台会输出 `App listening on port 3000 !`。
此时在浏览器中访问 [http://localhost:3000](http://localhost:3000) 即可查看。
