import { useState } from 'react';
import { 
  Image, 
  Video, 
  Mic, 
  Package, 
  Plus, 
  Edit, 
  Trash2, 
  Eye,
  EyeOff,
  ToggleLeft,
  ToggleRight,
  Settings,
} from 'lucide-react';

interface Tool {
  id: string;
  name: string;
  description: string;
  icon: any;
  category: string;
  tokenCost: number;
  isEnabled: boolean;
  usageCount: number;
  avgResponseTime: number;
}

const mockTools: Tool[] = [
  {
    id: '1',
    name: '图片生成',
    description: '输入提示词，秒级生成商业级图片',
    icon: Image,
    category: 'AI工具',
    tokenCost: 10,
    isEnabled: true,
    usageCount: 345,
    avgResponseTime: 3.2,
  },
  {
    id: '2',
    name: '图片编辑',
    description: '去水印、换背景、抠图等9种功能',
    icon: Image,
    category: 'AI工具',
    tokenCost: 5,
    isEnabled: true,
    usageCount: 234,
    avgResponseTime: 2.1,
  },
  {
    id: '3',
    name: '视频生成',
    description: '文生视频、图生视频',
    icon: Video,
    category: 'AI工具',
    tokenCost: 50,
    isEnabled: true,
    usageCount: 123,
    avgResponseTime: 15.5,
  },
  {
    id: '4',
    name: '视频编辑',
    description: '数字人口播、动作迁移',
    icon: Video,
    category: 'AI工具',
    tokenCost: 30,
    isEnabled: false,
    usageCount: 89,
    avgResponseTime: 10.2,
  },
  {
    id: '5',
    name: '语音克隆',
    description: '精准克隆音色，支持任意文字转语音',
    icon: Mic,
    category: 'AI工具',
    tokenCost: 20,
    isEnabled: true,
    usageCount: 67,
    avgResponseTime: 5.8,
  },
  {
    id: '6',
    name: '一键商详',
    description: '手机壳渲染、钻戒精修',
    icon: Package,
    category: '高效电商',
    tokenCost: 15,
    isEnabled: true,
    usageCount: 45,
    avgResponseTime: 8.3,
  },
];

export default function ToolManagement() {
  const [tools, setTools] = useState<Tool[]>(mockTools);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = ['all', 'AI工具', '高效电商'];

  const filteredTools = selectedCategory === 'all' 
    ? tools 
    : tools.filter(tool => tool.category === selectedCategory);

  const handleToggle = (toolId: string) => {
    setTools(tools.map(tool => 
      tool.id === toolId ? { ...tool, isEnabled: !tool.isEnabled } : tool
    ));
  };

  const handleDelete = (toolId: string) => {
    if (confirm('确定要删除该工具吗？')) {
      setTools(tools.filter(tool => tool.id !== toolId));
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">工具管理</h1>
          <p className="text-gray-400">配置和管理所有AI工具</p>
        </div>
        <button className="px-6 py-3 bg-gradient-to-r from-primary-600 to-accent-600 hover:from-primary-500 hover:to-accent-500 rounded-xl font-semibold transition-all flex items-center gap-2">
          <Plus size={20} />
          添加工具
        </button>
      </div>

      {/* Category Filter */}
      <div className="flex gap-3">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-6 py-3 rounded-xl font-medium transition-all ${
              selectedCategory === category
                ? 'bg-primary-600 text-white'
                : 'bg-white/5 hover:bg-white/10 text-gray-300'
            }`}
          >
            {category === 'all' ? '全部' : category}
          </button>
        ))}
      </div>

      {/* Tools Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTools.map((tool) => (
          <div 
            key={tool.id}
            className={`p-6 rounded-2xl bg-white/5 border transition-all ${
              tool.isEnabled 
                ? 'border-white/10 hover:border-primary-500/50' 
                : 'border-gray-700 opacity-60'
            }`}
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${
                tool.isEnabled ? 'from-primary-500 to-accent-500' : 'from-gray-600 to-gray-700'
              } flex items-center justify-center`}>
                <tool.icon size={28} className="text-white" />
              </div>
              <button
                onClick={() => handleToggle(tool.id)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                {tool.isEnabled ? (
                  <ToggleRight size={32} className="text-green-400" />
                ) : (
                  <ToggleLeft size={32} />
                )}
              </button>
            </div>

            <h3 className="text-xl font-bold mb-2">{tool.name}</h3>
            <p className="text-gray-400 text-sm mb-4">{tool.description}</p>

            <div className="space-y-2 mb-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400">Token 消耗</span>
                <span className="font-semibold text-primary-400">{tool.tokenCost} T/次</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400">使用次数</span>
                <span className="font-semibold">{tool.usageCount} 次</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400">平均响应</span>
                <span className="font-semibold">{tool.avgResponseTime}s</span>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-4 border-t border-white/10">
              <button className="flex-1 py-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-sm flex items-center justify-center gap-2">
                <Edit size={16} />
                编辑
              </button>
              <button className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                <Settings size={16} />
              </button>
              <button 
                className="p-2 rounded-lg hover:bg-red-500/10 transition-colors text-red-400"
                onClick={() => handleDelete(tool.id)}
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Stats */}
      <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
        <h3 className="text-lg font-bold mb-4">工具统计</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="p-4 rounded-xl bg-white/5">
            <div className="text-2xl font-bold text-primary-400 mb-1">{tools.length}</div>
            <div className="text-sm text-gray-400">总工具数</div>
          </div>
          <div className="p-4 rounded-xl bg-white/5">
            <div className="text-2xl font-bold text-green-400 mb-1">
              {tools.filter(t => t.isEnabled).length}
            </div>
            <div className="text-sm text-gray-400">已启用</div>
          </div>
          <div className="p-4 rounded-xl bg-white/5">
            <div className="text-2xl font-bold text-gray-400 mb-1">
              {tools.filter(t => !t.isEnabled).length}
            </div>
            <div className="text-sm text-gray-400">已禁用</div>
          </div>
          <div className="p-4 rounded-xl bg-white/5">
            <div className="text-2xl font-bold text-accent-400 mb-1">
              {tools.reduce((sum, t) => sum + t.usageCount, 0)}
            </div>
            <div className="text-sm text-gray-400">总使用次数</div>
          </div>
        </div>
      </div>
    </div>
  );
}
