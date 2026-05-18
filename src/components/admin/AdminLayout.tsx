import { ReactNode, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  Image, 
  FileText, 
  CreditCard, 
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  AlertTriangle,
  Menu,
  X,
} from 'lucide-react';
import { useState } from 'react';

interface AdminLayoutProps {
  children: ReactNode;
}

const navItems = [
  { path: '/admin/dashboard', name: '仪表盘', icon: LayoutDashboard },
  { path: '/admin/users', name: '用户管理', icon: Users },
  { path: '/admin/tools', name: '工具管理', icon: Image },
  { path: '/admin/announcements', name: '公告管理', icon: FileText },
  { path: '/admin/orders', name: '订单管理', icon: CreditCard },
  { path: '/admin/settings', name: '系统设置', icon: Settings },
];

export default function AdminLayout({ children }: AdminLayoutProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [adminUser, setAdminUser] = useState<any>(null);

  useEffect(() => {
    const token = localStorage.getItem('admin_token');
    const user = localStorage.getItem('admin_user');
    
    if (!token || !user) {
      navigate('/admin/login');
      return;
    }
    
    setAdminUser(JSON.parse(user));
  }, [navigate]);

  const handleLogout = () => {
    if (confirm('确定要退出管理员账号吗？')) {
      localStorage.removeItem('admin_token');
      localStorage.removeItem('admin_user');
      navigate('/admin/login');
    }
  };

  if (!adminUser) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-dark-950">
        <div className="w-8 h-8 border-4 border-primary-500/30 border-t-primary-500 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-950 flex">
      {/* Dev Mode Banner */}
      <div className="fixed top-0 left-0 right-0 bg-yellow-500/90 backdrop-blur-sm text-black text-center py-2 text-sm font-medium z-50 flex items-center justify-center gap-2">
        <AlertTriangle size={16} />
        开发模式 - 所有操作仅在本地演示
      </div>

      {/* Sidebar */}
      <aside 
        className={`fixed lg:static top-12 left-0 h-[calc(100vh-48px)] bg-gradient-to-b from-dark-900 to-dark-950 text-white z-40 transition-all duration-300 border-r border-white/10 ${
          isCollapsed ? 'w-20' : 'w-64'
        } ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Logo */}
        <div className="p-6 border-b border-white/10">
          <Link to="/admin/dashboard" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shrink-0">
              <span className="text-lg font-bold">AI</span>
            </div>
            {!isCollapsed && (
              <div>
                <span className="font-bold block">管理系统</span>
                <span className="text-xs text-gray-400">Admin Panel</span>
              </div>
            )}
          </Link>
        </div>

        {/* Collapse button */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="hidden lg:flex absolute -right-3 top-24 w-6 h-6 rounded-full bg-dark-800 border border-white/10 items-center justify-center hover:bg-dark-700 transition-colors"
        >
          {isCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>

        {/* Navigation */}
        <nav className="p-4 space-y-2 overflow-y-auto h-[calc(100%-200px)]">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsMobileOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-primary-600/50 to-accent-600/50 text-white border border-primary-500/30'
                    : 'text-gray-300 hover:bg-white/5 hover:text-white'
                } ${isCollapsed ? 'justify-center' : ''}`}
              >
                <Icon size={20} />
                {!isCollapsed && <span>{item.name}</span>}
              </Link>
            );
          })}
        </nav>

        {/* User section */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-white/10">
          <div className={`flex items-center gap-3 mb-3 ${isCollapsed ? 'justify-center' : ''}`}>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shrink-0">
              <span className="text-sm font-bold">{adminUser.username?.[0]?.toUpperCase()}</span>
            </div>
            {!isCollapsed && (
              <div className="overflow-hidden">
                <div className="font-medium text-sm truncate">{adminUser.username}</div>
                <div className="text-xs text-gray-400">{adminUser.role === 'super_admin' ? '超级管理员' : '管理员'}</div>
              </div>
            )}
          </div>
          <button
            onClick={handleLogout}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-red-400 hover:bg-red-500/10 transition-colors ${
              isCollapsed ? 'justify-center' : ''
            }`}
          >
            <LogOut size={20} />
            {!isCollapsed && <span>退出登录</span>}
          </button>
        </div>
      </aside>

      {/* Mobile overlay */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Top Bar */}
        <header className="sticky top-12 bg-dark-950/95 backdrop-blur-sm border-b border-white/10 px-6 py-4 z-20">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-white/10 transition-colors"
            >
              {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            <div className="flex items-center gap-4">
              <Link 
                to="/"
                className="text-sm text-gray-400 hover:text-white transition-colors"
              >
                ← 返回前台
              </Link>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-6 pt-4">
          {children}
        </main>
      </div>
    </div>
  );
}
