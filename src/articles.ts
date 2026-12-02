export interface ArticleMeta {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  body: string;
}

const rawModules = import.meta.glob('./content/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

function stripFrontmatter(raw: string) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  return m ? m[2].trim() : raw;
}

const META: Array<{ slug: string; title: string; date: string; excerpt: string }> = [
  {
    "slug": "2026-03-28-luxun-after-nora-leaves",
    "title": "鲁迅：娜拉走后怎样",
    "date": "2026-03-28",
    "excerpt": "娜拉走后怎样 鲁迅 · 一九二三年十二月二十六日 《娜（nuó）拉走后怎样》是鲁迅先生于一九二三年十二月二十六日在北京女子高等师范学校文艺会上的一篇演讲稿。后来收入他的杂文集《坟》。 〔1〕本篇最初发表于一九二四年北京女子高等师范学校《文艺会刊》第六期。同年八月一日上海《妇女杂志…"
  },
  {
    "slug": "2025-04-05-grossman-health-capital",
    "title": "Grossman 健康需求人力资本模型及其后续演进",
    "date": "2025-04-05",
    "excerpt": "◉▦◆ 文章概览 Grossman(1972)开发的健康需求人力资本模型（Michael Grossman model, MGM）为理解健康结果的决定因素提供了全新的理论范式，MGM将健康视为一种能够产生健康时间进而增加消费者效用的耐用资本，对医疗保健的消费应看作是对健康资本的投…"
  },
  {
    "slug": "2025-02-05-beyond-the-ivory-tower",
    "title": "不做书斋里的酸秀才",
    "date": "2025-02-05",
    "excerpt": "▼◆■ 以下内容生成自 Deepseek 我问DeepSeek: 我是一个刚刚入学的博士生，但对未来就业和科研比较迷茫，你可以模仿毛主席的语气和风格，为我指明方向吗？最后可以再附一首以沁园春为词牌的诗词。 DeepSeek生成的三个回答，我觉得都还挺好。 遂修改后分享以共勉，但纯…"
  },
  {
    "slug": "2023-08-21-film-notes-01",
    "title": "观影随笔：《八角笼中》《热烈》《孤注一掷》《碟中谍 7》",
    "date": "2023-08-21",
    "excerpt": "以下言论如有不当，纯是作者愚蠢，无其他用意。 八角笼中&热烈 假如聚光灯下没有奇迹，我们何去何从？ 其实这两部电影也不是一块看的，甚至看这两部电影时有着完全不同的心情，但这两部电影情节太像了，甚至于电影结束后我想吐槽的点也都差不多，只是大鹏在找人拍片这方面比王宝强经验丰富多了 打…"
  },
  {
    "slug": "2026-11-28-what-is-health-economics-intro",
    "title": "如此健康三十年 · 序章：健康经济学研究些什么？",
    "date": "",
    "excerpt": "在诊室里，决定一个人能不能好起来的，往往不只是化验单和手术刀。当医学回答完“这种病该怎么治”，紧接着的便是另一串同样棘手的问题：谁来付钱、医生为什么这样开药、新药值不值得研发、人为什么在健康这件事上屡屡算不清账。 走进医院门诊大厅，每个人都会在几分钟内体会到一种奇特的无力感。 手…"
  }
];

export const ARTICLES: ArticleMeta[] = META.map((item) => {
  const key = `./content/${item.slug}.md`;
  return { ...item, body: stripFrontmatter(rawModules[key] || '') };
});
