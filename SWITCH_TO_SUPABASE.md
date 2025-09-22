# 切换到 Supabase Auth（推荐）

由于 Clerk 的 clerk.shared.lcl.dev 域名问题，建议切换到 Supabase。

## 为什么选择 Supabase？

✅ **没有域名问题** - 不需要修改 hosts
✅ **中国可访问** - 没有连接问题
✅ **免费额度充足** - 50,000 月活用户
✅ **支持邮箱登录** - Magic Link 和验证码
✅ **更简单** - 配置更少

## 快速切换步骤

### 1. 安装 Supabase
```bash
npm install @supabase/supabase-js @supabase/auth-helpers-nextjs
```

### 2. 创建 Supabase 项目
1. 访问 https://supabase.com
2. 创建新项目（免费）
3. 获取 API 密钥

### 3. 更新环境变量
```env
NEXT_PUBLIC_SUPABASE_URL=你的项目URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=你的anon密钥
```

### 4. 替换认证代码

创建 `/lib/supabase.js`:
```javascript
import { createClient } from '@supabase/supabase-js'

export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
)
```

### 5. 登录组件
```javascript
import { supabase } from '../lib/supabase'

// 邮箱登录
const { error } = await supabase.auth.signInWithOtp({
  email: 'user@example.com',
})
```

## 立即使用？

如果您想立即切换到 Supabase，我可以帮您：
1. 完整替换所有 Clerk 代码
2. 设置 Supabase 认证
3. 保持相同的功能

Supabase 是更好的选择，没有这些连接问题。