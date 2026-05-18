import { useState } from 'react';
import { 
  FileText, 
  Plus, 
  Edit, 
  Trash2, 
  Pin,
  PinOff,
  Clock,
  AlertCircle,
} from 'lucide-react';

interface Announcement {
  id: string;
  title: string;
  content: string;
  isPinned: boolean;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

const mockAnnouncements: Announcement[] = [
  {
    id: '1',
    title: '【💛视频功能上线💛】文生视频功能上线',
    content: '文生视频功能上线，当前已接入三个Wan视频模型，欢迎大家体验使用！',
    isPinned: true,
    isActive: true,
    createdAt: '2024-01-10 10:00',
    updatedAt: '2024-01-10 10:00',
  },
  {
    id: '2',
    title: '【💛上新模型渠道💛】新增官方直通image2模型',
    content: '新增官方直通image2模型，稳定高效，1K不加价，其他高清尺寸价格变动，请按需选择。',
    isPinned: true,
    isActive: true,
    createdAt: '2024-01-05 15:30',
    updatedAt: '2024-01-05 15:30',
  },
  {
    id: '3',
    title: '【💛上新模型渠道💛】最新上线渠道二生图模型image2',
    content: '最新上线渠道二生图模型image2，实测通畅效果，效果佳，欢迎测试反馈。',
    isPinned: false,
    isActive: true,
    createdAt: '2024-01-01 09:00',
    updatedAt: '2024-01-01 09:00',
  },
];

export default function AnnouncementManagement() {
  const [announcements, setAnnouncements] = useState<Announcement[]>(mockAnnouncements);
  const [showForm, setShowForm] = useState(false);
  const [editingAnnouncement, setEditingAnnouncement] = useState<Announcement | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    isPinned: false,
  });

  const handleSubmit = () => {
    if (!formData.title || !formData.content) {
      alert('请填写完整的公告信息');
      return;
    }

    if (editingAnnouncement) {
      setAnnouncements(announcements.map(a => 
        a.id === editingAnnouncement.id 
          ? { ...a, ...formData, updatedAt: new Date().toLocaleString() }
          : a
      ));
    } else {
      const newAnnouncement: Announcement = {
        id: Date.now().toString(),
        ...formData,
        isActive: true,
        createdAt: new Date().toLocaleString(),
        updatedAt: new Date().toLocaleString(),
      };
      setAnnouncements([newAnnouncement, ...announcements]);
    }

    setShowForm(false);
    setEditingAnnouncement(null);
    setFormData({ title: '', content: '', isPinned: false });
  };

  const handleEdit = (announcement: Announcement) => {
    setEditingAnnouncement(announcement);
    setFormData({
      title: announcement.title,
      content: announcement.content,
      isPinned: announcement.isPinned,
    });
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('确定要删除该公告吗？')) {
      setAnnouncements(announcements.filter(a => a.id !== id));
    }
  };

  const handleTogglePin = (id: string) => {
    setAnnouncements(announcements.map(a => 
      a.id === id ? { ...a, isPinned: !a.isPinned } : a
    ));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">公告管理</h1>
          <p className="text-gray-400">发布和管理平台公告</p>
        </div>
        <button 
          onClick={() => {
            setShowForm(true);
            setEditingAnnouncement(null);
            setFormData({ title: '', content: '', isPinned: false });
          }}
          className="px-6 py-3 bg-gradient-to-r from-primary-600 to-accent-600 hover:from-primary-500 hover:to-accent-500 rounded-xl font-semibold transition-all flex items-center gap-2"
        >
          <Plus size={20} />
          发布公告
        </button>
      </div>

      {showForm && (
        <div className="p-6 rounded-2xl bg-white/5 border border-primary-500/30">
          <h3 className="text-lg font-bold mb-4">
            {editingAnnouncement ? '编辑公告' : '发布新公告'}
          </h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">公告标题</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-primary-500 outline-none transition-all"
                placeholder="请输入公告标题"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">公告内容</label>
              <textarea
                rows={4}
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-primary-500 outline-none transition-all resize-none"
                placeholder="请输入公告内容"
              />
            </div>
            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.isPinned}
                  onChange={(e) => setFormData({ ...formData, isPinned: e.target.checked })}
                  className="w-5 h-5 rounded border-white/20 bg-white/5 text-primary-600 focus:ring-primary-500"
                />
                <span className="text-sm">置顶公告</span>
              </label>
            </div>
            <div className="flex gap-3">
              <button
                onClick={handleSubmit}
                className="px-6 py-3 bg-gradient-to-r from-primary-600 to-accent-600 hover:from-primary-500 hover:to-accent-500 rounded-xl font-semibold transition-all"
              >
                {editingAnnouncement ? '保存修改' : '发布公告'}
              </button>
              <button
                onClick={() => {
                  setShowForm(false);
                  setEditingAnnouncement(null);
                }}
                className="px-6 py-3 bg-white/10 hover:bg-white/20 rounded-xl font-semibold transition-all"
              >
                取消
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {announcements.map((announcement) => (
          <div 
            key={announcement.id}
            className={`p-6 rounded-2xl bg-white/5 border transition-all ${
              announcement.isPinned 
                ? 'border-yellow-500/30 bg-yellow-500/5' 
                : 'border-white/10'
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  {announcement.isPinned && (
                    <span className="px-2 py-1 rounded bg-yellow-500/20 text-yellow-400 text-xs font-medium flex items-center gap-1">
                      <Pin size={12} />
                      置顶
                    </span>
                  )}
                  <h3 className="text-lg font-bold">{announcement.title}</h3>
                </div>
                <p className="text-gray-400 mb-4">{announcement.content}</p>
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <Clock size={14} />
                    创建于 {announcement.createdAt}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleTogglePin(announcement.id)}
                  className={`p-2 rounded-lg transition-colors ${
                    announcement.isPinned 
                      ? 'bg-yellow-500/20 text-yellow-400 hover:bg-yellow-500/30'
                      : 'hover:bg-white/10'
                  }`}
                  title={announcement.isPinned ? '取消置顶' : '置顶'}
                >
                  {announcement.isPinned ? <PinOff size={18} /> : <Pin size={18} />}
                </button>
                <button 
                  onClick={() => handleEdit(announcement)}
                  className="p-2 rounded-lg hover:bg-white/10 transition-colors"
                  title="编辑"
                >
                  <Edit size={18} />
                </button>
                <button 
                  onClick={() => handleDelete(announcement.id)}
                  className="p-2 rounded-lg hover:bg-red-500/10 transition-colors text-red-400"
                  title="删除"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {announcements.length === 0 && (
        <div className="text-center py-12 text-gray-400">
          <FileText size={48} className="mx-auto mb-4 opacity-50" />
          <p>暂无公告</p>
        </div>
      )}
    </div>
  );
}
