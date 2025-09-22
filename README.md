# AI 同声传译系统

基于 Next.js、Clerk 认证的 AI 同声传译应用。

## ✨ 特点

- 🎤 **AI 同声传译** - 实时语音识别和翻译
- 🔑 **多种登录** - 支持邮箱、Google、GitHub、微信等
- 🔒 **安全认证** - Clerk 统一身份验证
- 📱 **响应式设计** - 适配所有设备
- 🚀 **极简实现** - 仅 3 个文件

## 📁 项目结构

```
├── app/
│   ├── layout.js           # Clerk 认证 + 布局
│   ├── page.js            # 首页登录
│   └── interpreter/page.js # 同声传译界面
├── public/
│   └── interpreter.html    # 传译界面HTML
├── .env.local             # 环境配置
└── package.json           # 依赖配置
```

## ⚡ 快速开始

### 1. 克隆项目

```bash
git clone <repo>
cd realtime-ai-chat
npm install
npm run dev
```

### 2. 配置环境变量

创建 `.env.local`：

```env
# Clerk 配置
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_your-publishable-key
CLERK_SECRET_KEY=sk_test_your-secret-key

# 可选配置
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/interpreter
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/interpreter
```

获取方式：访问 [clerk.com](https://clerk.com) 免费注册

### 3. 启动应用

访问 http://localhost:3000

## 🔧 使用方法

1. **邮箱登录** - 输入邮箱，收取登录链接
2. **进入传译** - 点击"进入同声传译"
3. **选择语言** - 设置识别语言和输出语言
4. **开始翻译** - 点击"开始翻译"开始实时传译

## 🎯 功能说明

### 当前状态
- ✅ 用户认证系统
- ✅ 传译界面布局
- ✅ 语言选择功能
- 🔄 模拟翻译演示

### 进入生产开发

要实现真实的语音传译功能，需要集成：

1. **语音识别服务**
   - 腾讯云 ASR
   - 百度语音识别
   - 科大讯飞
   - Azure Speech

2. **翻译服务**
   - 腾讯翻译君
   - 百度翻译
   - Google Translate
   - Azure Translator

3. **语音合成**
   - 腾讯云 TTS
   - 百度语音合成
   - Azure Speech

### 示例集成代码

```javascript
// 语音识别
const recognition = new webkitSpeechRecognition();
recognition.lang = 'zh-CN';
recognition.onresult = (event) => {
  const text = event.results[0][0].transcript;
  translateText(text);
};

// 调用翻译API
async function translateText(text) {
  const response = await fetch('/api/translate', {
    method: 'POST',
    body: JSON.stringify({ text, from: 'zh', to: 'en' })
  });
  const result = await response.json();
  displayTranslation(result.translation);
}

// 语音合成
function speakText(text) {
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  speechSynthesis.speak(utterance);
}
```

## 📦 依赖说明

仅 5 个核心依赖：
- `@supabase/supabase-js` - 认证
- `next` - 框架
- `react` - UI
- `react-dom` - 渲染
- (语音服务 SDK)

## 🚀 部署

```bash
npm run build
```

部署到 Vercel/Netlify，5分钟上线。

## 💡 扩展方向

- **多人房间** - 支持多用户同时传译
- **会议记录** - 保存传译历史
- **专业术语库** - 定制化翻译
- **实时字幕** - 视频会议字幕
- **语音克隆** - 保持说话人音色

---

**极简模板，专注业务开发，快速上线！**