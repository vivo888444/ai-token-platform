import { Link } from 'react-router-dom';
import { ArrowLeft, HelpCircle, FileText, Phone, CreditCard, Mail } from 'lucide-react';

interface GenericPageProps {
  title: string;
  icon: any;
  children: React.ReactNode;
}

export default function GenericPage({ title, icon: Icon, children }: GenericPageProps) {
  return (
    <div className="text-white min-h-screen">
      <div className="px-6 py-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition-colors"
        >
          <ArrowLeft size={20} />
          返回首页
        </Link>

        <div className="flex items-center gap-4 mb-8">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
            <Icon size={28} className="text-white" />
          </div>
          <h1 className="text-3xl font-bold">{title}</h1>
        </div>
      </div>

      <div className="px-6 pb-12">
        <div className="max-w-4xl mx-auto">
          {children}
        </div>
      </div>
    </div>
  );
}

export function FAQPage() {
  const faqs = [
    {
      question: 'Token 是什么？如何获取？',
      answer: 'Token 是平台的虚拟货币，用于支付各种 AI 工具的使用费用。您可以通过注册赠送、充值购买、参与活动等方式获取 Token。',
    },
    {
      question: '签到的积分有效期多久？',
      answer: '签到获得的积分永久有效，不会过期。您可以随时使用积分兑换 Token 或其他福利。',
    },
    {
      question: '上传和生成的图片/文件保存多久？',
      answer: '免费用户的文件会保存 7 天，付费用户的文件会保存 30 天。建议您及时下载重要文件到本地保存。',
    },
    {
      question: '什么是云端 ComfyUI？',
      answer: '云端 ComfyUI 是我们提供的在线 AI 绘画工作流工具，无需本地安装，直接在浏览器中使用，支持多种高级功能和自定义工作流。',
    },
    {
      question: '如何充值？支持哪些支付方式？',
      answer: '您可以在用户中心进行充值，支持微信支付、支付宝等多种支付方式。充值后即时到账，可立即使用。',
    },
    {
      question: '可以退款吗？',
      answer: '未使用的 Token 可以申请退款，退款会原路返回到您的支付账户。具体退款政策请查看用户协议。',
    },
  ];

  return (
    <GenericPage title="常见问题" icon={HelpCircle}>
      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <div key={index} className="p-6 rounded-2xl bg-white/5 border border-white/10">
            <h3 className="text-lg font-semibold mb-3">{faq.question}</h3>
            <p className="text-gray-400">{faq.answer}</p>
          </div>
        ))}
      </div>
    </GenericPage>
  );
}

export function PointsRulesPage() {
  return (
    <GenericPage title="积分规则" icon={CreditCard}>
      <div className="space-y-6">
        <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
          <h3 className="text-xl font-semibold mb-4">获取积分</h3>
          <ul className="space-y-3 text-gray-400">
            <li className="flex items-start gap-3">
              <span className="w-2 h-2 rounded-full bg-accent-400 shrink-0 mt-2"></span>
              <span>每日签到：首次签到获得 10 积分，连续签到递增</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-2 h-2 rounded-full bg-accent-400 shrink-0 mt-2"></span>
              <span>邀请好友：每邀请一位好友注册获得 100 积分</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-2 h-2 rounded-full bg-accent-400 shrink-0 mt-2"></span>
              <span>完成任务：完成平台任务获得相应积分奖励</span>
            </li>
          </ul>
        </div>

        <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
          <h3 className="text-xl font-semibold mb-4">使用积分</h3>
          <ul className="space-y-3 text-gray-400">
            <li className="flex items-start gap-3">
              <span className="w-2 h-2 rounded-full bg-primary-400 shrink-0 mt-2"></span>
              <span>积分可以按 100:1 的比例兑换 Token</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-2 h-2 rounded-full bg-primary-400 shrink-0 mt-2"></span>
              <span>积分可以参与抽奖活动</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-2 h-2 rounded-full bg-primary-400 shrink-0 mt-2"></span>
              <span>积分可以兑换专属功能和服务</span>
            </li>
          </ul>
        </div>
      </div>
    </GenericPage>
  );
}

export function AnnouncementsPage() {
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
    {
      title: '【💛平台更新💛】本次更新上线【图像提示词反推功能】+【白色风格】，如有问题欢迎反馈修正。',
      date: '2023-12-28',
    },
  ];

  return (
    <GenericPage title="网站公告" icon={FileText}>
      <div className="space-y-4">
        {announcements.map((item, index) => (
          <div key={index} className="p-6 rounded-2xl bg-white/5 border border-white/10">
            <div className="flex items-start justify-between gap-4">
              <h3 className="font-semibold flex-1">{item.title}</h3>
              <span className="text-gray-500 text-sm shrink-0">{item.date}</span>
            </div>
          </div>
        ))}
      </div>
    </GenericPage>
  );
}

export function ContactPage() {
  return (
    <GenericPage title="联系我们" icon={Phone}>
      <div className="space-y-6">
        <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
          <h3 className="text-xl font-semibold mb-4">联系方式</h3>
          <ul className="space-y-4 text-gray-400">
            <li className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary-600/30 flex items-center justify-center">
                <Mail size={20} />
              </div>
              <div>
                <p className="text-sm text-gray-500">邮箱</p>
                <p>support@ai-token.vip</p>
              </div>
            </li>
            <li className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary-600/30 flex items-center justify-center">
                <Phone size={20} />
              </div>
              <div>
                <p className="text-sm text-gray-500">工作时间</p>
                <p>周一至周日 9:00-21:00</p>
              </div>
            </li>
          </ul>
        </div>

        <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
          <h3 className="text-xl font-semibold mb-4">快速反馈</h3>
          <p className="text-gray-400 mb-6">如果您有任何问题或建议，欢迎通过以下方式反馈：</p>
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">您的邮箱</label>
              <input
                type="email"
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all"
                placeholder="请输入您的邮箱"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">问题描述</label>
              <textarea
                rows={4}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all resize-none"
                placeholder="请详细描述您的问题或建议"
              ></textarea>
            </div>
            <button
              type="submit"
              className="px-6 py-3 bg-gradient-to-r from-primary-600 to-accent-600 hover:from-primary-500 hover:to-accent-500 rounded-xl font-semibold transition-all"
            >
              提交反馈
            </button>
          </form>
        </div>
      </div>
    </GenericPage>
  );
}
