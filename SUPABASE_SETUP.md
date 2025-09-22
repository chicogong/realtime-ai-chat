# Supabase 设置指南

## ✨ 为什么选择 Supabase？

- ✅ **没有连接问题** - 不需要修改 hosts 文件
- ✅ **免费额度充足** - 50,000 月活用户
- ✅ **中国可访问** - 稳定可靠
- ✅ **配置简单** - 几分钟完成

## 📋 快速设置步骤

### 1. 创建 Supabase 项目

1. 访问 https://supabase.com
2. 点击 **Start your project**
3. 使用 GitHub 登录（推荐）或邮箱注册
4. 创建新项目：
   - Project name: `realtime-chat`（或任意名称）
   - Database Password: 设置一个强密码
   - Region: 选择最近的区域（建议选择新加坡 Southeast Asia）

### 2. 获取 API 密钥

项目创建后，进入项目主页：

1. 点击左侧菜单 **Settings** → **API**
2. 复制以下信息：
   - **Project URL**: `https://xxxxx.supabase.co`
   - **anon public**: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`

### 3. 配置邮箱认证

在 Supabase Dashboard：

1. 点击左侧 **Authentication** → **Providers**
2. **Email** 应该默认已启用
3. 点击 **Email** 设置：
   - ✅ Enable Email provider
   - ✅ Enable Email Confirmations（可选）

### 4. 更新环境变量

在 `.env.local` 文件中：

```env
# Supabase 配置
NEXT_PUBLIC_SUPABASE_URL=https://你的项目.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=你的anon密钥

# OpenAI API 密钥
OPENAI_API_KEY=你的OpenAI密钥
```

### 5. 启动应用

```bash
# 重启服务器
npm run dev
```

访问 http://localhost:3003

## 🎉 测试登录

1. 在首页输入邮箱
2. 点击"发送登录链接"
3. 检查邮箱（可能在垃圾邮件中）
4. 点击邮件中的链接
5. 自动登录成功！

## 📧 邮件配置（可选）

如果想自定义邮件模板：

1. Supabase Dashboard → **Authentication** → **Email Templates**
2. 可以自定义：
   - Magic Link（登录链接）
   - Confirm signup（注册确认）
   - Reset password（重置密码）

## 🔧 高级设置

### 自定义邮件发送者

免费版使用 Supabase 默认邮件服务器。如需自定义：

1. **Settings** → **Auth** → **SMTP Settings**
2. 配置您自己的 SMTP 服务器

### 添加 Google/GitHub 登录

1. **Authentication** → **Providers**
2. 启用 Google 或 GitHub
3. 按照指引配置 OAuth

## ❓ 常见问题

### 邮件收不到？

1. 检查垃圾邮件文件夹
2. 确保邮箱地址正确
3. 等待 1-2 分钟（首次可能较慢）

### 登录链接过期？

默认 1 小时有效，可在 **Auth** → **Settings** 修改

### 需要付费吗？

免费版足够个人项目使用：
- 50,000 月活用户
- 500MB 数据库
- 1GB 文件存储

## 🚀 完成！

现在您的应用已经使用 Supabase 认证，没有任何连接问题！

享受开发！