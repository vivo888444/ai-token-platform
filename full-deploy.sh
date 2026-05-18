#!/bin/bash

# AI Token Platform - 全自动部署脚本
# 用法：./full-deploy.sh

set -e  # 遇到错误立即退出

echo "🤖 AI Token Platform - 全自动部署工具"
echo "========================================="
echo ""

# 检查依赖
check_dependencies() {
    echo "📦 检查依赖..."
    
    local errors=0
    
    # 检查 git
    if ! command -v git &> /dev/null; then
        echo "❌ git 未安装"
        errors=1
    else
        echo "✅ git 已安装"
    fi
    
    # 检查 gh (GitHub CLI)
    if ! command -v gh &> /dev/null; then
        echo "⚠️ GitHub CLI (gh) 未找到"
        echo "   可选：建议安装以获得完整自动化"
        echo "   访问：https://cli.github.com"
    else
        echo "✅ GitHub CLI (gh) 已安装"
    fi
    
    echo ""
    
    if [ $errors -eq 1 ]; then
        echo "❌ 缺少必要依赖，请先安装"
        exit 1
    fi
}

# 配置 git
setup_git() {
    echo "🔧 配置 Git..."
    
    if [ -z "$(git config user.name)" ]; then
        git config user.name "AI Token Deploy"
    fi
    if [ -z "$(git config user.email)" ]; then
        git config user.email "deploy@ai-token.com"
    fi
    
    echo "✅ Git 配置完成"
}

# 创建 GitHub 仓库
create_github_repo() {
    echo ""
    echo "📦 步骤 1/3：创建 GitHub 仓库"
    echo "---------------------------------"
    
    if command -v gh &> /dev/null; then
        if gh auth status &> /dev/null; then
            echo "✅ 已登录 GitHub"
            echo "📤 使用 gh CLI 创建仓库..."
            gh repo create ai-token-platform \
              --public \
              --description "AI Token - AI工具平台" \
              --source=. \
              --push
            if [ $? -eq 0 ]; then
                echo "✅ GitHub 仓库创建并推送成功！"
                REPO_URL="https://github.com/$(gh api /user | jq -r '.login')/ai-token-platform"
                return 0
            fi
        else
            echo "⚠️ 未登录 GitHub CLI，需要手动操作"
        fi
    fi
    
    # 回退到手动模式
    echo ""
    echo "📋 手动创建仓库："
    echo "1. 访问：https://github.com/new"
    echo "2. 仓库名：ai-token-platform"
    echo "3. 选择：Public"
    echo "4. 点击：Create repository"
    echo ""
    echo "创建完成后，将仓库地址填入下方："
    read -p "请输入仓库地址（如 https://github.com/你的用户名/ai-token-platform.git）：" REPO_URL
    
    git remote remove origin || true
    git remote add origin "$REPO_URL"
    git push -u origin main
    
    echo "✅ 代码已推送到 GitHub！"
}

# 部署到 Vercel
deploy_vercel() {
    echo ""
    echo "🚀 步骤 2/3：部署到 Vercel"
    echo "---------------------------------"
    
    if ! command -v vercel &> /dev/null; then
        echo "⚠️ Vercel CLI 未安装"
        echo "📋 手动部署步骤："
        echo "1. 访问：https://vercel.com"
        echo "2. 点击：Add New Project"
        echo "3. 选择：ai-token-platform 仓库"
        echo "4. 点击：Deploy"
        echo ""
        echo "完成后，会获得一个部署地址"
        read -p "请输入部署地址（如 https://ai-token-platform.vercel.app）：" DEPLOY_URL
    else
        echo "📤 使用 Vercel CLI 部署..."
        vercel --prod
        DEPLOY_URL=$(vercel --prod 2>&1 | tail -1)
        echo "✅ Vercel 部署完成！"
        echo "🌐 网站地址：$DEPLOY_URL"
    fi
}

# 设置 Supabase
setup_supabase() {
    echo ""
    echo "🗄️ 步骤 3/3：设置 Supabase"
    echo "---------------------------------"
    echo ""
    echo "📋 请按以下步骤操作："
    echo ""
    echo "1. 访问：https://supabase.com"
    echo "2. 登录并创建新项目"
    echo "3. 项目名：AI Token Platform"
    echo "4. 选择离你最近的区域"
    echo "5. 等待创建完成（约2分钟）"
    echo ""
    echo "创建完成后："
    echo "a) 进入 Settings → API"
    echo "b) 复制 Project URL 和 anon key"
    echo "c) 在项目根目录创建 .env 文件："
    echo ""
    echo "   VITE_SUPABASE_URL=https://xxxxx.supabase.co"
    echo "   VITE_SUPABASE_ANON_KEY=eyJhbGc..."
    echo ""
    echo "d) 进入 SQL Editor，复制以下 SQL 并执行："
    echo ""
    echo "---------------------------------"
    cat << 'EOF'
-- AI Platform Database Schema

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
    username TEXT,
    email TEXT,
    token_balance INTEGER DEFAULT 260,
    role TEXT DEFAULT 'user' CHECK (role IN ('user', 'admin')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.token_transactions (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    amount INTEGER NOT NULL,
    type TEXT NOT NULL CHECK (type IN ('recharge', 'consume', 'gift')),
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.packages (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name TEXT NOT NULL,
    price NUMERIC(10, 2) NOT NULL,
    token_amount INTEGER NOT NULL,
    discount NUMERIC(5, 2) DEFAULT 1.00,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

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

CREATE TABLE IF NOT EXISTS public.announcements (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    is_pinned BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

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

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.token_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.packages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.announcements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tools ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow all reads on profiles" ON public.profiles FOR SELECT USING (true);
CREATE POLICY "Allow all reads on packages" ON public.packages FOR SELECT USING (true);
CREATE POLICY "Allow all reads on announcements" ON public.announcements FOR SELECT USING (true);
CREATE POLICY "Allow all reads on tools" ON public.tools FOR SELECT USING (true);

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
EOF
    echo "---------------------------------"
    echo ""
    echo "执行 SQL 后，在 Vercel Settings 中添加环境变量"
    echo "并重新部署！"
}

# 主函数
main() {
    check_dependencies
    setup_git
    create_github_repo
    deploy_vercel
    setup_supabase
    
    echo ""
    echo "🎉 部署流程完成！"
    echo ""
    echo "📚 参考文档："
    echo "  - QUICK_START.md  - 快速指南"
    echo "  - DEPLOYMENT_GUIDE.md - 详细文档"
}

# 运行主函数
main
