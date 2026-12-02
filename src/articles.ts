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
  wordCount: number;
  readingMinutes: number;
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

function countWords(md: string): number {
  const clean = md.replace(/[#>*`$\[\]()!|_-]/g, ' ').replace(/\s+/g, '');
  return clean.length;
}

const META: Array<{ slug: string; title: string; date: string; summary: string }> = [
  {
    "slug": "2026-03-28-luxun-after-nora-leaves",
    "title": "鲁迅：娜拉走后怎样",
    "date": "2026-03-28",
    "summary": "鲁迅：娜拉走后怎样"
  },
  {
    "slug": "2025-04-05-grossman-health-capital",
    "title": "Grossman 健康需求人力资本模型及其后续演进",
    "date": "2025-04-05",
    "summary": "Grossman 健康需求人力资本模型及其后续演进"
  },
  {
    "slug": "2025-02-05-beyond-the-ivory-tower",
    "title": "不做书斋里的酸秀才",
    "date": "2025-02-05",
    "summary": "不做书斋里的酸秀才"
  },
  {
    "slug": "2023-08-21-film-notes-01",
    "title": "观影随笔：《八角笼中》《热烈》《孤注一掷》《碟中谍 7》",
    "date": "2023-08-21",
    "summary": "观影随笔：《八角笼中》《热烈》《孤注一掷》《碟中谍 7》"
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
  const wordCount = countWords(body);
  const readingMinutes = Math.max(2, Math.round(wordCount / 420));
  return { ...item, body, toc: extractToc(body), wordCount, readingMinutes };
});
