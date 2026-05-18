import { Link } from 'react-router-dom';
import { 
  Image, 
  Video, 
  Mic, 
  Package, 
  CheckCircle, 
  ArrowRight, 
  Sparkles, 
  Star, 
  Heart,
  Zap,
  Trophy,
} from 'lucide-react';

const tools = [
  {
    name: '图片生成',
    description: '输入提示词，秒级生成商业级图片，支持多种风格和尺寸',
    icon: Image,
    path: '/tools/image-generation',
    color: 'from-pink-500 to-rose-500',
  },
  {
    name: '图片编辑',
    description: '去水印、换背景、抠图、换色、溶图、精修等9种专业功能',
    icon: Image,
    path: '/tools/image-editing',
    color: 'from-purple-500 to-indigo-500',
  },
  {
    name: '视频生成',
    description: '文生视频、图生视频，AI驱动高质量视频创作',
    icon: Video,
    path: '/tools/video-generation',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    name: '视频编辑',
    description: '数字人口播、动作迁移、人物替换，视频后期一步到位',
    icon: Video,
    path: '/tools/video-editing',
    color: 'from-green-500 to-emerald-500',
  },
  {
    name: '语音克隆',
    description: '上传参考音频，精准克隆音色，支持任意文字转语音',
    icon: Mic,
    path: '/tools/voice-cloning',
    color: 'from-orange-500 to-amber-500',
  },
  {
    name: '一键商详',
    description: '手机壳渲染、钻戒精修，专为电商卖家打造的一键生成商品详情页',
    icon: Package,
    path: '/tools/e-commerce',
    color: 'from-red-500 to-pink-500',
  },
];

const pricingPlans = [
  {
    name: '免费版',
    price: '¥0',
    features: [
      '初始赠送 260 T 体验额度',
      '全部 AI 工具可用',
      '临时存储 30 MB',
      '无消费折扣（原价）',
    ],
    isPopular: false,
    buttonText: '免费注册',
  },
  {
    name: '基础版',
    price: '¥99',
    features: [
      '初始赠送 4,500 T 体验额度',
      '全部 AI 工具可用',
      '临时存储 100 MB',
      '消费享 98 折',
    ],
    isPopular: true,
    buttonText: '联系开通',
  },
  {
    name: '专业版',
    price: '¥299',
    features: [
      '初始赠送 11,200 T 体验额度',
      '全部 AI 工具可用',
      '临时存储 200 MB',
      '消费享 95 折',
    ],
    isPopular: false,
    buttonText: '联系开通',
  },
  {
    name: '企业版',
    price: '¥999',
    features: [
      '初始赠送 22,700 T 体验额度',
      '全部 AI 工具可用',
      '临时存储 300 MB',
      '消费享 90 折',
    ],
    isPopular: false,
    buttonText: '联系开通',
  },
];

const steps = [
  {
    number: 1,
    title: '注册账号',
    description: '快速注册，获取免费体验额度',
    icon: Star,
  },
  {
    number: 2,
    title: '充值Token',
    description: '选择合适的套餐，获取更多创作额度',
    icon: Trophy,
  },
  {
    number: 3,
    title: '选择工具',
    description: '根据需求选择适合的AI工具开始创作',
    icon: Sparkles,
  },
  {
    number: 4,
    title: '下载成果',
    description: '创作完成后，快速下载您的作品',
    icon: Zap,
  },
];

const announcements = [
  {
    title: '【💛模型下架💛】官渠线路2的GPT image2-pro高清模型资源不足下架，上架GPT image2 模型，也支持2K4K高清',
    date: '2024-01-15',
  },
  {
    title: '【💛视频功能上线💛】文生视频功能上线，当前已接入三个Wan视频模型',
    date: '2024-01-10',
  },
  {
    title: '【💛上新模型渠道💛】新增官方直通image2模型，稳定高效，1K不加价，其他高清尺寸价格变动，请按需选择。',
    date: '2024-01-05',
  },
  {
    title: '【💛上新模型渠道💛】最新上线渠道二生图模型image2，实测通畅效果，效果佳，欢迎测试反馈。',
    date: '2024-01-01',
  },
];

export default function Home() {
  return (
    <div className="text-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden px-6 py-20 lg:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-dark-900 via-primary-900/50 to-dark-900" />
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-20 w-72 h-72 bg-primary-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-20 w-72 h-72 bg-accent-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        </div>
        
        <div className="relative max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-8">
            <Sparkles size={18} className="text-accent-400" />
            <span className="text-sm">AI创作平台，让创意无限</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-to-r from-white via-primary-200 to-accent-200 bg-clip-text text-transparent">
              一个平台，满足所有
            </span>
            <br />
            <span className="bg-gradient-to-r from-primary-400 to-accent-400 bg-clip-text text-transparent">
              AI创作需求
            </span>
          </h1>
          
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            从图片生成到视频编辑，从语音克隆到电商设计，一站式AI创作平台，助您轻松实现创意。
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/register"
              className="px-8 py-4 bg-gradient-to-r from-primary-600 to-accent-600 hover:from-primary-500 hover:to-accent-500 rounded-xl font-semibold text-lg transition-all hover:shadow-2xl hover:shadow-primary-500/25 flex items-center justify-center gap-2"
            >
              免费注册，领取260Token
              <ArrowRight size={20} />
            </Link>
            <Link
              to="/login"
              className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 rounded-xl font-semibold text-lg transition-all"
            >
              已有账号，直接登录
            </Link>
          </div>
        </div>
      </section>

      {/* AI Tools Section */}
      <section className="px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            强大的AI工具
          </h2>
          <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
            多种专业AI工具，满足您不同的创作需求
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tools.map((tool, index) => (
              <Link
                key={index}
                to={tool.path}
                className="group relative p-6 rounded-2xl bg-gradient-to-br from-white/5 to-white/10 border border-white/10 hover:border-white/30 transition-all hover:shadow-2xl hover:shadow-primary-500/10"
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${tool.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <tool.icon size={28} className="text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">{tool.name}</h3>
                <p className="text-gray-400 mb-4">{tool.description}</p>
                <div className="flex items-center gap-2 text-primary-400 font-medium">
                  立即使用
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Steps Section */}
      <section className="px-6 py-20 bg-black/20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            4步开始AI创作
          </h2>
          <p className="text-gray-400 text-center mb-12">
            简单几步，开启您的AI创作之旅
          </p>
          
          <div className="grid md:grid-cols-4 gap-6">
            {steps.map((step, index) => (
              <div key={index} className="relative text-center">
                <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-primary-600 to-accent-600 flex items-center justify-center mb-4 shadow-lg">
                  <span className="text-2xl font-bold">{step.number}</span>
                </div>
                <h3 className="text-lg font-bold mb-2">{step.title}</h3>
                <p className="text-gray-400 text-sm">{step.description}</p>
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-8 right-0 w-full h-0.5 bg-gradient-to-r from-primary-600 to-transparent" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            灵活定价，按需开通
          </h2>
          <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
            选择适合您的套餐，获取更多创作额度和专属优惠
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pricingPlans.map((plan, index) => (
              <div
                key={index}
                className={`relative p-6 rounded-2xl transition-all ${
                  plan.isPopular
                    ? 'bg-gradient-to-br from-primary-900/50 to-accent-900/50 border-2 border-primary-500 shadow-2xl shadow-primary-500/20'
                    : 'bg-gradient-to-br from-white/5 to-white/10 border border-white/10 hover:border-white/30'
                }`}
              >
                {plan.isPopular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full text-sm font-semibold">
                    推荐
                  </div>
                )}
                <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                <div className="text-4xl font-bold mb-6">{plan.price}</div>
                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-2 text-gray-300">
                      <CheckCircle size={18} className="text-accent-400 shrink-0 mt-0.5" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to={plan.isPopular ? '/register' : '/contact'}
                  className={`block w-full py-3 rounded-xl font-semibold text-center transition-all ${
                    plan.isPopular
                      ? 'bg-gradient-to-r from-primary-600 to-accent-600 hover:from-primary-500 hover:to-accent-500'
                      : 'bg-white/10 hover:bg-white/20 border border-white/20'
                  }`}
                >
                  {plan.buttonText}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Announcements Section */}
      <section className="px-6 py-20 bg-black/20">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-2">
                最新动态
              </h2>
              <p className="text-gray-400">
                了解平台最新更新和功能
              </p>
            </div>
            <Link
              to="/announcements"
              className="text-primary-400 hover:text-primary-300 font-medium flex items-center gap-2"
            >
              查看全部
              <ArrowRight size={16} />
            </Link>
          </div>
          
          <div className="space-y-4">
            {announcements.map((announcement, index) => (
              <div
                key={index}
                className="p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all"
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-medium flex-1">{announcement.title}</h3>
                  <span className="text-gray-500 text-sm shrink-0">{announcement.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="p-12 rounded-3xl bg-gradient-to-br from-primary-900/50 to-accent-900/50 border border-white/10">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              准备好开始AI创作了吗？
            </h2>
            <p className="text-gray-300 mb-8">
              立即注册，免费获得260Token，开启您的AI创作之旅
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/register"
                className="px-8 py-4 bg-gradient-to-r from-primary-600 to-accent-600 hover:from-primary-500 hover:to-accent-500 rounded-xl font-semibold text-lg transition-all hover:shadow-2xl hover:shadow-primary-500/25"
              >
                免费注册
              </Link>
              <Link
                to="/pricing"
                className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 rounded-xl font-semibold text-lg transition-all"
              >
                查看套餐
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-12 border-t border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                  <span className="text-xl font-bold">AI</span>
                </div>
                <span className="text-xl font-bold">ai-token</span>
              </div>
              <p className="text-gray-400 text-sm">
                一站式AI创作平台，让创意无限可能
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">AI工具</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><Link to="/tools/image-generation" className="hover:text-white">图片生成</Link></li>
                <li><Link to="/tools/image-editing" className="hover:text-white">图片编辑</Link></li>
                <li><Link to="/tools/video-generation" className="hover:text-white">视频生成</Link></li>
                <li><Link to="/tools/voice-cloning" className="hover:text-white">语音克隆</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">帮助</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><Link to="/faq" className="hover:text-white">常见问题</Link></li>
                <li><Link to="/points-rules" className="hover:text-white">积分规则</Link></li>
                <li><Link to="/announcements" className="hover:text-white">网站公告</Link></li>
                <li><Link to="/contact" className="hover:text-white">联系我们</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">关注我们</h4>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors cursor-pointer">
                  <Heart size={20} />
                </div>
                <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors cursor-pointer">
                  <Star size={20} />
                </div>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-white/10 text-center text-gray-500 text-sm">
            © 2024 ai-token. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
