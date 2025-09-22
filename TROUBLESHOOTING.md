# Clerk 故障排查指南

## 🚨 无法发送邮箱验证码？

### 1. 检查 Clerk Dashboard 邮箱设置

**路径：** `Configure → Email, Phone, Username`

确保以下设置：
- ✅ **Email address** - 已启用
- ✅ **Verification strategy** - 选择了 Email verification code 或 link
- ✅ **Email provider** - 使用 "Clerk (Default)"

### 2. 检查应用模式

在 Dashboard 顶部检查：
- **Development** 模式 - 使用 `pk_test_` 密钥
- **Production** 模式 - 使用 `pk_live_` 密钥

确保 `.env.local` 中的密钥与模式匹配！

### 3. 域名白名单

**路径：** `Configure → Domains`

⚠️ **重要**：Clerk Dashboard 只支持添加 HTTPS 域名！

对于本地开发，Clerk 会自动允许以下域名：
- `http://localhost:*` （所有端口）
- `http://127.0.0.1:*` （所有端口）

**无需手动添加 localhost！** Clerk 默认就支持本地开发。

如果部署到生产环境，添加：
```
https://your-domain.com
https://your-domain.vercel.app
```

### 4. 清除缓存

```bash
# 1. 停止服务器
# 2. 删除 .next 文件夹
rm -rf .next

# 3. 清除浏览器缓存
# 4. 重启服务器
npm run dev
```

### 5. 测试不同浏览器

- Chrome 无痕模式
- Firefox
- Safari

### 6. 检查控制台错误

打开浏览器开发者工具（F12），查看：
- Console 标签 - 是否有红色错误
- Network 标签 - 是否有失败的请求

## 📧 支持的邮箱

Clerk 支持所有邮箱，包括：
- Gmail
- Outlook/Hotmail
- QQ 邮箱
- 163/126 邮箱
- 企业邮箱

## 🔧 环境变量检查

确保 `.env.local` 格式正确：

```env
# 注意：没有引号，没有空格
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_你的密钥
CLERK_SECRET_KEY=sk_test_你的密钥
```

## 🌐 hosts 文件（最后手段）

如果遇到 `clerk.shared.lcl.dev` 错误：

**Mac/Linux:**
```bash
sudo nano /etc/hosts
# 添加：
127.0.0.1 clerk.shared.lcl.dev
```

**Windows (管理员权限):**
编辑 `C:\Windows\System32\drivers\etc\hosts`

## 💡 快速测试

1. 访问 http://localhost:3000/test 查看诊断信息
2. 确认 Clerk 已加载
3. 确认环境变量已设置
4. 尝试登录

## 🆘 还是不行？

1. 创建新的 Clerk 应用
2. 只开启 Email 认证
3. 使用新的密钥
4. 重新测试

或者考虑使用其他认证方案：
- Supabase Auth
- NextAuth.js
- Firebase Auth