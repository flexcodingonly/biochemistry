import fs from 'node:fs';
import path from 'node:path';

const rootDir = path.resolve(import.meta.dirname, '..');
const outArg = process.argv.find((a) => a.startsWith('--out='));
const outDirName = outArg ? outArg.replace('--out=', '') : 'public';
const outDir = path.resolve(rootDir, outDirName);

const rawSiteUrl =
  process.env.SITE_URL ||
  'https://ais-pre-3loel2lqyddxpmrchmbywj-556951029607.europe-west2.run.app';
const baseUrl = rawSiteUrl.endsWith('/') ? rawSiteUrl : `${rawSiteUrl}/`;

const dataFiles = [
  'src/data/testsMetabolicOrgan.ts',
  'src/data/testsElectrolyteEndocrine.ts',
  'src/data/testsSpecialtyPanels.ts',
];

const testIds = [];
const seenIds = new Set();

for (const relFile of dataFiles) {
  const content = fs.readFileSync(path.join(rootDir, relFile), 'utf8');
  const matches = content.matchAll(/^\s*id:\s*['"]([a-z0-9-]+)['"],/gm);
  for (const m of matches) {
    const id = m[1];
    if (!seenIds.has(id)) {
      seenIds.add(id);
      testIds.push(id);
    }
  }
}

const tabs = [
  { id: 'ana-sayfa', priority: '1.0', changefreq: 'weekly', isHome: true },
  { id: 'hakkimizda', priority: '0.9', changefreq: 'monthly' },
  { id: 'tahlil-rehberi', priority: '0.95', changefreq: 'weekly' },
  { id: 'hazirlik-rehberi', priority: '0.9', changefreq: 'monthly' },
  { id: 'organ-tahlilleri', priority: '0.9', changefreq: 'monthly' },
  { id: 'panel-mantigi', priority: '0.9', changefreq: 'monthly' },
  { id: 'tumor-belirtecleri', priority: '0.9', changefreq: 'monthly' },
  { id: 'neden-degisti', priority: '0.85', changefreq: 'monthly' },
  { id: 'perde-arkasi', priority: '0.8', changefreq: 'monthly' },
  { id: 'ne-yapar', priority: '0.85', changefreq: 'monthly' },
];

const today = new Date().toISOString().split('T')[0];

function escapeXml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

const urlEntries = [];

for (const tab of tabs) {
  const loc = tab.isHome ? baseUrl : `${baseUrl}?sekme=${tab.id}`;
  urlEntries.push({ loc, priority: tab.priority, changefreq: tab.changefreq });
}

for (const id of testIds) {
  urlEntries.push({
    loc: `${baseUrl}?sekme=tahlil-rehberi&test=${id}`,
    priority: '0.85',
    changefreq: 'monthly',
  });
}

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries
  .map(
    (entry) => `  <url>
    <loc>${escapeXml(entry.loc)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${baseUrl}sitemap.xml
`;

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'sitemap.xml'), sitemapXml, 'utf8');
fs.writeFileSync(path.join(outDir, 'robots.txt'), robotsTxt, 'utf8');

console.log(
  `Generated sitemap.xml (${urlEntries.length} URLs: ${tabs.length} tabs + ${testIds.length} tests) and robots.txt in ${outDirName}/ for ${baseUrl}`
);
