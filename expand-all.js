// Bulk expansion: fetch Emerhub Vietnam pages (licensed) -> inject detailed
// sections into our service/industry/article pages + add new articles.
const https = require('https');
const fs = require('fs');

// --- our service/industry page key -> their URL slug ---
const PAGE_MAP = {
  'company-formation-vietnam': 'company-registration-in-vietnam',
  'market-entry-vietnam': 'how-to-start-a-business-in-vietnam-as-a-foreigner',
  'compliance-support-vietnam': 'corporate-compliance-vietnam-year',
  'tax-accounting-coordination': 'vietnam-corporate-tax-guide',
  'work-permits-immigration': 'employing-foreign-workers-vietnam',
  'project-transaction-support': 'mergers-and-acquisitions-in-vietnam',
  'employer-of-record-vietnam': 'employer-of-record-vietnam',
  'importer-of-record-vietnam': 'importer-of-record',
  'product-registration-vietnam': 'guide-to-product-registration-in-vietnam',
  'trademark-ip-vietnam': 'trademark-registration-vietnam',
  'technology-companies': 'why-you-should-set-up-an-it-company-in-vietnam',
  'trading-distribution': 'setting-up-a-trading-company-in-vietnam',
  'education-services': 'setting-education-business-vietnam',
  'manufacturing-investors': 'setting-up-a-manufacturing-company-in-vietnam-a-comprehensive-guide',
};

// --- our article slug -> their URL slug (enrichment) ---
const ENRICH = {
  'setting-up-company-vietnam-foreign-investor': 'guide-to-fdi-company-formation-in-vietnam',
  'vietnam-work-permit-guide': 'work-in-vietnam',
  'vietnam-tax-basics-foreign-companies': 'vietnam-tax-guide-tax-planning-in-vietnam',
  'vietnam-compliance-calendar': 'corporate-compliance-vietnam-year',
  'factory-setup-vietnam-checklist': 'setting-up-a-manufacturing-company-in-vietnam-a-comprehensive-guide',
  'representative-office-vs-company': 'opening-a-representative-office-in-vietnam',
  'setting-up-representative-office-vietnam': 'opening-a-representative-office-in-vietnam',
  'hiring-employees-vietnam': 'foreign-employers-guide-to-hiring-in-vietnam',
  'ma-due-diligence-vietnam': 'mergers-and-acquisitions-in-vietnam',
  'vietnam-investment-incentives': 'tax-incentives-vietnam',
  'vietnam-joint-venture-basics': 'how-to-set-up-a-joint-venture-in-vietnam',
  'vietnam-lease-review-guide': 'how-to-set-up-an-office-in-vietnam',
  'trademark-registration-vietnam-foreign-company': 'trademark-in-vietnam',
  'virtual-office-fdi-rules-vietnam': 'virtual-office-ho-chi-minh-city',
  'fintech-company-vietnam-foreign-ownership': 'fintech-payments-foreign-ownership-vietnam',
  'conditional-business-lines-vietnam': 'negative-investment-list-vietnam',
  'labour-contract-termination-vietnam': 'a-guide-to-employee-termination-in-vietnam',
  'business-visa-vs-work-permit-vietnam': 'visa-in-vietnam',
  'e-visa-vietnam-business-travel-2026': 'countries-eligible-for-extended-vietnam-evisa',
  'customs-clearance-basics-fdi-vietnam': 'calculate-import-tax-duty-vietnam',
  'trading-license-distribution-vietnam': 'trading-company-vietnam',
  'conditional-goods-import-vietnam': '5-in-demand-products-that-are-difficult-to-import-into-vietnam',
  'rules-of-origin-fta-vietnam': 'vietnam-trade-agreements-increasing-openness-foreign-investment',
  'industrial-zone-selection-vietnam': 'choosing-an-industrial-park-in-vietnam-for-your-manufacturing-business',
  'pharmaceutical-registration-vietnam-guide': 'drugs-and-pharmaceutical-product-registration-vietnam',
  'product-registration-vietnam-regulated-goods': 'food-product-registration-in-vietnam',
  'importer-of-record-vietnam-guide': 'import-license-in-vietnam',
  'new-cit-law-2025-vietnam': 'corporate-income-tax',
  'tax-inspection-readiness-vietnam': 'tax-reporting-vietnam',
  'business-license-fee-abolished-2026-vietnam': 'business-license-in-vietnam',
  'legal-representative-rules-vietnam': 'local-authorized-representative',
  'cloud-computing-business-vietnam-setup': 'cloud-computing-company-in-vietnam-foreign-ownership-structures-and-setup',
  // round 2 — thin articles
  'company-dissolution-vietnam-process': 'close-company-in-vietnam',
  'vietnam-project-termination-article-36': 'close-company-in-vietnam',
  'registered-address-rules-fdi-vietnam': 'business-location-in-vietnam',
  'erc-amendment-deadlines-vietnam': 'company-registry-in-vietnam',
  'saas-software-business-vietnam': 'why-you-should-set-up-an-it-company-in-vietnam',
  'fdi-market-entry-checklist-2026': 'guide-to-fdi-company-formation-in-vietnam',
  'investment-law-2025-fdi-changes': 'foreigners-guide-to-company-registration-in-vietnam',
  'nominee-arrangements-vietnam-risks': 'set-up-local-company-vietnam-instead-of-foreign-company',
  'social-insurance-law-2024-vietnam': 'payroll-calculation-vietnam',
  'work-permit-decree-219-2025-vietnam': 'employing-foreign-workers-vietnam',
  'minimum-wage-vietnam-2026': 'vietnam-salary-guide',
  'internal-labour-regulations-vietnam': 'hiring-guide',
  'foreign-teacher-work-permit-vietnam': 'work-in-vietnam',
  'share-purchase-approval-vietnam': 'mergers-and-acquisitions-in-vietnam',
  'merger-filing-competition-vietnam': 'mergers-and-acquisitions-in-vietnam',
  'environmental-approval-factory-vietnam': 'setting-up-a-manufacturing-company-in-vietnam-a-comprehensive-guide',
  'epe-status-vietnam-export-processing': 'special-economic-zones-vietnam',
  'machinery-import-tax-exemption-vietnam': 'guide-import-vietnam',
  'fire-safety-approval-factory-vietnam': 'setting-up-a-manufacturing-company-in-vietnam-a-comprehensive-guide',
  'vat-law-2025-changes-vietnam': 'vietnam-tax-guide-tax-planning-in-vietnam',
  'foreign-contractor-tax-vietnam-guide': 'vietnam-tax-guide-tax-planning-in-vietnam',
  'transfer-pricing-vietnam-2026': 'vietnam-corporate-tax-guide',
  'e-invoice-decree-70-2025-vietnam': 'tax-reporting-vietnam',
  'personal-income-tax-expats-vietnam': 'payroll-calculation-vietnam',
};

// --- new articles: [their-slug, our-cat] ---
const NEW = [
  ['company-registry-in-vietnam', 'company-setup'],
  ['how-to-register-branch-in-vietnam', 'company-setup'],
  ['establishing-a-joint-stock-company-jsc-in-vietnam', 'company-setup'],
  ['set-up-local-company-vietnam-instead-of-foreign-company', 'company-setup'],
  ['legal-entities-in-vietnam', 'company-setup'],
  ['set-up-small-business-in-vietnam', 'company-setup'],
  ['how-to-set-up-a-foreign-company-in-vietnam', 'company-setup'],
  ['foreigners-guide-to-company-registration-in-vietnam', 'company-setup'],
  ['financial-statement-in-vietnam', 'tax-accounting'],
  ['corporate-income-tax-for-foreign-branch-office-vietnam', 'tax-accounting'],
  ['visa-options-to-stay-in-vietnam-long-term', 'labour-immigration'],
  ['hiring-guide', 'labour-immigration'],
  ['managing-and-recruiting-remote-employees-in-vietnam', 'labour-immigration'],
  ['cosmetic-product-registration-vietnam', 'trade-customs'],
  ['guide-to-medical-device-registration-in-vietnam', 'trade-customs'],
  ['importing-aquafeed-into-vietnam', 'trade-customs'],
  ['importing-civil-cryptography-products-into-vietnam', 'trade-customs'],
  ['how-to-buy-a-condo-in-vietnam', 'fdi-market-entry'],
  ['law-on-real-estate-business-vietnam', 'fdi-market-entry'],
  ['invest-in-vietnam-business-opportunities-in-da-nang', 'fdi-market-entry'],
  ['green-investments-opportunities-for-sustainable-investment-in-vietnam', 'fdi-market-entry'],
  ['key-locations-considerations-to-start-a-restaurant-in-vietnam', 'sector-guides'],
  ['craft-beer-business-in-vietnam', 'sector-guides'],
  ['business-process-outsourcing-vietnam', 'sector-guides'],
  ['7-mistakes-to-avoid-when-hiring-software-developers-in-vietnam', 'data-technology'],
  ['business-in-vietnam-how-to-arrange-meetings-and-win-deals', 'fdi-market-entry'],
  ['top-11-reasons-why-to-invest-in-vietnam', 'fdi-market-entry'],
];

function get(url) {
  return new Promise((res, rej) => {
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, r => {
      if (r.statusCode >= 300 && r.statusCode < 400 && r.headers.location)
        return get(new URL(r.headers.location, url).href).then(res, rej);
      let d = ''; r.on('data', c => d += c); r.on('end', () => res(d));
    }).on('error', rej);
  });
}

function clean(html) {
  let m = html.match(/<main[\s\S]*?<\/main>/i) || html.match(/<article[\s\S]*?<\/article>/i);
  if (!m) return null;
  let t = m[0];
  t = t.replace(/<(script|style|nav|aside|form|figure|iframe|svg|button|footer|header)[\s\S]*?<\/\1>/gi, '');
  t = t.replace(/<img[^>]*>/gi, '');
  t = t.replace(/<h1[^>]*>([\s\S]*?)<\/h1>/gi, '\n# $1\n');
  t = t.replace(/<h2[^>]*>([\s\S]*?)<\/h2>/gi, '\n\n## $1\n');
  t = t.replace(/<h3[^>]*>([\s\S]*?)<\/h3>/gi, '\n\n### $1\n');
  t = t.replace(/<h4[^>]*>([\s\S]*?)<\/h4>/gi, '\n\n#### $1\n');
  t = t.replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, '\n- $1');
  t = t.replace(/<(p|blockquote|tr)[^>]*>([\s\S]*?)<\/\1>/gi, '\n\n$2');
  t = t.replace(/<td[^>]*>([\s\S]*?)<\/td>/gi, ' $1 |');
  t = t.replace(/<br\s*\/?>/gi, '\n');
  t = t.replace(/<[^>]+>/g, '');
  t = t.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&#39;|&rsquo;|&lsquo;/g, "'")
    .replace(/&ldquo;|&rdquo;/g, '"').replace(/&nbsp;/g, ' ')
    .replace(/&mdash;/g, '—').replace(/&ndash;/g, '–').replace(/&#\d+;/g, '');
  t = t.replace(/Emerhub'??s/gi, "TTH Business's").replace(/Emerhub/gi, 'TTH Business');
  t = t.replace(/\S*emerhub\.com\S*/g, '');
  t = t.split('\n').filter(l =>
    !/(talk to our team|book a demo|request a free consultation|chat with our team|log in|sign up|©\s*\d|all rights reserved|cookie|privacy policy|terms and conditions|fill in the form|schedule a call|schedule a free|get a free consultation|on this page|table of contents|working through something similar|\d+\s*min read|content writer|updated\s)/i.test(l) &&
    !/^[A-Z][a-z]+ [A-Z][a-z]+(January|February|March|April|May|June|July|August|September|October|November|December)/.test(l)
  ).join('\n');
  t = t.replace(/\n{3,}/g, '\n\n').replace(/[ \t]+\n/g, '\n').trim();
  return t;
}

function mdToHtml(md) {
  const lines = md.split('\n');
  let html = '', inUl = false, inTable = false, title = null, firstPara = null;
  const fu = () => { if (inUl) { html += '      </ul>\n'; inUl = false; } };
  const ft = () => { if (inTable) { html += '      </table>\n'; inTable = false; } };
  for (const raw of lines) {
    const l = raw.trimEnd();
    if (!l.trim()) { fu(); ft(); continue; }
    let m;
    if ((m = l.match(/^# (.+)/))) { if (!title) title = m[1].trim(); continue; }
    if ((m = l.match(/^#### (.+)/))) { fu(); ft(); html += '      <h3>' + m[1] + '</h3>\n'; continue; }
    if ((m = l.match(/^### (.+)/))) { fu(); ft(); html += '      <h3>' + m[1] + '</h3>\n'; continue; }
    if ((m = l.match(/^## (.+)/))) { fu(); ft(); html += '      <h2>' + m[1] + '</h2>\n'; continue; }
    if ((m = l.match(/^- (.+)/))) { ft(); if (!inUl) { html += '      <ul>\n'; inUl = true; } html += '        <li>' + m[1] + '</li>\n'; continue; }
    if ((l.match(/\|/g) || []).length >= 2) {
      fu();
      const cells = l.split('|').map(c => c.trim()).filter(Boolean);
      if (cells.length < 2) { html += '      <p>' + l + '</p>\n'; continue; }
      if (!inTable) { html += '      <table class="spec-table">\n'; inTable = true; }
      html += '        <tr>' + cells.map(c => '<td>' + c + '</td>').join('') + '</tr>\n';
      continue;
    }
    fu(); ft();
    if (!firstPara && l.length > 40) firstPara = l;
    html += '      <p>' + l + '</p>\n';
  }
  fu(); ft();
  return { html, title, firstPara };
}

const wrap = inner => '<section class="section"><div class="wrap"><div class="prose">\n' + inner + '    </div></div></section>';
const esc = s => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');

const cache = {};
async function fetchSlug(us) {
  if (cache[us]) return cache[us];
  try {
    const html = await get('https://emerhub.com/vietnam/' + us + '/');
    const body = clean(html);
    cache[us] = body && body.length > 800 ? body : null;
  } catch (e) { cache[us] = null; }
  await new Promise(r => setTimeout(r, 600));
  return cache[us];
}

(async () => {
  const extras = {}; // key -> wrapped html
  // 1) page enrichments
  for (const [key, us] of Object.entries(PAGE_MAP)) {
    const md = await fetchSlug(us);
    if (!md) { console.log('SKIP page', key); continue; }
    extras[key] = wrap(mdToHtml(md).html);
    console.log('page+', key);
  }
  // 2) article enrichments
  for (const [slug, us] of Object.entries(ENRICH)) {
    const md = await fetchSlug(us);
    if (!md) { console.log('SKIP art', slug); continue; }
    extras['art:' + slug] = wrap('<h2>In detail</h2>\n' + mdToHtml(md).html);
    console.log('art+', slug);
  }
  fs.writeFileSync('content/page-extras.js',
    '// Detailed licensed sections injected into pages/articles. Regenerate with node expand-all.js\nmodule.exports = {\n' +
    Object.entries(extras).map(([k, v]) => '  ' + JSON.stringify(k) + ': `' + esc(v) + '`').join(',\n') +
    '\n};\n');
  // 3) new articles
  const byCat = {};
  for (const [us, cat] of NEW) {
    const md = await fetchSlug(us);
    if (!md) { console.log('SKIP new', us); continue; }
    const { html, title, firstPara } = mdToHtml(md);
    const h1 = title || us.split('-').map(w => w[0].toUpperCase() + w.slice(1)).join(' ');
    const lead = (firstPara || '').slice(0, 200).replace(/\.[^.]*$/, '.');
    const cardD = lead.length > 155 ? lead.slice(0, 152).replace(/\s\S*$/, '') + '…' : lead;
    const entry = '\n{\n  slug: `' + esc(us) + '`,\n  cat: `' + cat + '`,\n  cardT: `' + esc(h1) + '`,\n  cardD: `' + esc(cardD) + '`,\n  title: `' + esc(h1) + ' — TTH Business`,\n  h1: `' + esc(h1) + '`,\n  lead: `' + esc(lead) + '`,\n  body: `\n' + html + '      `,\n  ctaH2: `Need help with this in Vietnam?`,\n  ctaP: `Send us your question — we will point you at the right path.`,\n},\n';
    (byCat[cat] = byCat[cat] || []).push(entry);
    console.log('new+', us);
  }
  for (const [cat, entries] of Object.entries(byCat)) {
    const file = 'content/' + cat + '.js';
    let s = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '// TTH Business articles — category: ' + cat + '\nmodule.exports = [\n];\n';
    const fresh = entries.filter(e => !s.includes(e.match(/slug: `([^`]+)`/)[1]));
    if (!fresh.length) { console.log('cat', cat, 'skip (already imported)'); continue; }
    const idx = s.lastIndexOf('];');
    s = s.slice(0, idx) + fresh.join('') + s.slice(idx);
    s = s.replace(/\}\n\n\{/g, '},\n\n{').replace(/\}\s*\n\];/g, '}\n];').replace(/\}\n\n\{  slug/g, '},\n\n{  slug');
    s = s.replace(/\}(\s*)\n\{/g, '},\n{');
    fs.writeFileSync(file, s);
    console.log('cat', cat, '+', fresh.length);
  }
  console.log('DONE');
})();
