import { useState } from 'react';
import { 
  Users, 
  Search, 
  Plus, 
  Edit, 
  Trash2, 
  MoreVertical,
  Mail,
  CheckCircle,
  XCircle,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

interface User {
  id: string;
  username: string;
  email: string;
  tokenBalance: number;
  totalSpent: number;
  status: 'active' | 'inactive' | 'banned';
  createdAt: string;
  lastLogin: string;
}

const mockUsers: User[] = [
  {
    id: '1',
    username: '张三',
    email: 'zhangsan@example.com',
    tokenBalance: 1250,
    totalSpent: 299,
    status: 'active',
    createdAt: '2024-01-15 10:30',
    lastLogin: '2024-01-18 14:20',
  },
  {
    id: '2',
    username: '李四',
    email: 'lisi@example.com',
    tokenBalance: 560,
    totalSpent: 99,
    status: 'active',
    createdAt: '2024-01-12 09:15',
    lastLogin: '2024-01-18 12:10',
  },
  {
    id: '3',
    username: '王五',
    email: 'wangwu@example.com',
    tokenBalance: 0,
    totalSpent: 0,
    status: 'inactive',
    createdAt: '2024-01-10 11:45',
    lastLogin: '2024-01-10 11:50',
  },
  {
    id: '4',
    username: '赵六',
    email: 'zhaoliu@example.com',
    tokenBalance: 2300,
    totalSpent: 999,
    status: 'active',
    createdAt: '2024-01-08 08:20',
    lastLogin: '2024-01-18 16:30',
  },
  {
    id: '5',
    username: '钱七',
    email: 'qianqi@example.com',
    tokenBalance: 800,
    totalSpent: 199,
    status: 'banned',
    createdAt: '2024-01-05 15:00',
    lastLogin: '2024-01-06 10:00',
  },
];

export default function UserManagement() {
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const filteredUsers = users.filter(user =>
    user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const paginatedUsers = filteredUsers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);

  const handleStatusChange = (userId: string, newStatus: User['status']) => {
    setUsers(users.map(user => 
      user.id === userId ? { ...user, status: newStatus } : user
    ));
  };

  const handleDeleteUser = (userId: string) => {
    if (confirm('确定要删除该用户吗？此操作不可撤销。')) {
      setUsers(users.filter(user => user.id !== userId));
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">用户管理</h1>
          <p className="text-gray-400">管理平台所有注册用户</p>
        </div>
        <button className="px-6 py-3 bg-gradient-to-r from-primary-600 to-accent-600 hover:from-primary-500 hover:to-accent-500 rounded-xl font-semibold transition-all flex items-center gap-2">
          <Plus size={20} />
          添加用户
        </button>
      </div>

      {/* Search and Filter */}
      <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="搜索用户名或邮箱..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-primary-500 outline-none transition-all"
            />
          </div>
          <select className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-primary-500 outline-none transition-all">
            <option value="">全部状态</option>
            <option value="active">活跃</option>
            <option value="inactive">未激活</option>
            <option value="banned">已封禁</option>
          </select>
        </div>
      </div>

      {/* Users Table */}
      <div className="rounded-2xl bg-white/5 border border-white/10 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-white/5">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">用户</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Token 余额</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">总消费</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">状态</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">注册时间</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">最后登录</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {paginatedUsers.map((user) => (
                <tr key={user.id} className="hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4">
                    <div>
                      <div className="font-medium">{user.username}</div>
                      <div className="text-sm text-gray-400 flex items-center gap-1">
                        <Mail size={14} />
                        {user.email}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-semibold text-primary-400">{user.tokenBalance}</span>
                    <span className="text-gray-400 text-sm ml-1">T</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-semibold">¥{user.totalSpent}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      user.status === 'active' 
                        ? 'bg-green-500/20 text-green-400' 
                        : user.status === 'inactive'
                        ? 'bg-gray-500/20 text-gray-400'
                        : 'bg-red-500/20 text-red-400'
                    }`}>
                      {user.status === 'active' ? '活跃' : user.status === 'inactive' ? '未激活' : '已封禁'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-400">{user.createdAt}</td>
                  <td className="px-6 py-4 text-sm text-gray-400">{user.lastLogin}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button className="p-2 rounded-lg hover:bg-white/10 transition-colors">
                        <Edit size={16} />
                      </button>
                      <button className="p-2 rounded-lg hover:bg-white/10 transition-colors">
                        <MoreVertical size={16} />
                      </button>
                      <button 
                        className="p-2 rounded-lg hover:bg-red-500/10 transition-colors text-red-400"
                        onClick={() => handleDeleteUser(user.id)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-white/10">
          <div className="text-sm text-gray-400">
            显示 {(currentPage - 1) * itemsPerPage + 1} - {Math.min(currentPage * itemsPerPage, filteredUsers.length)} 条，共 {filteredUsers.length} 条
          </div>
          <div className="flex items-center gap-2">
            <button 
              className="p-2 rounded-lg hover:bg-white/10 transition-colors disabled:opacity-50"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(currentPage - 1)}
            >
              <ChevronLeft size={20} />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
              <button
                key={page}
                className={`w-10 h-10 rounded-lg transition-colors ${
                  page === currentPage 
                    ? 'bg-primary-600 text-white' 
                    : 'hover:bg-white/10'
                }`}
                onClick={() => setCurrentPage(page)}
              >
                {page}
              </button>
            ))}
            <button 
              className="p-2 rounded-lg hover:bg-white/10 transition-colors disabled:opacity-50"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(currentPage + 1)}
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
