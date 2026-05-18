# 🚀 5步搞定部署！

## 准备工作

你需要：
- ✅ GitHub 账号（免费注册）
- ✅ 浏览器（Chrome/Firefox等）
- ✅ 15分钟时间

---

## 第1步：创建GitHub仓库（3分钟）

1. **打开GitHub**：https://github.com
2. **登录或注册账号**
3. **点击右上角 + 按钮** → 选择 "New repository"
4. **填写信息**：
   ```
   Repository name: ai-token-platform
   Description: AI Token - AI工具平台
   选择 Public
   ✅ 勾选 "Add a README file"
   ```
5. **点击 Create repository**

---

## 第2步：推送代码（2分钟）

在你的终端中运行：

```bash
cd /workspace

# 替换 你的用户名 为你GitHub的用户名
git remote add origin https://github.com/你的用户名/ai-token-platform.git

git push -u origin main
```

**完成后刷新 GitHub，应该能看到所有代码！**

---

## 第3步：部署到Vercel（5分钟）

1. **访问Vercel**：https://vercel.com
2. **点击 "Continue with GitHub"** 登录
3. **点击 "Add New" → "Project"**
4. **在列表中找到 "ai-token-platform"**，点击 "Import"
5. **配置项目**：
   - **Framework Preset**：选择 Vite
   - **Environment Variables**：先空着，后面补
6. **点击 "Deploy"**
7. **等待1-2分钟**，看到 ✅ Deployed to Production 表示成功！
8. **复制你的网站地址**：类似 `https://ai-token-platform.vercel.app`

---

## 第4步：设置Supabase（5分钟）

1. **访问Supabase**：https://supabase.com
2. **使用GitHub账号登录**
3. **点击 "New Project"**
4. **填写项目信息**：
   ```
   Name: AI Token Platform
   Password: 随便设置一个密码（请记住！）
   Region: 选择 Singapore 或 Tokyo（亚洲）
   ```
5. **点击 "Create new project"** → 等待2分钟
6. **项目创建后**：
   - 点击左侧 "SQL Editor"
   - 点击 "New query"
   - 复制 `supabase/migrations/001_initial_schema.sql` 文件的所有内容
   - 粘贴到编辑器中，点击 "Run"
7. **获取API信息**：
   - 点击左侧 "Settings" → "API"
   - 复制：
     ```
     Project URL: https://xxxxx.supabase.co
     anon public key: eyJhbGc...（一大串字符）
     ```

---

## 第5步：最后配置（1分钟）

1. **回到Vercel**：https://vercel.com
2. **进入你的项目** → 点击 "Settings" → "Environment Variables"
3. **添加2个环境变量**：
   ```
   Name: VITE_SUPABASE_URL
   Value: 粘贴你的Supabase URL
   
   Name: VITE_SUPABASE_ANON_KEY
   Value: 粘贴你的anon key
   ```
4. **点击 "Save"**
5. **重新部署**：
   - 进入 "Deployments" 标签
   - 找到最新的部署，点击右边的 ...
   - 选择 "Redeploy"
6. **等待1分钟**，部署完成！

---

## 🎉 完成！

**访问你的网站**：https://ai-token-platform.vercel.app

**设置管理员账号**：
1. 先在网站注册一个账号
2. 回到Supabase → SQL Editor
3. 运行这个SQL：
   ```sql
   UPDATE public.profiles 
   SET role = 'admin' 
   WHERE email = '你的邮箱';
   ```

---

## 📋 检查清单

- [ ] GitHub仓库创建成功
- [ ] 代码已推送到GitHub
- [ ] Vercel部署成功
- [ ] Supabase项目创建成功
- [ ] 数据库SQL已执行
- [ ] 环境变量已配置
- [ ] 网站可以正常访问
- [ ] 可以注册新用户
- [ ] 管理员可以登录

---

## ❓ 遇到问题？

查看 `QUICK_START.md` 或 `DEPLOYMENT_GUIDE.md` 获取详细解答！
