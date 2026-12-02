export interface TocItem {
  id: string;
  level: 2 | 3;
  text: string;
}

export interface ArticleMeta {
  slug: string;
  title: string;
  date: string;
  summary: string;
  body: string;
  toc: TocItem[];
}

const rawModules = import.meta.glob('./content/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

function stripFrontmatter(raw: string) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  return m ? m[2].trim() : raw;
}

export function slugifyHeading(text: string): string {
  return text.toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, '').trim().replace(/\s+/g, '-');
}

function extractToc(md: string): TocItem[] {
  const items: TocItem[] = [];
  for (const line of md.split(/\r?\n/)) {
    const m = line.match(/^(#{2,3})\s+(.+)$/);
    if (!m) continue;
    const level = m[1].length as 2 | 3;
    const text = m[2].replace(/[*_`]/g, '').trim();
    items.push({ id: slugifyHeading(text), level, text });
  }
  return items;
}

const META: Array<{ slug: string; title: string; date: string; summary: string }> = [
  {
    "slug": "2026-03-28-luxun-after-nora-leaves",
    "title": "鲁迅：娜拉走后怎样",
    "date": "2026-03-28",
    "summary": "重读鲁迅 1923 年讲演：醒来后无路可走时，真正决定自由与尊严的往往是经济独立与谋生手艺。"
  },
  {
    "slug": "2025-04-05-grossman-health-capital",
    "title": "Grossman 健康需求人力资本模型及其后续演进",
    "date": "2025-04-05",
    "summary": "介绍 Michael Grossman 健康人力资本模型：健康既是消费品也是投资品，并梳理后续半个世纪的理论扩展。"
  },
  {
    "slug": "2025-02-05-beyond-the-ivory-tower",
    "title": "不做书斋里的酸秀才",
    "date": "2025-02-05",
    "summary": "提醒自己不做一个只活在文献缝隙里的书斋学者，保持走近真实医院、街巷与日常生活的提问锐气。"
  },
  {
    "slug": "2023-08-21-film-notes-01",
    "title": "观影随笔：《八角笼中》《热烈》《孤注一掷》《碟中谍 7》",
    "date": "2023-08-21",
    "summary": "四部电影的短小观后感，记录彼时对普通人处境、叙事节奏与现实张力的零散观察。"
  },
  {
    "slug": "2026-11-28-what-is-health-economics-intro",
    "title": "如此健康三十年 · 序章：健康经济学研究些什么？",
    "date": "",
    "summary": "从阿罗与格罗斯曼的学科起点出发，解释为什么看病不能像买菜，以及健康经济学在真实诊室与制度中研究什么。"
  }
];

export const ARTICLES: ArticleMeta[] = META.map((item) => {
  const key = `./content/${item.slug}.md`;
  const body = stripFrontmatter(rawModules[key] || '');
  return { ...item, body, toc: extractToc(body) };
});
