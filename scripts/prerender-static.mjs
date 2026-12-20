import fs from 'node:fs';
import path from 'node:path';
import { LAB_REFERENCE_CATALOG } from '../src/data/labReferenceData';
import { INTERFERENCE_RECORDS } from '../src/data/interferenceData';
import { CLINICAL_PATHWAYS } from '../src/data/testSelectionData';
import { buildTabUrl, getTestSeoData, TAB_SEO_MAP } from '../src/utils/seo';

const rootDir = path.resolve(import.meta.dirname, '..');
const distDir = path.join(rootDir, 'dist');
const templatePath = path.join(distDir, 'index.html');

if (!fs.existsSync(templatePath)) {
  console.error('dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(templatePath, 'utf8');
const rawSiteUrl = process.env.SITE_URL || 'https://drkemalsonmez.com/';
const siteOrigin = rawSiteUrl.replace(/\/+$/, '');

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function escapeJsonLd(obj) {
  return JSON.stringify(obj).replace(/</g, '\\u003c');
}

function buildHeadAndBody(params) {
  let html = baseHtml;

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(params.title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${escapeHtml(params.description)}" />`
  );
  html = html.replace(
    /<meta\s+name="keywords"\s+content="[^"]*"\s*\/?>/,
    `<meta name="keywords" content="${escapeHtml(params.keywords)}" />`
  );
  html = html.replace(
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/,
    `<meta name="robots" content="${escapeHtml(params.robots)}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${escapeHtml(params.canonical)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${escapeHtml(params.title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${escapeHtml(params.description)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${escapeHtml(params.canonical)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${escapeHtml(params.title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${escapeHtml(params.description)}" />`
  );
  html = html.replace(
    /<script\s+type="application\/ld\+json"\s+id="dynamic-seo-jsonld">[\s\S]*?<\/script>/,
    `<script type="application/ld+json" id="dynamic-seo-jsonld">${escapeJsonLd(params.jsonLd)}</script>`
  );

  html = html.replace(
    '<div id="root"></div>',
    `<div id="root"></div>\n    <div id="seo-static-content" aria-label="Sayfa İçeriği">${params.bodyHtml}</div>`
  );
  return html;
}

const navLinksHtml = Object.values(TAB_SEO_MAP)
  .map((t) => `<li><a href="${buildTabUrl(t.id)}">${escapeHtml(t.label)}</a></li>`)
  .join('');

let generatedCount = 0;

// 1. Prerender all section pages at dist/bolum/<tab>/index.html
for (const tabSeo of Object.values(TAB_SEO_MAP)) {
  if (tabSeo.id === 'ana-sayfa') continue;

  const relUrl = buildTabUrl(tabSeo.id);
  const canonical = `${siteOrigin}${relUrl}`;

  let extraSectionHtml = '';
  if (tabSeo.id === 'tahlil-rehberi') {
    extraSectionHtml = `<ul>${LAB_REFERENCE_CATALOG.map(
      (t) =>
        `<li><a href="${buildTabUrl('tahlil-rehberi', t.id)}">${escapeHtml(t.name)} (${escapeHtml(t.shortName)})</a> — ${escapeHtml(t.description)}</li>`
    ).join('')}</ul>`;
  } else if (tabSeo.id === 'interferans-atlasi') {
    extraSectionHtml = `<ul>${INTERFERENCE_RECORDS.map(
      (i) => `<li><strong>${escapeHtml(i.name)}</strong>: ${escapeHtml(i.mechanism)}</li>`
    ).join('')}</ul>`;
  } else if (tabSeo.id === 'test-secimi') {
    extraSectionHtml = `<ul>${CLINICAL_PATHWAYS.map(
      (p) => `<li><strong>${escapeHtml(p.title)}</strong>: ${escapeHtml(p.purpose)}</li>`
    ).join('')}</ul>`;
  } else if (tabSeo.id === 'uzman-hub') {
    extraSectionHtml = `<section>
      <h2>01. Analitik Kalite Güvencesi ve Numune Bütünlüğü</h2>
      <p>Westgard çoklu kuralları, Six Sigma analitik performans sınıflaması, ölçüm belirsizliği (MU) ve hemoliz/ikter/lipemi (HIL) indeks yönetimi.</p>
      <h2>02. Biyolojik Varyasyon (RCV), Yöntem Farkları ve Referans Limitleri</h2>
      <p>Simetrik ve log-normal Referans Değişim Değeri (RCV), metodoloji kaynaklı referans aralığı kaymaları ve karar limitleri.</p>
      <h2>03. Uzman Araç Seti ve Onay Protokolleri</h2>
      <ul>
        <li><a href="/bolum/perde-arkasi/">Kalite Kontrol (QC) Stüdyosu — Levey-Jennings, Westgard &amp; Sigma</a></li>
        <li><a href="/bolum/interferans-atlasi/">İnterferans &amp; Numune Kalitesi Atlası — HIL, Biyotin &amp; EDTA</a></li>
        <li><a href="/bolum/neden-degisti/">Sonuç Değişim &amp; RCV Gezgini — EFLM Biyolojik Varyasyon</a></li>
        <li><a href="/bolum/hesaplayicilar/">Klinik Biyokimya Hesaplayıcıları (2021 CKD-EPI eGFR, Figge Anyon Açığı, Payne Ca)</a></li>
        <li><a href="/bolum/ilac-duzeyi/">Terapötik İlaç Düzeyi (TDM)</a></li>
        <li><a href="/bolum/test-secimi/">Klinik Test Seçim Rehberi</a></li>
        <li><a href="/bolum/referans-lab/">Referans Aralığı Labı &amp; SI Çevirici</a></li>
      </ul>
    </section>`;
  }

  const faqHtml =
    tabSeo.faqs.length > 0
      ? `<section><h2>Sık Sorulan Sorular</h2>${tabSeo.faqs
          .map(
            (f) => `<article><h3>${escapeHtml(f.q)}</h3><p>${escapeHtml(f.a)}</p></article>`
          )
          .join('')}</section>`
      : '';

  const bodyHtml = `<main class="max-w-4xl mx-auto p-6 text-slate-800">
    <nav aria-label="Bölümler"><ul>${navLinksHtml}</ul></nav>
    <article>
      <h1>${escapeHtml(tabSeo.label)}</h1>
      <p>${escapeHtml(tabSeo.description)}</p>
      ${extraSectionHtml}
      ${faqHtml}
    </article>
  </main>`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'MedicalWebPage',
        url: canonical,
        name: tabSeo.title,
        description: tabSeo.description,
        inLanguage: 'tr',
        author: {
          '@type': 'Person',
          name: 'Uzm. Dr. Behçet Kemal Sönmez',
          jobTitle: 'Klinik Biyokimya Uzmanı',
        },
      },
      ...(tabSeo.faqs.length > 0
        ? [
            {
              '@type': 'FAQPage',
              mainEntity: tabSeo.faqs.map((f) => ({
                '@type': 'Question',
                name: f.q,
                acceptedAnswer: { '@type': 'Answer', text: f.a },
              })),
            },
          ]
        : []),
    ],
  };

  const pageHtml = buildHeadAndBody({
    title: tabSeo.title,
    description: tabSeo.description,
    keywords: tabSeo.keywords.join(', '),
    canonical,
    robots: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1',
    jsonLd,
    bodyHtml,
  });

  const outDir = path.join(distDir, 'bolum', tabSeo.id);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), pageHtml, 'utf8');
  generatedCount++;
}

// 2. Prerender all 86 test detail pages at dist/tahlil/<id>/index.html
for (const test of LAB_REFERENCE_CATALOG) {
  const testSeo = getTestSeoData(test);
  const relUrl = buildTabUrl('tahlil-rehberi', test.id);
  const canonical = `${siteOrigin}${relUrl}`;

  const relatedLinksHtml = (test.relatedTests || [])
    .map((relId) => {
      const target = LAB_REFERENCE_CATALOG.find((x) => x.id === relId);
      if (!target) return '';
      return `<li><a href="${buildTabUrl('tahlil-rehberi', target.id)}">${escapeHtml(target.name)} (${escapeHtml(target.shortName)})</a></li>`;
    })
    .filter(Boolean)
    .join('');

  const bodyHtml = `<main class="max-w-4xl mx-auto p-6 text-slate-800">
    <nav aria-label="Bölüm Bağlantıları"><a href="/">Ana Sayfa</a> · <a href="/bolum/tahlil-rehberi/">Tahlil Rehberi (${LAB_REFERENCE_CATALOG.length} Test)</a> · <a href="/bolum/hazirlik-rehberi/">Tahlile Hazırlık</a> · <a href="/bolum/organ-tahlilleri/">Organ Haritası</a> · <a href="/bolum/uzman-hub/">Uzman Hub</a></nav>
    <article>
      <h1>${escapeHtml(test.name)} (${escapeHtml(test.shortName)}) Nedir, Ne İşe Yarar?</h1>
      <p>${escapeHtml(test.description)}</p>
      <h2>Klinik Önemi ve Neden İstenir?</h2>
      <p>${escapeHtml(test.clinicalSignificance)} ${escapeHtml(test.whyRequested || '')}</p>
      <h2>Numune Türü, Tüp ve Hazırlık</h2>
      <p>Örnek: ${escapeHtml(test.sampleType)} · Tüp: ${escapeHtml(test.tubeType)} · ${escapeHtml(test.preparation)}</p>
      <h2>Referans Değer ve Yüksekliği / Düşüklüğü</h2>
      <p>Örnek referans: ${escapeHtml(test.normalRange)} (${escapeHtml(test.unit)})</p>
      <p>Yüksekliği: ${escapeHtml(test.highMeaning)}</p>
      <p>Düşüklüğü: ${escapeHtml(test.lowMeaning)}</p>
      <p><strong>İlgili Aramalar:</strong> ${escapeHtml(testSeo.keywords.slice(0, 14).join(' · '))}</p>
      ${relatedLinksHtml ? `<h3>İlişkili Testler</h3><ul>${relatedLinksHtml}</ul>` : ''}
    </article>
  </main>`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'MedicalWebPage',
        url: canonical,
        name: testSeo.title,
        description: testSeo.description,
        inLanguage: 'tr',
        about: {
          '@type': 'MedicalTest',
          name: test.name,
          alternateName: test.shortName,
          description: `${test.description} ${test.clinicalSignificance}`,
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: testSeo.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };

  const pageHtml = buildHeadAndBody({
    title: testSeo.title,
    description: testSeo.description,
    keywords: testSeo.keywords.join(', '),
    canonical,
    robots: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1',
    jsonLd,
    bodyHtml,
  });

  const outDir = path.join(distDir, 'tahlil', test.id);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), pageHtml, 'utf8');
  generatedCount++;
}

// 3. Generate noindex 404.html for unknown routes (prevents soft-404 indexing)
const notFoundHtml = buildHeadAndBody({
  title: 'Sayfa Bulunamadı (404) | SonmezBiyokimya',
  description: 'Aradığınız sayfa bulunamadı. SonmezBiyokimya ana sayfasına veya tahlil rehberine dönebilirsiniz.',
  keywords: 'sonmezbiyokimya, tahlil rehberi',
  canonical: `${siteOrigin}/`,
  robots: 'noindex, follow',
  jsonLd: {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Sayfa Bulunamadı',
  },
  bodyHtml: `<main class="max-w-3xl mx-auto p-8 text-slate-800">
    <h1>Sayfa Bulunamadı (404)</h1>
    <p>Aradığınız sayfa veya test adresi taşınmış ya da hatalı yazılmış olabilir.</p>
    <p><a href="/">Ana Sayfaya Dön</a> · <a href="/bolum/tahlil-rehberi/">Tahlil Rehberini Aç (${LAB_REFERENCE_CATALOG.length} Test)</a></p>
  </main>`,
});

fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf8');

console.log(
  `Prerendered ${generatedCount} static HTML pages (${Object.keys(TAB_SEO_MAP).length - 1} sections + ${LAB_REFERENCE_CATALOG.length} tests) + dist/404.html (noindex).`
);
