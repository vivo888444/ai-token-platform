# AI Token Platform - 部署指南

## 📋 目录

1. [快速部署流程](#快速部署流程)
2. [Supabase 设置](#supabase-设置)
3. [GitHub 仓库创建](#github-仓库创建)
4. [Vercel 部署](#vercel-部署)
5. [自定义域名配置](#自定义域名配置)
6. [后续运营建议](#后续运营建议)

---

## 🚀 快速部署流程

### 预计时间：30分钟
### 预计费用：免费（使用免费额度）

```
步骤 1: Supabase 设置 (10分钟)
    ↓
步骤 2: GitHub 仓库创建 (5分钟)
    ↓
步骤 3: Vercel 部署 (10分钟)
    ↓
步骤 4: 自定义域名 (可选, 5分钟)
```

---

## 🔧 Supabase 设置

### 步骤 1: 创建 Supabase 项目

1. **访问 Supabase**
   ```
   打开浏览器，访问：https://supabase.com
   ```

2. **注册/登录**
   ```
   - 使用 GitHub 账号登录（推荐）
   - 或使用邮箱注册
   ```

3. **创建新项目**
   ```
   点击 "New Project" 按钮
   
   填写信息：
   - Name: AI Token Platform
   - Database Password: 设置一个强密码（记住它！）
   - Region: 选择离你用户最近的区域（亚洲选择 Singapore 或 Tokyo）
   ```

4. **等待项目创建**
   ```
   大约需要 2 分钟
   ```

### 步骤 2: 获取 API 密钥

1. **进入项目设置**
   ```
   点击 "Settings" → "API"
   ```

2. **复制以下信息**
   ```
   ✓ Project URL: https://xxxxx.supabase.co
   ✓ anon public key: eyJhbGc...
   ```

3. **创建 .env 文件**
   ```bash
   # 在项目根目录创建 .env.local 文件
   VITE_SUPABASE_URL=https://xxxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhbGc...
   ```

### 步骤 3: 运行数据库迁移

1. **进入 SQL Editor**
   ```
   在 Supabase Dashboard 点击 "SQL Editor"
   ```

2. **执行迁移脚本**
   ```sql
   -- 复制 /workspace/supabase/migrations/001_initial_schema.sql 的全部内容
   -- 粘贴到 SQL Editor 中
   -- 点击 "Run" 按钮执行
   ```

3. **验证迁移成功**
   ```
   检查左侧菜单：
   ✓ profiles 表已创建
   ✓ token_transactions 表已创建
   ✓ packages 表已创建
   ✓ orders 表已创建
   ✓ announcements 表已创建
   ✓ tools 表已创建
   ```

### 步骤 4: 配置认证设置

1. **进入 Authentication 设置**
   ```
   点击 "Authentication" → "Settings"
   ```

2. **配置 Site URL**
   ```
   Site URL: https://your-project.vercel.app
   （稍后会在 Vercel 部署后更新）
   ```

3. **启用邮箱确认**（可选）
   ```
   建议开启以确保用户邮箱真实
   ```

---

## 📦 GitHub 仓库创建

### 步骤 1: 创建 GitHub 仓库

1. **访问 GitHub**
   ```
   https://github.com
   ```

2. **创建新仓库**
   ```
   点击右上角 "+" → "New repository"
   
   填写：
   - Repository name: ai-token-platform
   - Description: AI Token - AI工具平台
   - Public / Private: 根据需要选择
   - 勾选 "Add a README file"
   ```

3. **上传代码**
   ```bash
   # 在项目目录执行
   cd /workspace
   
   # 初始化 Git（如果还没有）
   git init
   
   # 添加所有文件
   git add .
   
   # 提交
   git commit -m "Initial commit - AI Token Platform"
   
   # 添加远程仓库（替换为你的仓库地址）
   git remote add origin https://github.com/你的用户名/ai-token-platform.git
   
   # 推送
   git branch -M main
   git push -u origin main
   ```

---

## 🌐 Vercel 部署

### 步骤 1: 连接 Vercel

1. **访问 Vercel**
   ```
   https://vercel.com
   ```

2. **登录**
   ```
   使用 GitHub 账号登录（推荐）
   ```

3. **导入项目**
   ```
   点击 "Add New" → "Project"
   选择你刚创建的 GitHub 仓库
   ```

### 步骤 2: 配置环境变量

在 Vercel 项目设置中，添加以下环境变量：

```bash
# 在 Vercel Dashboard → Settings → Environment Variables

VITE_SUPABASE_URL = https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY = eyJhbGc...
```

### 步骤 3: 部署

1. **点击 Deploy**
   ```
   Vercel 会自动检测框架（Next.js 或 Vite）
   ```

2. **等待部署完成**
   ```
   大约 1-2 分钟
   ```

3. **获取部署 URL**
   ```
   部署成功后，你会获得一个 URL：
   https://your-project.vercel.app
   ```

### 步骤 4: 更新 Supabase 配置

回到 Supabase Dashboard，更新 Site URL：

```
Authentication → Settings → Site URL
设置为: https://your-project.vercel.app
```

---

## 🎯 自定义域名配置

### 购买域名

推荐域名注册商：
- 阿里云域名（国内）
- 腾讯云域名（国内）
- Cloudflare（国外，便宜）

域名价格：.com/.cn 通常 50-100元/年

### Vercel 域名配置

1. **进入域名设置**
   ```
   Vercel Dashboard → 项目 → Settings → Domains
   ```

2. **添加域名**
   ```
   输入你的域名：ai-token.com
   点击 "Add"
   ```

3. **配置 DNS**
   
   **如果使用 Cloudflare：**
   ```
   添加 CNAME 记录：
   - Name: www
   - Target: cname.vercel-dns.com
   ```

   **如果使用阿里云/腾讯云：**
   ```
   添加 CNAME 记录：
   - 主机记录: www
   - 记录值: cname.vercel-dns.com
   ```

4. **验证配置**
   ```
   点击 "Refresh" 验证 DNS 生效
   通常需要 5-30 分钟
   ```

5. **配置主域名重定向**
   ```
   将 ai-token.com 重定向到 www.ai-token.com
   或配置根域名直接访问
   ```

---

## 📊 后续运营建议

### 1. 支付系统集成

当前版本未集成支付系统，建议后续添加：

**推荐方案：**
- **Stripe** (国际支付)
  - 支持信用卡、Apple Pay、Google Pay
  - 手续费：2.9% + $0.30
  - 注册：https://stripe.com

- **Paddle** (推荐)
  - 支持多种支付方式
  - 自动处理税务
  - 注册：https://paddle.com

**集成步骤：**
```typescript
// 安装 Stripe SDK
npm install @stripe/stripe-js stripe

// 在 Vercel 添加环境变量
STRIPE_SECRET_KEY = sk_live_xxxxx
VITE_STRIPE_PUBLIC_KEY = pk_live_xxxxx

// 创建支付 API
// 参考：/api/payment/create-checkout-session
```

### 2. 监控和分析

**推荐工具：**

- **Vercel Analytics** (免费)
  - 内置于 Vercel
  - 监控访问量和性能

- **Google Analytics**
  - 用户行为分析
  - 注册：https://analytics.google.com

- **Sentry** (错误追踪)
  - 监控前端错误
  - 注册：https://sentry.io

### 3. 邮件服务

当前版本使用 Supabase 内置邮件，如需自定义：

**推荐：**
- **Resend** (推荐，简单易用)
  - 注册：https://resend.com
  - 免费额度：3000封/天

- **SendGrid**
  - 更强大的邮件服务
  - 注册：https://sendgrid.com

### 4. 性能优化

**Vercel 自动优化：**
- 全球 CDN 分发
- 自动压缩
- 边缘缓存

**手动优化：**
```typescript
// 添加图片优化
npm install @vercel/image-optimization

// 使用 WebP/AVIF 格式
// 懒加载图片
```

### 5. 安全加固

**已完成：**
- ✅ HTTPS 自动启用
- ✅ CORS 配置
- ✅ JWT 认证

**建议添加：**
```typescript
// 速率限制
npm install express-rate-limit

// 输入验证
npm install zod

// XSS 防护
// React 自动防护
```

### 6. 备份策略

**Supabase 自动备份：**
- 免费版：每天自动备份
- Pro 版：实时备份

**手动备份：**
```bash
# 导出数据
pg_dump -h db.xxxxx.supabase.co -U postgres -d postgres > backup.sql

# 定期执行（建议每周）
```

### 7. SEO 优化

更新 `/workspace/index.html`：

```html
<title>AI Token - AI工具平台</title>
<meta name="description" content="一站式AI创作平台，提供图片生成、视频编辑、语音克隆等多种AI工具">
<meta name="keywords" content="AI, 人工智能, 图片生成, 视频编辑, 语音克隆">

<!-- Open Graph -->
<meta property="og:title" content="AI Token - AI工具平台">
<meta property="og:description" content="一站式AI创作平台">
<meta property="og:type" content="website">
```

---

## 🆘 常见问题

### Q1: 部署失败怎么办？

**解决方案：**
1. 检查环境变量是否正确配置
2. 查看 Vercel 部署日志
3. 确认 Supabase URL 和 Key 正确

### Q2: 数据库连接失败？

**解决方案：**
1. 确认 Supabase 项目状态是 "Active"
2. 检查 RLS 策略是否正确
3. 查看 Supabase 日志

### Q3: 邮箱认证不工作？

**解决方案：**
1. 检查 Supabase 的 Site URL 配置
2. 确认邮件模板设置正确
3. 查看用户邮箱的垃圾箱

### Q4: 如何升级到生产环境？

**步骤：**
1. 从 Vercel Hobby 升级到 Pro（可选）
2. 配置自定义域名
3. 集成真实支付系统
4. 设置监控和告警
5. 配置自动备份

---

## 📞 技术支持

- **文档**: https://supabase.com/docs
- **Vercel**: https://vercel.com/docs
- **社区**: https://github.com/你的用户名/ai-token-platform/discussions

---

## ✅ 部署检查清单

部署完成后，确认以下内容：

- [ ] Supabase 项目已创建并运行
- [ ] 数据库表已创建
- [ ] GitHub 仓库已推送
- [ ] Vercel 部署成功
- [ ] 环境变量已配置
- [ ] 可以访问网站首页
- [ ] 可以注册新用户
- [ ] 可以登录账号
- [ ] 管理员后台可访问
- [ ] （可选）自定义域名已配置

---

## 🎉 恭喜！

你的 AI Token 平台已经部署成功！

**下一步：**
1. 测试所有功能
2. 添加真实支付系统（可选）
3. 开始运营你的 AI 平台！

**项目地址**: https://github.com/你的用户名/ai-token-platform
**演示地址**: https://your-project.vercel.app

如有任何问题，随时询问！
