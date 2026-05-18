import { useState } from 'react';
import { 
  Settings as SettingsIcon, 
  Shield, 
  Bell,
  Database,
  Key,
  Save,
} from 'lucide-react';

export default function AdminSettings() {
  const [settings, setSettings] = useState({
    siteName: 'AI Token',
    siteDescription: '一站式AI创作平台',
    maintenanceMode: false,
    allowRegistration: true,
    maxTokenPerUser: 100000,
    defaultTokenAmount: 260,
    emailNotifications: true,
    email: 'admin@example.com',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('设置已保存（开发模式演示）');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">系统设置</h1>
        <p className="text-gray-400">配置平台基本信息和功能设置</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Settings */}
        <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <SettingsIcon className="text-primary-400" size={24} />
            基本设置
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">网站名称</label>
              <input
                type="text"
                value={settings.siteName}
                onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-primary-500 outline-none transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">网站描述</label>
              <textarea
                rows={3}
                value={settings.siteDescription}
                onChange={(e) => setSettings({ ...settings, siteDescription: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-primary-500 outline-none transition-all resize-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">管理员邮箱</label>
              <input
                type="email"
                value={settings.email}
                onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-primary-500 outline-none transition-all"
              />
            </div>
          </div>
        </div>

        {/* Platform Settings */}
        <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Shield className="text-green-400" size={24} />
            平台设置
          </h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
              <div>
                <div className="font-medium">维护模式</div>
                <div className="text-sm text-gray-400">开启后，普通用户将无法访问平台</div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.maintenanceMode}
                  onChange={(e) => setSettings({ ...settings, maintenanceMode: e.target.checked })}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
              </label>
            </div>

            <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
              <div>
                <div className="font-medium">允许新用户注册</div>
                <div className="text-sm text-gray-400">控制是否允许新用户注册账号</div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.allowRegistration}
                  onChange={(e) => setSettings({ ...settings, allowRegistration: e.target.checked })}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
              </label>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">用户最大Token余额</label>
                <input
                  type="number"
                  value={settings.maxTokenPerUser}
                  onChange={(e) => setSettings({ ...settings, maxTokenPerUser: parseInt(e.target.value) })}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-primary-500 outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">新用户初始Token</label>
                <input
                  type="number"
                  value={settings.defaultTokenAmount}
                  onChange={(e) => setSettings({ ...settings, defaultTokenAmount: parseInt(e.target.value) })}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-primary-500 outline-none transition-all"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Notification Settings */}
        <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Bell className="text-yellow-400" size={24} />
            通知设置
          </h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
              <div>
                <div className="font-medium">邮件通知</div>
                <div className="text-sm text-gray-400">接收重要的系统通知和用户反馈</div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.emailNotifications}
                  onChange={(e) => setSettings({ ...settings, emailNotifications: e.target.checked })}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
              </label>
            </div>
          </div>
        </div>

        {/* System Info */}
        <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Database className="text-purple-400" size={24} />
            系统信息
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-white/5">
              <div className="text-sm text-gray-400 mb-1">系统版本</div>
              <div className="font-semibold">v1.0.0</div>
            </div>
            <div className="p-4 rounded-xl bg-white/5">
              <div className="text-sm text-gray-400 mb-1">Node.js 版本</div>
              <div className="font-semibold">v18.17.0</div>
            </div>
            <div className="p-4 rounded-xl bg-white/5">
              <div className="text-sm text-gray-400 mb-1">数据库</div>
              <div className="font-semibold">开发模式 (LocalStorage)</div>
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end gap-4">
          <button
            type="button"
            className="px-6 py-3 bg-white/10 hover:bg-white/20 rounded-xl font-semibold transition-all"
          >
            重置
          </button>
          <button
            type="submit"
            className="px-8 py-3 bg-gradient-to-r from-primary-600 to-accent-600 hover:from-primary-500 hover:to-accent-500 rounded-xl font-semibold transition-all flex items-center gap-2"
          >
            <Save size={20} />
            保存设置
          </button>
        </div>
      </form>
    </div>
  );
}
