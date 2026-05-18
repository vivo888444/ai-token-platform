import { useState } from 'react';
import { 
  CreditCard, 
  Search, 
  CheckCircle,
  Clock,
  XCircle,
  Download,
  Filter,
} from 'lucide-react';

interface Order {
  id: string;
  orderNo: string;
  username: string;
  email: string;
  packageName: string;
  amount: number;
  tokenAmount: number;
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  paymentMethod: string;
  createdAt: string;
}

const mockOrders: Order[] = [
  {
    id: '1',
    orderNo: 'ORD20240118001',
    username: '张三',
    email: 'zhangsan@example.com',
    packageName: '基础版',
    amount: 99,
    tokenAmount: 4500,
    status: 'completed',
    paymentMethod: '微信支付',
    createdAt: '2024-01-18 14:30',
  },
  {
    id: '2',
    orderNo: 'ORD20240118002',
    username: '李四',
    email: 'lisi@example.com',
    packageName: '专业版',
    amount: 299,
    tokenAmount: 11200,
    status: 'completed',
    paymentMethod: '支付宝',
    createdAt: '2024-01-18 13:20',
  },
  {
    id: '3',
    orderNo: 'ORD20240118003',
    username: '王五',
    email: 'wangwu@example.com',
    packageName: '企业版',
    amount: 999,
    tokenAmount: 22700,
    status: 'pending',
    paymentMethod: '微信支付',
    createdAt: '2024-01-18 12:15',
  },
  {
    id: '4',
    orderNo: 'ORD20240117004',
    username: '赵六',
    email: 'zhaoliu@example.com',
    packageName: '基础版',
    amount: 99,
    tokenAmount: 4500,
    status: 'completed',
    paymentMethod: '支付宝',
    createdAt: '2024-01-17 16:45',
  },
  {
    id: '5',
    orderNo: 'ORD20240117005',
    username: '钱七',
    email: 'qianqi@example.com',
    packageName: '专业版',
    amount: 299,
    tokenAmount: 11200,
    status: 'failed',
    paymentMethod: '微信支付',
    createdAt: '2024-01-17 10:30',
  },
];

const packages = [
  { name: '免费版', price: 0, token: 260 },
  { name: '基础版', price: 99, token: 4500 },
  { name: '专业版', price: 299, token: 11200 },
  { name: '企业版', price: 999, token: 22700 },
];

export default function OrderManagement() {
  const [orders] = useState<Order[]>(mockOrders);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredOrders = orders.filter(order => {
    const matchesSearch = 
      order.orderNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalRevenue = orders
    .filter(o => o.status === 'completed')
    .reduce((sum, o) => sum + o.amount, 0);

  const getStatusIcon = (status: Order['status']) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="text-green-400" size={18} />;
      case 'pending':
        return <Clock className="text-yellow-400" size={18} />;
      case 'failed':
        return <XCircle className="text-red-400" size={18} />;
      case 'refunded':
        return <CreditCard className="text-gray-400" size={18} />;
    }
  };

  const getStatusLabel = (status: Order['status']) => {
    switch (status) {
      case 'completed':
        return '已完成';
      case 'pending':
        return '处理中';
      case 'failed':
        return '已失败';
      case 'refunded':
        return '已退款';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">订单管理</h1>
          <p className="text-gray-400">查看和管理所有订单</p>
        </div>
        <button className="px-6 py-3 bg-white/10 hover:bg-white/20 rounded-xl font-semibold transition-all flex items-center gap-2">
          <Download size={20} />
          导出订单
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="p-6 rounded-2xl bg-gradient-to-br from-green-500/10 to-green-600/5 border border-green-500/20">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center">
              <CheckCircle className="text-green-400" size={24} />
            </div>
          </div>
          <div className="text-3xl font-bold mb-1">{orders.filter(o => o.status === 'completed').length}</div>
          <div className="text-gray-400 text-sm">已完成订单</div>
        </div>

        <div className="p-6 rounded-2xl bg-gradient-to-br from-yellow-500/10 to-yellow-600/5 border border-yellow-500/20">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-yellow-500/20 flex items-center justify-center">
              <Clock className="text-yellow-400" size={24} />
            </div>
          </div>
          <div className="text-3xl font-bold mb-1">{orders.filter(o => o.status === 'pending').length}</div>
          <div className="text-gray-400 text-sm">处理中订单</div>
        </div>

        <div className="p-6 rounded-2xl bg-gradient-to-br from-red-500/10 to-red-600/5 border border-red-500/20">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-red-500/20 flex items-center justify-center">
              <XCircle className="text-red-400" size={24} />
            </div>
          </div>
          <div className="text-3xl font-bold mb-1">{orders.filter(o => o.status === 'failed').length}</div>
          <div className="text-gray-400 text-sm">失败订单</div>
        </div>

        <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-500/10 to-purple-600/5 border border-purple-500/20">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center">
              <CreditCard className="text-purple-400" size={24} />
            </div>
          </div>
          <div className="text-3xl font-bold mb-1">¥{totalRevenue}</div>
          <div className="text-gray-400 text-sm">总收入</div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="搜索订单号、用户名或邮箱..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-primary-500 outline-none transition-all"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-primary-500 outline-none transition-all"
          >
            <option value="all">全部状态</option>
            <option value="completed">已完成</option>
            <option value="pending">处理中</option>
            <option value="failed">已失败</option>
            <option value="refunded">已退款</option>
          </select>
        </div>
      </div>

      {/* Orders Table */}
      <div className="rounded-2xl bg-white/5 border border-white/10 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-white/5">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">订单号</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">用户</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">套餐</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">金额</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Token</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">支付方式</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">状态</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">时间</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {filteredOrders.map((order) => (
                <tr key={order.id} className="hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4 font-mono text-sm">{order.orderNo}</td>
                  <td className="px-6 py-4">
                    <div>
                      <div className="font-medium">{order.username}</div>
                      <div className="text-sm text-gray-400">{order.email}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 rounded-full bg-primary-500/20 text-primary-400 text-xs font-medium">
                      {order.packageName}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-bold text-lg">¥{order.amount}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-semibold text-accent-400">{order.tokenAmount}</span>
                    <span className="text-gray-400 text-sm ml-1">T</span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-400">{order.paymentMethod}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {getStatusIcon(order.status)}
                      <span className={`text-sm font-medium ${
                        order.status === 'completed' ? 'text-green-400' :
                        order.status === 'pending' ? 'text-yellow-400' :
                        order.status === 'failed' ? 'text-red-400' :
                        'text-gray-400'
                      }`}>
                        {getStatusLabel(order.status)}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-400">{order.createdAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {filteredOrders.length === 0 && (
        <div className="text-center py-12 text-gray-400">
          <CreditCard size={48} className="mx-auto mb-4 opacity-50" />
          <p>暂无订单</p>
        </div>
      )}
    </div>
  );
}
