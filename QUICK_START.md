# 🚀 GitHub & Vercel 快速部署指南

## 第一部分：推送到 GitHub

### 步骤 1: 创建 GitHub 仓库

1. **打开浏览器访问 GitHub**
   ```
   https://github.com
   ```

2. **登录你的 GitHub 账号**（如果没有请先注册）

3. **创建新仓库**
   - 点击右上角的 **"+"** 按钮
   - 选择 **"New repository"**
   - 填写以下信息：
     ```
     Repository name: ai-token-platform
     Description: AI Token - AI工具平台
     选择 Public（公开仓库）
     ✅ 勾选 "Add a README file"
     ```
   - 点击 **"Create repository"**

### 步骤 2: 推送代码

创建仓库后，GitHub 会显示推送指南，执行以下命令：

```bash
# 在你的项目目录中运行：

# 1. 添加远程仓库（将 YOUR_USERNAME 替换为你的 GitHub 用户名）
git remote add origin https://github.com/YOUR_USERNAME/ai-token-platform.git

# 2. 重命名分支为 main（可选）
git branch -M main

# 3. 推送代码
git push -u origin main
```

### 步骤 3: 验证推送成功

刷新 GitHub 仓库页面，你应该能看到所有代码文件。

---

## 第二部分：Vercel 部署

### 步骤 1: 访问 Vercel

1. **打开浏览器访问 Vercel**
   ```
   https://vercel.com
   ```

2. **使用 GitHub 账号登录**
   - 点击 "Sign Up" 或 "Login"
   - 选择 "Continue with GitHub"
   - 授权 Vercel 访问你的 GitHub

### 步骤 2: 创建新项目

1. **在 Vercel Dashboard 中**
   - 点击 **"Add New..."** 按钮
   - 选择 **"Project"**

2. **选择仓库**
   - 在列表中找到 **"ai-token-platform"**
   - 点击 **"Import"** 按钮

### 步骤 3: 配置项目

1. **Framework Preset**
   - Vercel 通常会自动检测为 **"Vite"**
   - 如果不是，手动选择 **"Vite"**

2. **Root Directory**
   - 保持默认（`./`）

3. **Build Command**
   - 保持默认（`npm run build`）

4. **Output Directory**
   - 保持默认（`dist`）

### 步骤 4: 添加环境变量

在 **"Environment Variables"** 部分，点击 **"Add** 并添加：

```
Name: VITE_SUPABASE_URL
Value: https://your-project.supabase.co
（这个值等你在Supabase创建项目后填入）

Name: VITE_SUPABASE_ANON_KEY
Value: eyJhbGc...（你的anon key）
（这个值等你在Supabase创建项目后填入）
```

⚠️ **重要提示**: 现在可以先不填 Supabase 的值，先部署成功，之后再配置。

### 步骤 5: 开始部署

1. 点击 **"Deploy"** 按钮

2. **等待部署**（约 1-2 分钟）

3. 部署成功后，你会看到：
   ```
   ✅ Deployed to Production
   🌐 https://ai-token-platform.vercel.app
   ```

4. **访问你的网站**
   - 点击链接查看效果

---

## 第三部分：配置 Supabase

### 步骤 1: 创建 Supabase 项目

1. **访问 Supabase**
   ```
   https://supabase.com
   ```

2. **登录**（推荐使用 GitHub 账号）

3. **创建新项目**
   - 点击 **"New Project"**
   - 填写：
     ```
     Name: AI Token Platform
     Database Password: 记住这个密码！
     Region: 选择亚洲区域（如 Singapore）
     ```
   - 点击 **"Create new project"**

4. **等待项目创建**（约 2 分钟）

### 步骤 2: 获取 API 密钥

1. 项目创建成功后，进入 **"Settings"** → **"API"**

2. **复制以下信息**：
   - **Project URL**: `https://xxxxx.supabase.co`
   - **anon public key**: 以 `eyJ...` 开头的一大串字符

### 步骤 3: 运行数据库脚本

1. 在 Supabase Dashboard 中，点击 **"SQL Editor"**

2. **复制以下 SQL** 并执行：
   
   ```sql
   -- AI Platform Database Schema

   -- Enable UUID extension
   CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

   -- Profiles table
   CREATE TABLE IF NOT EXISTS public.profiles (
       id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
       username TEXT,
       email TEXT,
       token_balance INTEGER DEFAULT 260,
       role TEXT DEFAULT 'user' CHECK (role IN ('user', 'admin')),
       created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
       updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   -- Token transactions table
   CREATE TABLE IF NOT EXISTS public.token_transactions (
       id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
       user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
       amount INTEGER NOT NULL,
       type TEXT NOT NULL CHECK (type IN ('recharge', 'consume', 'gift')),
       description TEXT,
       created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   -- Packages table
   CREATE TABLE IF NOT EXISTS public.packages (
       id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
       name TEXT NOT NULL,
       price NUMERIC(10, 2) NOT NULL,
       token_amount INTEGER NOT NULL,
       discount NUMERIC(5, 2) DEFAULT 1.00,
       is_active BOOLEAN DEFAULT TRUE,
       created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   -- Orders table
   CREATE TABLE IF NOT EXISTS public.orders (
       id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
       order_no TEXT UNIQUE NOT NULL,
       user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
       package_id UUID REFERENCES public.packages(id) ON DELETE SET NULL,
       amount NUMERIC(10, 2) NOT NULL,
       token_amount INTEGER NOT NULL,
       status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'failed', 'refunded')),
       payment_method TEXT,
       created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   -- Announcements table
   CREATE TABLE IF NOT EXISTS public.announcements (
       id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
       title TEXT NOT NULL,
       content TEXT NOT NULL,
       is_pinned BOOLEAN DEFAULT FALSE,
       is_active BOOLEAN DEFAULT TRUE,
       created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
       updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   -- Tools table
   CREATE TABLE IF NOT EXISTS public.tools (
       id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
       name TEXT NOT NULL,
       description TEXT,
       icon TEXT,
       category TEXT,
       token_cost INTEGER DEFAULT 10,
       is_enabled BOOLEAN DEFAULT TRUE,
       usage_count INTEGER DEFAULT 0,
       created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   -- 启用 RLS
   ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
   ALTER TABLE public.token_transactions ENABLE ROW LEVEL SECURITY;
   ALTER TABLE public.packages ENABLE ROW LEVEL SECURITY;
   ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
   ALTER TABLE public.announcements ENABLE ROW LEVEL SECURITY;
   ALTER TABLE public.tools ENABLE ROW LEVEL SECURITY;

   -- 创建 RLS 策略（允许所有人读取）
   CREATE POLICY "Allow all reads on profiles" ON public.profiles FOR SELECT USING (true);
   CREATE POLICY "Allow all reads on packages" ON public.packages FOR SELECT USING (true);
   CREATE POLICY "Allow all reads on announcements" ON public.announcements FOR SELECT USING (true);
   CREATE POLICY "Allow all reads on tools" ON public.tools FOR SELECT USING (true);

   -- 插入默认数据
   INSERT INTO public.packages (name, price, token_amount, discount) VALUES
       ('免费版', 0, 260, 1.00),
       ('基础版', 99, 4500, 0.98),
       ('专业版', 299, 11200, 0.95),
       ('企业版', 999, 22700, 0.90);

   INSERT INTO public.tools (name, description, icon, category, token_cost) VALUES
       ('图片生成', '输入提示词，秒级生成商业级图片', 'Image', 'AI工具', 10),
       ('图片编辑', '去水印、换背景、抠图等9种功能', 'Image', 'AI工具', 5),
       ('视频生成', '文生视频、图生视频', 'Video', 'AI工具', 50),
       ('视频编辑', '数字人口播、动作迁移', 'Video', 'AI工具', 30),
       ('语音克隆', '精准克隆音色，支持任意文字转语音', 'Mic', 'AI工具', 20),
       ('一键商详', '手机壳渲染、钻戒精修', 'Package', '高效电商', 15);

   -- 自动创建用户 profile 的函数
   CREATE OR REPLACE FUNCTION public.handle_new_user()
   RETURNS TRIGGER AS $$
   BEGIN
       INSERT INTO public.profiles (id, email, username)
       VALUES (
           NEW.id,
           NEW.email,
           COALESCE(NEW.raw_user_meta_data->>'username', split_part(NEW.email, '@', 1))
       );
       RETURN NEW;
   END;
   $$ LANGUAGE plpgsql SECURITY DEFINER;

   CREATE TRIGGER on_auth_user_created
       AFTER INSERT ON auth.users
       FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
   ```

3. 点击 **"Run"** 按钮执行

4. 验证成功：左侧菜单应显示所有表

### 步骤 4: 更新 Vercel 环境变量

1. 回到 **Vercel Dashboard**
2. 进入你的项目 → **Settings** → **Environment Variables**
3. 更新以下变量：
   ```
   VITE_SUPABASE_URL = https://xxxxx.supabase.co（你的 Supabase URL）
   VITE_SUPABASE_ANON_KEY = eyJ...（你的 anon key）
   ```
4. 点击 **"Save"**
5. 进入 **"Deployments"** 标签
6. 点击最新部署旁边的 **"..."** 按钮
7. 选择 **"Redeploy"**

### 步骤 5: 配置 Supabase 认证

1. 在 Supabase Dashboard 中
2. 进入 **"Authentication"** → **"Settings"**
3. 在 **"Site URL"** 中填入你的 Vercel 域名：
   ```
   https://ai-token-platform.vercel.app
   ```
4. 点击 **"Save"**

---

## 第四部分：设置管理员

### 创建管理员账号

1. 在你的网站注册一个新账号
2. 在 Supabase 中执行以下 SQL：
   ```sql
   UPDATE public.profiles 
   SET role = 'admin' 
   WHERE email = '你的管理员邮箱';
   ```
3. 现在你可以用这个账号登录管理员后台了！

---

## ✅ 验证清单

部署完成后，确认以下功能正常：

- [ ] 网站首页可以访问
- [ ] 可以注册新用户
- [ ] 可以登录账号
- [ ] 侧边栏导航正常
- [ ] 可以访问管理员后台 (/admin/login)
- [ ] 管理员可以登录

---

## 🆘 常见问题

### Q1: 部署失败？

**检查项**：
1. 环境变量是否正确配置
2. GitHub 仓库是否包含所有文件
3. 查看 Vercel 部署日志

### Q2: 注册/登录不工作？

**检查项**：
1. Supabase URL 和 Key 是否正确
2. Site URL 是否配置正确
3. 查看浏览器控制台错误信息

### Q3: 数据库表不存在？

**检查项**：
1. SQL 是否成功执行
2. 表是否在正确的 schema（public）中
3. RLS 策略是否创建

---

## 🎉 恭喜！

你的 AI Token 平台已经部署成功！

**网站地址**: https://ai-token-platform.vercel.app  
**GitHub 仓库**: https://github.com/YOUR_USERNAME/ai-token-platform

如果遇到任何问题，请参考 [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) 或随时询问！
