import { readFile, writeFile } from 'node:fs/promises';

const read = (path) => readFile(path, 'utf8');
const origin = 'https://' + (await read('CNAME')).trim();
const issue = JSON.parse(await read('src/issue.json'));
const retired = JSON.parse(await read('src/legacySlugs.json'));
const routes = ['/', ...process.argv.slice(2)];
const topicLabels = { lao: '阿尔茨海默与照护', bing: '人体系统疾病图谱', si: '死亡教育四堂课' };
const hallTitles = {
  sheng: '申椿 · 生 · Sencium Living',
  lao: '申椿 · 老 · Sencium Aging',
  bing: '申椿 · 病 · Sencium Illness',
  si: '申椿 · 死 · Sencium Mortality',
};
if (topicLabels[issue.key]) routes.push('/topics');

const home = await read('dist/index.html');
const hallTitle = hallTitles[issue.key] ?? `申椿 · ${issue.char}`;
for (const route of routes.slice(1)) {
  const label = route === '/manual' ? '申椿诊疗手册 · Sencium Medical Manual' : topicLabels[issue.key];
  const title = route === '/manual' ? label : `${label} · 申椿 · ${issue.char}`;
  const page = home
    .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${title}`)
    .replace(/(<meta (?:property="og:description"|name="description") content=")[^"]*/g, `$1${label}`)
    .replaceAll(origin + '/"', origin + route + '"');
  await writeFile('dist' + route + '.html', page);
}
const entries = routes.map((path) => '  <url><loc>' + origin + path + '</loc></url>');
await writeFile(
  'dist/sitemap.xml',
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    entries.join('\n') +
    '\n</urlset>\n'
);
await writeFile(
  'dist/robots.txt',
  'User-agent: *\nAllow: /\n\nSitemap: ' + origin + '/sitemap.xml\n'
);
await writeFile(
  'dist/_redirects',
  retired
    .map((slug) => '/article/' + encodeURIComponent(slug) + ' https://sencium.org/notes/' + encodeURIComponent(slug) + ' 301')
    .join('\n') + '\n'
);
