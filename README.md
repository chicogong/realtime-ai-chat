# AI 实时聊天系统

基于 Next.js、Supabase 和 OpenAI 的极简 AI 聊天应用。

## ✨ 特点

- 🚀 **极简实现** - 仅 5 个核心依赖
- 💬 **实时 AI 对话** - GPT 流式响应
- 📧 **邮箱登录** - 无密码，发送登录链接
- 🔒 **安全认证** - Supabase 身份验证
- 📱 **响应式设计** - 适配所有设备

## 📁 项目结构

```
├── app/
│   ├── layout.js          # 根布局
│   ├── page.js           # 首页（登录）
│   ├── chat/page.js      # AI 聊天页面
│   ├── dashboard/page.js # 用户中心
│   └── api/chat/route.js # 聊天 API
├── components/
│   ├── AuthProvider.js   # 认证上下文
│   └── ChatInterface.js  # 聊天界面
├── lib/
│   └── supabase.js      # Supabase 配置
└── .env.local           # 环境变量
```

## ⚡ 快速开始

### 1. 克隆项目

```bash
git clone <your-repo>
cd realtime-ai-chat
npm install
```

### 2. 配置 Supabase

1. 访问 [supabase.com](https://supabase.com)
2. 创建新项目
3. 获取 API 密钥

### 3. 配置环境变量

创建 `.env.local`：

```env
# Supabase 配置
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key

# OpenAI 配置
OPENAI_API_KEY=sk-your-openai-key
```

### 4. 启动应用

```bash
npm run dev
```

访问 http://localhost:3000

## 📦 依赖说明

### 核心依赖（5个）

```json
{
  "@supabase/supabase-js": "^2.57.4",  // 认证 + 数据库
  "next": "15.5.3",                     // React 框架
  "openai": "^5.22.0",                  // AI 聊天
  "react": "19.1.0",                    // UI 库
  "react-dom": "19.1.0"                 // DOM 渲染
}
```

## 🔧 使用方法

### 1. 邮箱登录
- 输入邮箱地址
- 收取登录链接（检查垃圾邮件）
- 点击链接自动登录

### 2. AI 聊天
- 登录后访问聊天页面
- 输入问题，享受流式 AI 回复
- 支持上下文对话记忆

### 3. 用户中心
- 查看个人信息
- 管理登录状态

## 🌟 技术亮点

### 流式响应
```javascript
// OpenAI 流式输出
const completion = await openai.chat.completions.create({
  model: "gpt-3.5-turbo",
  messages: messages,
  stream: true
});
```

### 无密码认证
```javascript
// Supabase Magic Link
await supabase.auth.signInWithOtp({
  email: userEmail,
  options: { emailRedirectTo: window.location.origin }
});
```

## 🚀 部署

### Vercel（推荐）

```bash
npm install -g vercel
vercel
```

### 其他平台
- Netlify
- Railway
- 自托管

## 💰 成本估算

- **Supabase**: 免费 50,000 用户/月
- **OpenAI**: 按使用量计费
- **Vercel**: 免费部署

## 📄 许可证

MIT License