#!/bin/bash

# AI Token Platform - 一键部署脚本

echo "🚀 AI Token Platform 部署脚本"
echo "================================"
echo ""

# 检查 GitHub CLI
if ! command -v gh &> /dev/null; then
    echo "❌ GitHub CLI 未安装"
    echo "请先安装 GitHub CLI: https://cli.github.com/"
    echo ""
    echo "或者你可以手动操作："
    echo "1. 访问 https://github.com/new"
    echo "2. 创建名为 'ai-token-platform' 的仓库"
    echo "3. 运行以下命令："
    echo ""
    echo "   git remote add origin https://github.com/YOUR_USERNAME/ai-token-platform.git"
    echo "   git push -u origin master"
    echo ""
    exit 1
fi

# 检查登录状态
echo "🔐 检查 GitHub 登录状态..."
gh auth status

if [ $? -ne 0 ]; then
    echo "❌ 请先登录 GitHub"
    echo "运行: gh auth login"
    exit 1
fi

# 创建仓库
echo ""
echo "📦 创建 GitHub 仓库..."
gh repo create ai-token-platform \
  --public \
  --description "AI Token - AI工具平台，一个功能强大的AI创作平台" \
  --source=. \
  --push

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ 成功推送到 GitHub！"
    echo ""
    echo "📋 下一步操作："
    echo "1. 访问 https://github.com/settings/tokens"
    echo "2. 创建 Personal Access Token (classic)"
    echo "3. 勾选 'repo' 权限"
    echo "4. 将 token 填入 Vercel 环境变量"
    echo ""
    echo "🌐 然后访问 https://vercel.com"
    echo "   - 点击 'Add New Project'"
    echo "   - 选择 'ai-token-platform' 仓库"
    echo "   - 添加环境变量："
    echo "     * VITE_SUPABASE_URL"
    echo "     * VITE_SUPABASE_ANON_KEY"
    echo "   - 点击 Deploy"
    echo ""
else
    echo "❌ 创建仓库失败，请手动创建"
fi
