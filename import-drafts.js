// Convert drafts/*.md into article entries appended to content/<cat>.js
const fs = require('fs');

const MAP = {
  'open-restaurant-vietnam': 'sector-guides',
  'open-hotel-in-vietnam': 'sector-guides',
  'setting-up-a-logistics-company-in-vietnam': 'sector-guides',
  'set-up-vietnam-construction-company': 'sector-guides',
  'setting-education-business-vietnam': 'sector-guides',
  'starting-a-travel-company-in-vietnam-as-a-foreign-investor': 'sector-guides',
  'start-an-advertising-agency-in-vietnam-a-complete-guide': 'sector-guides',
  'franchise-in-vietnam': 'sector-guides',
  'e-commerce-business-vietnam': 'sector-guides',
  'minimum-capital-requirement-in-vietnam': 'company-setup',
  'direct-investment-capital-account': 'company-setup',
  'cost-company-registration-vietnam': 'company-setup',
  'common-mistakes-company-vietnam': 'company-setup',
  'money-out-of-vietnam': 'tax-accounting',
  'payroll-calculation-vietnam': 'tax-accounting',
  'audited-financial-statements-in-vietnam-guide': 'tax-accounting',
  'vietnam-salary-guide': 'labour-immigration',
  'long-term-visa-resident-card-in-vietnam': 'labour-immigration',
  'public-holidays-in-vietnam': 'labour-immigration',
  'move-manufacturing-china-vietnam': 'manufacturing',
  'shipping-to-vietnam': 'trade-customs',
  'guide-import-vietnam': 'trade-customs',
  'special-economic-zones-vietnam': 'fdi-market-entry',
  'renewable-energy-foreign-ownership-vietnam': 'fdi-market-entry',
  'buying-property': 'fdi-market-entry',
  'vietnam-business-culture': 'fdi-market-entry',
  'districts-of-ho-chi-minh-city-explained': 'fdi-market-entry',
  'tips-living-doing-business-vietnam': 'fdi-market-entry',
  'business-location-in-vietnam': 'fdi-market-entry',
  'invest-in-vietnam-the-dos-and-donts-for-foreign-investors': 'fdi-market-entry',
};

const esc = s => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');

function mdToHtml(md) {
  const lines = md.split('\n');
  let html = '', inUl = false, inTable = false, title = null, firstPara = null;
  const flushUl = () => { if (inUl) { html += '      </ul>\n'; inUl = false; } };
  const flushTbl = () => { if (inTable) { html += '      </table>\n'; inTable = false; } };
  for (const raw of lines) {
    const l = raw.trimEnd();
    if (!l.trim()) { flushUl(); flushTbl(); continue; }
    if (l.startsWith('<!--')) continue;
    let m;
    if ((m = l.match(/^# (.+)/))) { if (!title) title = m[1].trim(); continue; }
    if ((m = l.match(/^#### (.+)/))) { flushUl(); flushTbl(); html += '      <h3>' + m[1] + '</h3>\n'; continue; }
    if ((m = l.match(/^### (.+)/))) { flushUl(); flushTbl(); html += '      <h3>' + m[1] + '</h3>\n'; continue; }
    if ((m = l.match(/^## (.+)/))) { flushUl(); flushTbl(); html += '      <h2>' + m[1] + '</h2>\n'; continue; }
    if ((m = l.match(/^- (.+)/))) { flushTbl(); if (!inUl) { html += '      <ul>\n'; inUl = true; } html += '        <li>' + m[1] + '</li>\n'; continue; }
    if ((l.match(/\|/g) || []).length >= 2) {
      flushUl();
      const cells = l.split('|').map(c => c.trim()).filter(c => c !== '');
      if (!inTable) { html += '      <table class="spec-table">\n'; inTable = true; }
      html += '        <tr>' + cells.map(c => '<td>' + c + '</td>').join('') + '</tr>\n';
      continue;
    }
    flushUl(); flushTbl();
    if (!firstPara && l.length > 40) firstPara = l;
    html += '      <p>' + l + '</p>\n';
  }
  flushUl(); flushTbl();
  return { html, title, firstPara };
}

const byCat = {};
for (const f of fs.readdirSync('drafts').filter(x => x.endsWith('.md'))) {
  const slug = f.replace(/\.md$/, '');
  const cat = MAP[slug] || 'fdi-market-entry';
  const md = fs.readFileSync('drafts/' + f, 'utf8');
  const { html, title, firstPara } = mdToHtml(md);
  const h1 = title || slug.split('-').map(w => w[0].toUpperCase() + w.slice(1)).join(' ');
  const lead = (firstPara || '').slice(0, 200).replace(/\.[^.]*$/, '.');
  const cardD = lead.length > 155 ? lead.slice(0, 152).replace(/\s\S*$/, '') + '…' : lead;
  const entry = '\n{\n  slug: `' + esc(slug) + '`,\n  cat: `' + cat + '`,\n  cardT: `' + esc(h1) + '`,\n  cardD: `' + esc(cardD) + '`,\n  title: `' + esc(h1) + ' — TTH Business`,\n  h1: `' + esc(h1) + '`,\n  lead: `' + esc(lead) + '`,\n  body: `\n' + html + '      `,\n  ctaH2: `Need help with this in Vietnam?`,\n  ctaP: `Send us your question — we will point you at the right path.`,\n},\n';
  (byCat[cat] = byCat[cat] || []).push(entry);
}

for (const [cat, entries] of Object.entries(byCat)) {
  const file = 'content/' + cat + '.js';
  let s = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '// TTH Business articles — category: ' + cat + '\nmodule.exports = [\n];\n';
  const idx = s.lastIndexOf('];');
  s = s.slice(0, idx) + entries.join('') + s.slice(idx);
  fs.writeFileSync(file, s);
  console.log(cat, '+', entries.length);
}
