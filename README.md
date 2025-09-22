# AI 实时聊天系统

基于 Next.js、Clerk 认证和 OpenAI API 的实时 AI 聊天应用。

## 特点

- ✅ **实时 AI 对话** - 基于 GPT-3.5 的智能对话
- ✅ **流式响应** - 实时显示 AI 回复内容
- ✅ **邮箱认证** - 使用 Clerk 提供安全认证
- ✅ **受保护路由** - 聊天功能需要登录才能使用
- ✅ **纯 JavaScript** - 无 TypeScript，易于理解
- ✅ **响应式设计** - 适配各种设备屏幕

## 文件结构

```
/app
  ├── layout.js           # 根布局（ClerkProvider）
  ├── page.js            # 首页（登录入口）
  ├── chat/
  │   └── page.js        # AI 聊天界面（需登录）
  ├── dashboard/
  │   └── page.js        # 用户中心（需登录）
  └── api/
      ├── chat/
      │   └── route.js   # AI 聊天 API
      └── me/
          └── route.js   # 用户信息 API
/components/
  └── ChatInterface.js   # 聊天界面组件
/middleware.js           # 路由保护中间件
/next.config.js         # Next.js 配置
/.env.local             # 环境变量（Clerk + OpenAI 密钥）
```

## 快速开始

### 1. 配置 Clerk

1. 访问 [Clerk Dashboard](https://dashboard.clerk.com)
2. 创建新应用
3. **认证设置**：只开启 `Email` （选择 Email Code 或 Magic Link）
4. 获取密钥

### 2. 设置环境变量

更新 `.env.local`：

```env
# Clerk 认证密钥
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_你的密钥
CLERK_SECRET_KEY=sk_test_你的密钥

# OpenAI API 密钥
OPENAI_API_KEY=sk-你的OpenAI密钥
```

> 📌 **获取 OpenAI API 密钥**：访问 [OpenAI Platform](https://platform.openai.com/api-keys) 创建密钥

### 3. Clerk 控制台配置

⚠️ **重要说明**：

**本地开发无需额外配置！** Clerk 自动支持：
- `http://localhost:*` （所有端口）
- `http://127.0.0.1:*` （所有端口）

**生产环境配置**：

在 Clerk Dashboard 的 **Configure → Domains** 中添加您的生产域名（必须是 HTTPS）：
```
https://your-domain.com
https://your-domain.vercel.app
```

### 4. 启动项目

```bash
npm install
npm run dev
```

访问 http://localhost:3000

## 功能说明

### 首页 (`/`)
- 未登录：显示邮箱登录按钮
- 已登录：显示 AI 聊天入口和用户中心链接

### AI 聊天 (`/chat`)
- 受保护页面，需要登录才能访问
- 实时对话界面，支持流式响应
- 自动保持对话上下文

### 用户中心 (`/dashboard`)
- 受保护页面，显示用户详细信息
- 包括用户 ID、邮箱、注册时间等

### API 端点
- `/api/chat` - AI 聊天 API（流式响应）
- `/api/me` - 获取当前用户信息

### 中间件保护
- `/chat/*` - 需要登录（AI 聊天）
- `/dashboard/*` - 需要登录（用户中心）
- `/api/chat/*` - 需要登录（聊天 API）
- `/api/me/*` - 需要登录（用户 API）
- 其他路由 - 公开访问

## 常见问题

### Q: 遇到 `clerk.shared.lcl.dev` 连接错误？

**方案 1**：清除浏览器缓存和 Cookie

**方案 2**：使用其他浏览器（Chrome/Firefox/Safari）

**方案 3**：添加 hosts 记录（最后手段）
```bash
# Mac/Linux
sudo echo "127.0.0.1 clerk.shared.lcl.dev" >> /etc/hosts
```

### Q: 如何切换端口？

```bash
PORT=3002 npm run dev
```

记得在 Clerk Dashboard 添加新端口到 Allowed Origins 和 Redirect URLs。

### Q: 如何添加更多认证方式？

在 Clerk Dashboard 的 **User & Authentication** 中开启其他提供商（Google、GitHub 等）。

### Q: 如何自定义登录界面？

当前使用 `SignInButton` 的 modal 模式。如需自定义页面，可以：
1. 创建 `/sign-in/[[...sign-in]]/page.js`
2. 使用 `<SignIn />` 组件
3. 更新环境变量添加 `NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in`

## 核心代码

### 中间件保护示例
```javascript
// middleware.js
const isProtectedRoute = createRouteMatcher([
  "/dashboard(.*)",
  "/chat(.*)",
  "/api/me(.*)",
  "/api/chat(.*)"
]);
```

### 获取用户信息
```javascript
// 服务端组件
import { auth, currentUser } from "@clerk/nextjs/server";
const { userId } = await auth();
const user = await currentUser();
```

### 客户端组件
```javascript
// 客户端组件
import { useUser } from "@clerk/nextjs";
const { user } = useUser();
```

## 生产部署

1. 在 Clerk Dashboard 创建生产应用
2. 使用生产密钥（`pk_live_` 和 `sk_live_`）
3. 添加生产域名到 Allowed Origins 和 Redirect URLs
4. 部署到 Vercel/Netlify 等平台

## 许可证

MIT