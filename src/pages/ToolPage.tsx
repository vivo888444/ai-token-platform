import { useParams, Link } from 'react-router-dom';
import { Image, Video, Mic, Package, Palette, ArrowLeft, Sparkles, CheckCircle } from 'lucide-react';

const toolData: Record<string, {
  name: string;
  icon: any;
  description: string;
  features: string[];
  color: string;
}> = {
  'image-generation': {
    name: '图片生成',
    icon: Image,
    description: '输入提示词，秒级生成商业级图片，支持多种风格和尺寸',
    features: [
      '支持多种AI模型（GPT image2、Midjourney等）',
      '支持1K、2K、4K高清输出',
      '多种绘画风格可选',
      '智能提示词优化',
      '批量生成功能',
    ],
    color: 'from-pink-500 to-rose-500',
  },
  'image-editing': {
    name: '图片编辑',
    icon: Image,
    description: '去水印、换背景、抠图、换色、溶图、精修等9种专业功能',
    features: [
      'AI智能抠图，一键去背景',
      '智能去水印',
      '图片换色、风格迁移',
      '高清放大',
      '智能修图',
    ],
    color: 'from-purple-500 to-indigo-500',
  },
  'video-generation': {
    name: '视频生成',
    icon: Video,
    description: '文生视频、图生视频，AI驱动高质量视频创作',
    features: [
      '文字生成视频',
      '图片生成视频',
      '多种视频风格',
      '支持长视频生成',
      '高清视频输出',
    ],
    color: 'from-blue-500 to-cyan-500',
  },
  'video-editing': {
    name: '视频编辑',
    icon: Video,
    description: '数字人口播、动作迁移、人物替换，视频后期一步到位',
    features: [
      '数字人口播',
      '动作迁移',
      '人物替换',
      '视频增强',
      '智能剪辑',
    ],
    color: 'from-green-500 to-emerald-500',
  },
  'voice-cloning': {
    name: '语音克隆',
    icon: Mic,
    description: '上传参考音频，精准克隆音色，支持任意文字转语音',
    features: [
      '精准音色克隆',
      '支持多种语言',
      '情感控制',
      '长文本生成',
      '批量生成',
    ],
    color: 'from-orange-500 to-amber-500',
  },
  'prompt-reverse': {
    name: '反推提示词',
    icon: Palette,
    description: '上传图片，AI智能分析并反推生成提示词',
    features: [
      '图片分析',
      '提示词生成',
      '多语言支持',
      '风格分析',
      '一键复制',
    ],
    color: 'from-teal-500 to-cyan-500',
  },
  'e-commerce': {
    name: '一键商详',
    icon: Package,
    description: '手机壳渲染、钻戒精修，专为电商卖家打造的一键生成商品详情页',
    features: [
      '商品图片精修',
      '背景替换',
      '场景渲染',
      '详情页模板',
      '批量处理',
    ],
    color: 'from-red-500 to-pink-500',
  },
  'style-copy': {
    name: '风格复刻',
    icon: Palette,
    description: '学习参考图片风格，应用到新的创作中',
    features: [
      '风格学习',
      '风格迁移',
      '多种风格可选',
      '自定义风格',
      '批量处理',
    ],
    color: 'from-violet-500 to-purple-500',
  },
  'comfyui': {
    name: '云端ComfyUI',
    icon: Image,
    description: '云端ComfyUI工作流，无需本地安装即可使用',
    features: [
      '云端运行',
      '多种工作流',
      '自定义工作流',
      '高速渲染',
      '批量处理',
    ],
    color: 'from-indigo-500 to-blue-500',
  },
};

export default function ToolPage() {
  const { toolId } = useParams<{ toolId: string }>();
  const tool = toolId ? toolData[toolId] : null;

  if (!tool) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">工具未找到</h2>
          <Link to="/" className="text-primary-400 hover:text-primary-300">
            返回首页
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="text-white min-h-screen">
      {/* Header */}
      <div className="px-6 py-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition-colors"
        >
          <ArrowLeft size={20} />
          返回首页
        </Link>
        
        <div className="flex items-start gap-6">
          <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${tool.color} flex items-center justify-center shadow-lg`}>
            <tool.icon size={40} className="text-white" />
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2">{tool.name}</h1>
            <p className="text-gray-400 text-lg">{tool.description}</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-6 pb-12">
        <div className="max-w-6xl mx-auto">
          {/* Coming Soon Placeholder */}
          <div className="text-center py-20 bg-gradient-to-br from-white/5 to-white/10 rounded-3xl border border-white/10 mb-12">
            <Sparkles size={64} className="mx-auto text-accent-400 mb-6" />
            <h2 className="text-2xl font-bold mb-4">功能开发中</h2>
            <p className="text-gray-400 mb-8">
              此功能正在紧张开发中，敬请期待！
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/register"
                className="px-8 py-4 bg-gradient-to-r from-primary-600 to-accent-600 hover:from-primary-500 hover:to-accent-500 rounded-xl font-semibold text-lg transition-all"
              >
                注册账号，抢先体验
              </Link>
              <Link
                to="/"
                className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 rounded-xl font-semibold text-lg transition-all"
              >
                浏览其他工具
              </Link>
            </div>
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Sparkles size={24} className="text-accent-400" />
                功能特点
              </h3>
              <ul className="space-y-4">
                {tool.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle size={20} className="text-accent-400 shrink-0 mt-0.5" />
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
              <h3 className="text-xl font-bold mb-6">如何使用</h3>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary-600 flex items-center justify-center shrink-0 font-bold">1</div>
                  <div>
                    <h4 className="font-semibold mb-1">注册账号</h4>
                    <p className="text-gray-400 text-sm">注册并登录您的账号</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary-600 flex items-center justify-center shrink-0 font-bold">2</div>
                  <div>
                    <h4 className="font-semibold mb-1">充值Token</h4>
                    <p className="text-gray-400 text-sm">获取足够的创作额度</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary-600 flex items-center justify-center shrink-0 font-bold">3</div>
                  <div>
                    <h4 className="font-semibold mb-1">开始创作</h4>
                    <p className="text-gray-400 text-sm">使用工具开始您的创作</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
