import { useState, useEffect } from 'react';
import { 
  Users, 
  Image, 
  Video, 
  CreditCard, 
  TrendingUp, 
  TrendingDown,
  Activity,
  Clock,
  DollarSign,
  FileText,
} from 'lucide-react';

interface Stats {
  totalUsers: number;
  activeUsers: number;
  totalTokens: number;
  totalOrders: number;
  totalRevenue: number;
  toolUsage: { [key: string]: number };
}

const mockStats: Stats = {
  totalUsers: 1234,
  activeUsers: 856,
  totalTokens: 456789,
  totalOrders: 89,
  totalRevenue: 45670,
  toolUsage: {
    '图片生成': 345,
    '图片编辑': 234,
    '视频生成': 123,
    '视频编辑': 89,
    '语音克隆': 67,
    '一键商详': 45,
  },
};

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats>(mockStats);
  const [recentActivity] = useState([
    { time: '2分钟前', user: 'user_123', action: '注册账号', detail: '获得 260 Token' },
    { time: '5分钟前', user: 'user_456', action: '使用工具', detail: '图片生成 - 消耗 10 Token' },
    { time: '8分钟前', user: 'user_789', action: '充值套餐', detail: '基础版 - ¥99' },
    { time: '12分钟前', user: 'user_234', action: '使用工具', detail: '视频生成 - 消耗 50 Token' },
    { time: '15分钟前', user: 'user_567', action: '注册账号', detail: '获得 260 Token' },
  ]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2">仪表盘</h1>
        <p className="text-gray-400">欢迎回来，管理员！以下是平台概览。</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-500/10 to-blue-600/5 border border-blue-500/20">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center">
              <Users className="text-blue-400" size={24} />
            </div>
            <TrendingUp className="text-green-400" size={20} />
          </div>
          <div className="text-3xl font-bold mb-1">{stats.totalUsers.toLocaleString()}</div>
          <div className="text-gray-400 text-sm">总用户数</div>
        </div>

        <div className="p-6 rounded-2xl bg-gradient-to-br from-green-500/10 to-green-600/5 border border-green-500/20">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center">
              <Activity className="text-green-400" size={24} />
            </div>
            <TrendingUp className="text-green-400" size={20} />
          </div>
          <div className="text-3xl font-bold mb-1">{stats.activeUsers.toLocaleString()}</div>
          <div className="text-gray-400 text-sm">活跃用户</div>
        </div>

        <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-500/10 to-purple-600/5 border border-purple-500/20">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center">
              <CreditCard className="text-purple-400" size={24} />
            </div>
            <span className="text-green-400 text-sm">+12.5%</span>
          </div>
          <div className="text-3xl font-bold mb-1">{stats.totalTokens.toLocaleString()}</div>
          <div className="text-gray-400 text-sm">Token 消耗总量</div>
        </div>

        <div className="p-6 rounded-2xl bg-gradient-to-br from-orange-500/10 to-orange-600/5 border border-orange-500/20">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-orange-500/20 flex items-center justify-center">
              <DollarSign className="text-orange-400" size={24} />
            </div>
            <span className="text-green-400 text-sm">+8.3%</span>
          </div>
          <div className="text-3xl font-bold mb-1">¥{stats.totalRevenue.toLocaleString()}</div>
          <div className="text-gray-400 text-sm">总收入</div>
        </div>
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Tool Usage */}
        <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Image className="text-primary-400" size={24} />
            工具使用统计
          </h2>
          <div className="space-y-4">
            {Object.entries(stats.toolUsage).map(([tool, count]) => {
              const percentage = (count / Math.max(...Object.values(stats.toolUsage))) * 100;
              return (
                <div key={tool}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">{tool}</span>
                    <span className="text-sm text-gray-400">{count} 次</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-primary-500 to-accent-500 rounded-full transition-all"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Clock className="text-accent-400" size={24} />
            最新动态
          </h2>
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-start gap-4 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors">
                <div className="w-10 h-10 rounded-full bg-primary-500/20 flex items-center justify-center shrink-0">
                  <Activity className="text-primary-400" size={18} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium">{activity.action}</span>
                    <span className="text-xs text-gray-500">{activity.time}</span>
                  </div>
                  <div className="text-sm text-gray-400">{activity.detail}</div>
                  <div className="text-xs text-gray-500 mt-1">用户: {activity.user}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
        <h2 className="text-xl font-bold mb-6">快捷操作</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button className="p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all text-left">
            <Users className="text-blue-400 mb-2" size={24} />
            <div className="font-medium">用户管理</div>
            <div className="text-sm text-gray-400">查看所有用户</div>
          </button>
          <button className="p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all text-left">
            <FileText className="text-green-400 mb-2" size={24} />
            <div className="font-medium">发布公告</div>
            <div className="text-sm text-gray-400">创建新公告</div>
          </button>
          <button className="p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all text-left">
            <Image className="text-purple-400 mb-2" size={24} />
            <div className="font-medium">工具管理</div>
            <div className="text-sm text-gray-400">配置AI工具</div>
          </button>
          <button className="p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all text-left">
            <CreditCard className="text-orange-400 mb-2" size={24} />
            <div className="font-medium">订单管理</div>
            <div className="text-sm text-gray-400">查看订单</div>
          </button>
        </div>
      </div>
    </div>
  );
}
