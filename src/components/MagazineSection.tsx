import { useState } from 'react';
import { Camera, Compass, Coffee, Feather } from 'lucide-react';

const LIFE_CHAPTERS = [
  {
    id: 'craft',
    tab: '手艺与谋生',
    icon: Compass,
    title: '在成为“有用之材”前，先保留不被考评的好奇心',
    lead: '许多人在青年时期陷入焦虑，往往是因为把人生过成了一张等待打分的问卷。手艺、写作与田野观察的价值，恰恰在于它们允许人在“无用”的尝试里慢慢长出自己的判断力。',
    cards: [
      { label: '手艺习得', text: '把复杂技能拆成每天 30 分钟的最小闭环：先做出一个粗糙但真实可用的原型，再谈打磨。' },
      { label: '减压备忘', text: '区分“必须完成的硬约束”和“自我加码的完美主义”，在低谷期保留规律睡眠与散步。' },
      { label: '跨界阅读', text: '经济学之外，读植物志、地方史与烹饪书，让抽象概念重新落回具体的生活质地。' },
    ],
  },
  {
    id: 'rhythm',
    tab: '风物与节律',
    icon: Coffee,
    title: '草木、行旅与具体日子里的温和秩序',
    lead: '生活不是宏大叙事的附庸，它由清晨的光线、菜市场的季节更替、一次没有目的地的步行构成。',
    cards: [
      { label: '季节感', text: '记录春分、白露与冬至前后街巷光影和食材的变化，用身体感知时间而不只是日历。' },
      { label: '视觉摄影', text: '用镜头捕捉建筑纹理、旧书店桌面与傍晚水面反光，训练对日常细微秩序的敏感度。' },
      { label: '独处与对话', text: '保留不被消息通知打断的整块清晨，同时珍惜和三两位朋友不设议题的长谈。' },
    ],
  },
  {
    id: 'beginnings',
    tab: '早年与代际',
    icon: Feather,
    title: '理解我们从何处出发，又如何塑造下一代的早年环境',
    lead: '从发展经济学的人力资本形成到家庭日常的陪伴质量，生命最初几年的确定性与安全感，往往决定一个人日后探索世界的勇气。',
    cards: [
      { label: '早年环境', text: '稳定、可预期的家庭情绪与营养健康，比过早的智力竞赛更能保护长期好奇心。' },
      { label: '人口视角', text: '在低生育率时代重新理解“抚养”与“教育”：减少同质化内卷，尊重个体的多样节律。' },
      { label: '代际书信', text: '整理父辈口述与时代老照片，让家族记忆成为理解社会变迁的微观注脚。' },
    ],
  },
];

const GALLERY_FRAMES = [
  { title: '晨光与书桌', place: '日常 · Morning Study', caption: '未被打扰的清晨一小时，是一天秩序的起点。' },
  { title: '街角草木与砖石', place: '行旅 · Urban Botany', caption: '在水泥缝隙里生长的植物，提醒人保持柔韧。' },
  { title: '手工器物与茶汤', place: '手艺 · Tactile Craft', caption: '指尖触碰真实材质时，注意力自然回到当下。' },
];

export function MagazineSection() {
  const [activeId, setActiveId] = useState('craft');
  const current = LIFE_CHAPTERS.find((c) => c.id === activeId) || LIFE_CHAPTERS[0];
  const Icon = current.icon;

  return (
    <div className="space-y-16">
      {/* Interactive Magazine Chapters */}
      <section className="rounded-3xl bg-[#F0EFEA] border border-black/10 p-6 sm:p-10 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="font-mono-tab text-[12px] tracking-[0.16em] uppercase text-[#2D5242]">
              EDITORIAL JOURNAL · 生活主题策划
            </div>
            <h2 className="font-editorial text-[24px] sm:text-[28px] font-bold">生活的多维切片</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {LIFE_CHAPTERS.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setActiveId(c.id)}
                className={`px-4 py-1.5 rounded-full text-[13px] font-medium transition-colors cursor-pointer ${
                  activeId === c.id
                    ? 'bg-[#2D5242] text-[#FAF9F5]'
                    : 'bg-white text-[#141413] border border-black/10 hover:border-black/30'
                }`}
              >
                {c.tab}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-[#FAF9F5] border border-black/8 p-6 sm:p-8 space-y-6">
          <div className="space-y-3 max-w-3xl">
            <div className="inline-flex items-center gap-2 text-[#2D5242] font-mono-tab text-[12px]">
              <Icon className="w-4 h-4" />
              <span>{current.tab}</span>
            </div>
            <h3 className="font-editorial text-[22px] sm:text-[26px] font-bold leading-snug">{current.title}</h3>
            <p className="text-[15px] leading-[1.82] text-[#575652]">{current.lead}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            {current.cards.map((card) => (
              <div key={card.label} className="rounded-2xl bg-[#F0EFEA] p-5 space-y-2 border border-black/6">
                <div className="font-mono-tab text-[12px] font-semibold text-[#2D5242]">{card.label}</div>
                <p className="text-[13.5px] leading-[1.75] text-[#3F3E3B]">{card.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Photography Strip */}
      <section className="space-y-6">
        <div className="flex items-center justify-between border-b border-black/10 pb-3">
          <div className="inline-flex items-center gap-2 font-editorial text-[22px] font-bold">
            <Camera className="w-5 h-5 text-[#2D5242]" />
            <span>光影与风物志</span>
          </div>
          <span className="font-mono-tab text-[12px] text-[#7A7872]">Visual Field Notes</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {GALLERY_FRAMES.map((frame) => (
            <div key={frame.title} className="rounded-2xl overflow-hidden bg-[#F0EFEA] border border-black/10 flex flex-col">
              <div className="aspect-[16/10] overflow-hidden bg-[#E5E2D8]">
                <img src="/images/hero.jpg" alt={frame.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="p-5 space-y-1.5">
                <div className="font-mono-tab text-[11px] uppercase tracking-wider text-[#2D5242]">{frame.place}</div>
                <h3 className="font-editorial text-[18px] font-bold">{frame.title}</h3>
                <p className="text-[13.5px] leading-relaxed text-[#575652]">{frame.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
