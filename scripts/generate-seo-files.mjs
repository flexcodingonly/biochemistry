import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const rootDir = path.resolve(import.meta.dirname, '..');
const outArg = process.argv.find((a) => a.startsWith('--out='));
const outDirName = outArg ? outArg.replace('--out=', '') : 'public';
const outDir = path.resolve(rootDir, outDirName);

const rawSiteUrl = process.env.SITE_URL || 'https://drkemalsonmez.com/';
const baseUrl = rawSiteUrl.endsWith('/') ? rawSiteUrl : `${rawSiteUrl}/`;

function resolveGitLastMod(relPath, fallbackDate = '2026-12-16') {
  try {
    const out = execFileSync(
      'git',
      ['log', '-1', '--format=%cs', '--', relPath],
      { cwd: rootDir, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }
    ).trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(out)) return out;
  } catch {
    // Fallback when .git history is absent
  }
  return fallbackDate;
}

const dataFiles = [
  { file: 'src/data/testsMetabolicOrgan.ts', fallbackDate: '2026-12-16' },
  { file: 'src/data/testsElectrolyteEndocrine.ts', fallbackDate: '2026-12-16' },
  { file: 'src/data/testsSpecialtyPanels.ts', fallbackDate: '2026-12-16' },
];

const testEntries = [];
const seenIds = new Set();

for (const { file, fallbackDate } of dataFiles) {
  const content = fs.readFileSync(path.join(rootDir, file), 'utf8');
  const lastmod = resolveGitLastMod(file, fallbackDate);
  const matches = content.matchAll(/^\s*id:\s*['"]([a-z0-9-]+)['"],/gm);
  for (const m of matches) {
    const id = m[1];
    if (!seenIds.has(id)) {
      seenIds.add(id);
      testEntries.push({ id, lastmod });
    }
  }
}

const tabs = [
  { id: 'ana-sayfa', priority: '1.0', changefreq: 'weekly', isHome: true, src: 'src/components/tabs/TabHomePage.tsx' },
  { id: 'hakkimizda', priority: '0.9', changefreq: 'monthly', src: 'src/components/tabs/TabAboutDoctor.tsx' },
  { id: 'tahlil-rehberi', priority: '0.95', changefreq: 'weekly', src: 'src/components/tabs/TabTestGuide.tsx' },
  { id: 'hazirlik-rehberi', priority: '0.9', changefreq: 'monthly', src: 'src/components/tabs/TabPreparationGuide.tsx' },
  { id: 'organ-tahlilleri', priority: '0.9', changefreq: 'monthly', src: 'src/components/tabs/TabOrganBasedTests.tsx' },
  { id: 'panel-mantigi', priority: '0.9', changefreq: 'monthly', src: 'src/components/tabs/TabPanelLogic.tsx' },
  { id: 'tumor-belirtecleri', priority: '0.9', changefreq: 'monthly', src: 'src/components/tabs/TabTumorMarkers.tsx' },
  { id: 'neden-degisti', priority: '0.85', changefreq: 'monthly', src: 'src/components/tabs/TabWhyResultsChanged.tsx' },
  { id: 'perde-arkasi', priority: '0.85', changefreq: 'monthly', src: 'src/components/tabs/TabBehindTheScenesLab.tsx' },
  { id: 'ne-yapar', priority: '0.85', changefreq: 'monthly', src: 'src/components/tabs/TabWhatIsClinicalBiochem.tsx' },
  { id: 'interferans-atlasi', priority: '0.9', changefreq: 'monthly', src: 'src/components/tabs/TabInterferenceAtlas.tsx' },
  { id: 'hesaplayicilar', priority: '0.9', changefreq: 'monthly', src: 'src/components/tabs/TabClinicalCalculators.tsx' },
  { id: 'ilac-duzeyi', priority: '0.85', changefreq: 'monthly', src: 'src/components/tabs/TabTherapeuticDrugMonitoring.tsx' },
  { id: 'test-secimi', priority: '0.9', changefreq: 'monthly', src: 'src/components/tabs/TabTestSelectionGuide.tsx' },
  { id: 'referans-lab', priority: '0.85', changefreq: 'monthly', src: 'src/components/tabs/TabReferenceIntervalLab.tsx' },
  { id: 'uzman-hub', priority: '0.95', changefreq: 'weekly', src: 'src/components/tabs/TabSpecialistHub.tsx' },
];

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
  const loc = tab.isHome ? baseUrl : `${baseUrl}bolum/${tab.id}/`;
  const lastmod = resolveGitLastMod(tab.src, '2026-12-16');
  urlEntries.push({ loc, priority: tab.priority, changefreq: tab.changefreq, lastmod });
}

for (const test of testEntries) {
  urlEntries.push({
    loc: `${baseUrl}tahlil/${test.id}/`,
    priority: '0.85',
    changefreq: 'monthly',
    lastmod: test.lastmod,
  });
}

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries
  .map(
    (entry) => `  <url>
    <loc>${escapeXml(entry.loc)}</loc>
    <lastmod>${entry.lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

const robotsTxt = `User-agent: *
Allow: /
Disallow: /*?*q=

Sitemap: ${baseUrl}sitemap.xml
`;

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'sitemap.xml'), sitemapXml, 'utf8');
fs.writeFileSync(path.join(outDir, 'robots.txt'), robotsTxt, 'utf8');

console.log(
  `Generated sitemap.xml (${urlEntries.length} canonical URLs: ${tabs.length} sections + ${testEntries.length} tests) and robots.txt in ${outDirName}/ for ${baseUrl}`
);
