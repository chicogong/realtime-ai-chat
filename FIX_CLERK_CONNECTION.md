# 修复 clerk.shared.lcl.dev 连接错误

## 方案 1：添加 hosts 记录（推荐）

### Mac/Linux:
```bash
sudo nano /etc/hosts
```

添加这一行：
```
127.0.0.1 clerk.shared.lcl.dev
```

保存并退出（Ctrl+X, Y, Enter）

### Windows (管理员权限):
1. 打开记事本（以管理员身份运行）
2. 打开文件：`C:\Windows\System32\drivers\etc\hosts`
3. 添加：`127.0.0.1 clerk.shared.lcl.dev`
4. 保存

**注意**：这不会影响其他项目，只是告诉系统 clerk.shared.lcl.dev 指向本地。

## 方案 2：使用 ngrok（无需修改 hosts）

```bash
# 安装 ngrok
npm install -g ngrok

# 启动你的应用
npm run dev

# 新终端窗口运行
ngrok http 3000
```

使用 ngrok 提供的 HTTPS URL 访问。

## 方案 3：禁用 Clerk 的开发域名

在 `.env.local` 添加：
```env
NEXT_PUBLIC_CLERK_DOMAIN=""
NEXT_PUBLIC_CLERK_IS_SATELLITE=false
```

## 方案 4：使用替代认证方案

### NextAuth.js（免费、简单）

```bash
npm install next-auth
```

创建 `/app/api/auth/[...nextauth]/route.js`:
```javascript
import NextAuth from 'next-auth'
import EmailProvider from 'next-auth/providers/email'

export const authOptions = {
  providers: [
    EmailProvider({
      server: process.env.EMAIL_SERVER,
      from: process.env.EMAIL_FROM,
    }),
  ],
}

const handler = NextAuth(authOptions)
export { handler as GET, handler as POST }
```

### Supabase Auth（免费额度充足）

```bash
npm install @supabase/supabase-js
```

优点：
- 无需修改 hosts
- 免费额度：50,000 月活用户
- 支持邮箱验证码
- 中国可访问

## 方案 5：临时解决方案

使用 Chrome 启动参数绕过：
```bash
# Mac
open -a "Google Chrome" --args --ignore-certificate-errors --allow-insecure-localhost

# Windows
chrome.exe --ignore-certificate-errors --allow-insecure-localhost
```

⚠️ **仅用于开发环境！**

## 最简单的解决方案

**修改 hosts 文件是最简单且不影响其他项目的方案。**

添加后记得：
1. 清除浏览器缓存
2. 重启浏览器
3. 重启开发服务器