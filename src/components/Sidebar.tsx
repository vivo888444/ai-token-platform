import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Home, 
  Image, 
  Video, 
  Mic, 
  Package, 
  Phone, 
  FileText, 
  HelpCircle, 
  User, 
  LogIn, 
  UserPlus, 
  Menu, 
  X, 
  ChevronRight,
  Palette,
} from 'lucide-react';

export default function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: '首页', path: '/', icon: Home },
    { 
      name: 'AI工具', 
      icon: Palette,
      children: [
        { name: '图片生成', path: '/tools/image-generation', icon: Image },
        { name: '图片编辑', path: '/tools/image-editing', icon: Image },
        { name: '视频生成', path: '/tools/video-generation', icon: Video },
        { name: '视频编辑', path: '/tools/video-editing', icon: Video },
        { name: '语音克隆', path: '/tools/voice-cloning', icon: Mic },
        { name: '反推提示词', path: '/tools/prompt-reverse', icon: HelpCircle },
      ]
    },
    { 
      name: '高效电商', 
      icon: Package,
      children: [
        { name: '一键商详', path: '/tools/e-commerce', icon: Package },
        { name: '风格复刻', path: '/tools/style-copy', icon: Palette },
        { name: '云端ComfyUI', path: '/tools/comfyui', icon: Image },
      ]
    },
    { name: '联系我们', path: '/contact', icon: Phone },
    { name: '网站公告', path: '/announcements', icon: FileText },
    { name: '积分规则', path: '/points-rules', icon: FileText },
    { name: '常见问题', path: '/faq', icon: HelpCircle },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      {/* Mobile overlay */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Mobile menu button */}
      <button
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        className="fixed top-4 left-4 z-50 lg:hidden p-2 rounded-lg bg-dark-900 text-white shadow-lg"
      >
        {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <aside 
        className={`fixed lg:static top-0 left-0 h-full bg-gradient-to-b from-dark-950 to-primary-950 text-white z-40 transition-all duration-300 border-r border-white/10 ${
          isCollapsed ? 'w-20' : 'w-64'
        } ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Logo */}
        <div className="p-6 border-b border-white/10">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
              <span className="text-xl font-bold">AI</span>
            </div>
            {!isCollapsed && (
              <span className="text-xl font-bold bg-gradient-to-r from-primary-400 to-accent-400 bg-clip-text text-transparent">
                ai-token
              </span>
            )}
          </Link>
        </div>

        {/* Collapse button */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="hidden lg:flex absolute -right-3 top-24 w-6 h-6 rounded-full bg-dark-800 border border-white/10 items-center justify-center hover:bg-dark-700 transition-colors"
        >
          <ChevronRight 
            size={16} 
            className={`transition-transform ${isCollapsed ? 'rotate-180' : ''}`} 
          />
        </button>

        {/* Navigation */}
        <nav className="p-4 space-y-2 overflow-y-auto h-[calc(100%-200px)]">
          {navItems.map((item, index) => (
            <div key={index} className="space-y-1">
              {item.children ? (
                <div className="space-y-1">
                  <div className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-gray-400 ${isCollapsed ? 'justify-center' : ''}`}>
                    <item.icon size={20} />
                    {!isCollapsed && <span>{item.name}</span>}
                  </div>
                  {!isCollapsed && (
                    <div className="pl-4 space-y-1">
                      {item.children.map((child, childIndex) => (
                        <Link
                          key={childIndex}
                          to={child.path}
                          className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all ${
                            isActive(child.path)
                              ? 'bg-gradient-to-r from-primary-600/50 to-accent-600/50 text-white border border-primary-500/30'
                              : 'text-gray-300 hover:bg-white/5 hover:text-white'
                          }`}
                        >
                          <child.icon size={18} />
                          <span>{child.name}</span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  to={item.path}
                  className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all ${
                    isActive(item.path)
                      ? 'bg-gradient-to-r from-primary-600/50 to-accent-600/50 text-white border border-primary-500/30'
                      : 'text-gray-300 hover:bg-white/5 hover:text-white'
                  } ${isCollapsed ? 'justify-center' : ''}`}
                >
                  <item.icon size={20} />
                  {!isCollapsed && <span>{item.name}</span>}
                </Link>
              )}
            </div>
          ))}
        </nav>

        {/* User section */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-white/10">
          <div className="space-y-2">
            <Link
              to="/login"
              className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all hover:bg-white/5 ${isCollapsed ? 'justify-center' : ''}`}
            >
              <LogIn size={20} />
              {!isCollapsed && <span>登录</span>}
            </Link>
            <Link
              to="/register"
              className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all bg-gradient-to-r from-primary-600 to-accent-600 hover:from-primary-500 hover:to-accent-500 ${isCollapsed ? 'justify-center' : ''}`}
            >
              <UserPlus size={20} />
              {!isCollapsed && <span>注册</span>}
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
}
