## 1. Architecture Design
```mermaid
graph TB
    subgraph Frontend
        React["React 18"]
        Tailwind["Tailwind CSS 3"]
        Router["React Router DOM"]
    end
    
    subgraph Backend
        Express["Express.js"]
    end
    
    React --> Express
```

## 2. Technology Description
- Frontend: React@18 + tailwindcss@3 + vite + react-router-dom
- Initialization Tool: vite-init
- Backend: Express.js (已存在 server.js)
- Database: 暂无数据库（静态页面）

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | 首页 |
| /tools/image-generation | 图片生成工具 |
| /tools/image-editing | 图片编辑工具 |
| /tools/video-generation | 视频生成工具 |
| /tools/video-editing | 视频编辑工具 |
| /tools/voice-cloning | 语音克隆工具 |
| /tools/e-commerce | 电商工具 |
| /pricing | 定价页面 |
| /login | 登录页面 |
| /register | 注册页面 |

## 4. API Definitions
暂无自定义API（使用已有的代理功能）

## 5. Server Architecture Diagram
```mermaid
graph TB
    Client[浏览器] --> Proxy[代理路由 /proxy/*]
    Proxy --> ExternalAPI[外部AI API]
    Client --> Static[静态页面路由]
    Static --> ReactApp[React 应用]
```

## 6. Data Model
本项目为静态展示页面，暂无数据库需求
