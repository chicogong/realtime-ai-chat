# Clerk 邮箱登录修复指南

## 快速修复步骤

### 1. 清除浏览器缓存（最重要！）

**Chrome/Edge:**
1. 打开开发者工具 (F12)
2. Application → Storage → Clear site data
3. 或直接访问: chrome://settings/content/all → 删除 localhost 数据

**或使用隐私模式测试**

### 2. 检查 Clerk Dashboard 设置

登录 [Clerk Dashboard](https://dashboard.clerk.com)

**必须开启的设置:**
- Configure → Email, Phone, Username
  - ✅ Email address - 必须启用
  - ✅ Email verification code 或 Email verification link
  - ✅ Email provider 使用 "Clerk (default)"

### 3. 切换浏览器测试

不同浏览器可能有不同的缓存问题：
- Chrome 隐私模式
- Firefox
- Safari
- Edge

### 4. 重启开发服务器

```bash
# 关闭所有运行的服务器
# Ctrl+C 停止当前服务器

# 清除 Next.js 缓存
rm -rf .next

# 重新启动
npm run dev
```

### 5. 更换端口

如果某个端口有缓存问题：
```bash
PORT=3004 npm run dev
# 或
PORT=3005 npm run dev
```

### 6. 添加重定向 URL（可选）

在 `.env.local` 添加：
```env
NEXT_PUBLIC_CLERK_SIGN_IN_FALLBACK_REDIRECT_URL=/
NEXT_PUBLIC_CLERK_SIGN_UP_FALLBACK_REDIRECT_URL=/
```

## 常见问题

### CSP 警告
浏览器控制台的 "Refused to execute inline script" 是 CSP 警告，**不影响 Clerk 功能**，可以忽略。

### 401 循环错误
如果遇到无限 401 错误：
1. 清除 localStorage
2. 清除 cookies
3. 重启服务器

### 测试邮箱
Clerk 支持所有邮箱，包括：
- Gmail
- Outlook
- QQ 邮箱
- 163 邮箱
- 任何有效邮箱

## 最终方案

如果以上都不行，创建新的 Clerk 应用：
1. Clerk Dashboard → Create Application
2. 只选择 Email 认证
3. 获取新密钥
4. 更新 .env.local