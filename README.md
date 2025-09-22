# AI Chat - 极简实现

仅 2 个文件，5 个依赖的 AI 聊天应用模板。

## 🚀 极简架构

```
app/
├── layout.js    # 认证 + 布局 (100行)
└── page.js      # 首页登录 (70行)
└── chat/page.js # 聊天演示 (50行)
.env.local       # 配置
package.json     # 依赖
```

## 📦 5个依赖

```json
{
  "@supabase/supabase-js": "认证",
  "next": "框架",
  "openai": "AI",
  "react": "UI",
  "react-dom": "渲染"
}
```

## ⚡ 1分钟启动

```bash
git clone <repo>
cd realtime-ai-chat
npm install
npm run dev
```

访问 http://localhost:3000

## 🔧 配置环境

创建 `.env.local`：

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=xxx
OPENAI_API_KEY=sk-xxx  # 可选，聊天需要
```

获取方式：
- [Supabase](https://supabase.com) - 免费注册
- [OpenAI](https://openai.com) - API 密钥

## 🎯 进入业务开发

当前是**演示模式**，聊天界面显示固定对话。

### 1. 实现真实 AI 聊天

在 `app/chat/page.js` 添加：

```javascript
// 1. 安装依赖（已有）
import OpenAI from 'openai';

// 2. 初始化 OpenAI
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// 3. 创建 API 路由
// app/api/chat/route.js
export async function POST(request) {
  const { messages } = await request.json();

  const completion = await openai.chat.completions.create({
    model: "gpt-3.5-turbo",
    messages: messages,
    stream: true,
  });

  // 流式响应
  const stream = new ReadableStream({
    async start(controller) {
      for await (const chunk of completion) {
        const text = chunk.choices[0]?.delta?.content || "";
        if (text) {
          controller.enqueue(new TextEncoder().encode(text));
        }
      }
      controller.close();
    },
  });

  return new Response(stream, {
    headers: { "Content-Type": "text/plain" },
  });
}

// 4. 前端调用
const response = await fetch('/api/chat', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ messages })
});
```

### 2. 添加数据库

Supabase 自带 PostgreSQL：

```sql
-- 创建消息表
create table messages (
  id bigint primary key generated always as identity,
  user_id uuid references auth.users not null,
  content text not null,
  role text not null,
  created_at timestamp with time zone default now()
);
```

```javascript
// 保存消息
import { useAuth } from './layout';
const { user } = useAuth();

await supabase.from('messages').insert({
  user_id: user.id,
  content: message,
  role: 'user'
});

// 获取历史
const { data } = await supabase
  .from('messages')
  .select('*')
  .eq('user_id', user.id)
  .order('created_at');
```

### 3. 添加功能

基于现有结构扩展：

- **文件上传**: Supabase Storage
- **实时消息**: Supabase Realtime
- **用户管理**: Supabase Auth
- **支付**: Stripe
- **部署**: Vercel

## 🎯 核心优势

- **极简**: 2个主文件，易于理解
- **现代**: Next.js 15 + React 19
- **安全**: Supabase 内置认证
- **免费**: 50,000 用户免费额度
- **快速**: 无配置即可开发

## 🚀 部署

```bash
npm run build
```

部署到 Vercel/Netlify/Railway，5分钟上线。

---

**这是最简模板，专注业务逻辑开发，而非框架配置。**