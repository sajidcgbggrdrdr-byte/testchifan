# 云转 (Yún Zhuǎn) - 智能URL分流器

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/sajidcgbggrdrdr-byte/testchifan)

一个简约的URL短链接服务，可将用户随机重定向到多个目标URL之一。

云转 (Yún Zhuǎn) 是一个极简主义风格的URL分流工具。它允许用户创建一个唯一的短链接，并在该短链接下关联多个目标URL。当任何用户访问这个短链接时，系统会从目标URL列表中随机选择一个进行重定向。此应用旨在为A/B测试、流量分配或在多个相似资源间负载均衡提供一个简单、快速且高效的解决方案。

## ✨ 主要功能

-   **创建短链接**: 自动生成唯一的短链接。
-   **URL分流**: 在一个短链接下添加多个目标URL。
-   **随机重定向**: 访问短链接时，随机跳转到其中一个目标URL。
-   **链接管理**: 轻松复制和删除已创建的短链接。
-   **即时反馈**: 通过Toast通知用户操作状态。
-   **极简设计**: 干净、美观、注重用户体验的界面。

## 🚀 技术栈

-   **前端**:
    -   [React](https://react.dev/) - 用于构建用户界面的JavaScript库。
    -   [Vite](https://vitejs.dev/) - 下一代前端构建工具。
    -   [Tailwind CSS](https://tailwindcss.com/) - 一个功能类优先的CSS框架。
    -   [shadcn/ui](https://ui.shadcn.com/) - 设计精美的可重用组件。
    -   [Lucide React](https://lucide.dev/) - 简单、美观的图标库。
    -   [Framer Motion](https://www.framer.com/motion/) - 用于React的生产级动画库。
    -   [Zustand](https://zustand-demo.pmnd.rs/) - 小巧、快速、可扩展的状态管理方案。
    -   [Sonner](https://sonner.emilkowal.ski/) - 一个固执己见的Toast组件。
-   **后端**:
    -   [Cloudflare Workers](https://workers.cloudflare.com/) - 用于运行后端逻辑的无服务器平台。
    -   [Hono](https://hono.dev/) - 轻量、简单、超快的Web框架。
    -   [Durable Objects](https://developers.cloudflare.com/workers/learning/using-durable-objects/) - 用于有状态协调的Cloudflare存储。
-   **语言与工具**:
    -   [TypeScript](https://www.typescriptlang.org/) - 强类型的JavaScript超集。
    -   [Zod](https://zod.dev/) - TypeScript优先的模式验证库。

## 🏁 开始使用

请确保您的开发环境中已安装 [Node.js](https://nodejs.org/) (v18.0.0 或更高版本) 和 [Bun](https://bun.sh/)。

### 1. 克隆仓库

```bash
git clone https://github.com/your-username/yun_zhuan_url_rotator.git
cd yun_zhuan_url_rotator
```

### 2. 安装依赖

我们推荐使用 `bun` 进行依赖管理。

```bash
bun install
```

### 3. 本地开发

要同时运行前端Vite开发服务器和后端Wrangler服务，请运行：

```bash
wrangler dev
```

此命令将启动本地开发环境，您可以在浏览器中访问 `http://localhost:8788` 查看应用。

## 🔧 使用方法

1.  **访问主页**: 打开应用后，您会看到一个简洁的界面。
2.  **添加URL**: 在输入框中输入您想要分流的目标URL。您可以点击“添加URL”按钮来增加更多的输入框。
3.  **生成短链**: 填写完所有目标URL后，点击“生成短链”按钮。
4.  **复制链接**: 系统会立即生成一个唯一的短链接并显示在列表中。您可以点击旁边的“复制”按钮来分享它。
5.  **管理链接**: 所有创建的链接都会显示在下方的列表中，您可以随时复制或删除它们。

## 部署

此项目已预先配置为可轻松部署到 Cloudflare Workers。

### 1. 登录 Wrangler

首先，确保您已通过Wrangler CLI登录到您的Cloudflare账户：

```bash
wrangler login
```

### 2. 部署应用

运行以下命令来构建并部署您的应用程序：

```bash
bun run deploy
```

Wrangler将处理构建过程、上传资源并将您的应用部署到Cloudflare的全球网络上。部署完成后，您将获得一个可公开访问的URL。

或者，您也可以通过点击下方的按钮一键部署：

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/sajidcgbggrdrdr-byte/testchifan)

## 🤝 贡献

欢迎对本项目做出贡献！如果您有任何想法、建议或发现错误，请随时创建Issue或提交Pull Request。

1.  Fork 本仓库
2.  创建您的功能分支 (`git checkout -b feature/AmazingFeature`)
3.  提交您的更改 (`git commit -m 'Add some AmazingFeature'`)
4.  推送到分支 (`git push origin feature/AmazingFeature`)
5.  打开一个 Pull Request

## 📄 许可证

本项目采用 MIT 许可证。详情请见 `LICENSE` 文件。