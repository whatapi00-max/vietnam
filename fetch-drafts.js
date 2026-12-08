// Fetch Emerhub articles -> cleaned markdown drafts in drafts/ (licensed per owner agreement)
const https = require('https');
const fs = require('fs');
const path = require('path');

const SLUGS = [
  'open-restaurant-vietnam',
  'open-hotel-in-vietnam',
  'setting-up-a-logistics-company-in-vietnam',
  'set-up-vietnam-construction-company',
  'setting-education-business-vietnam',
  'starting-a-travel-company-in-vietnam-as-a-foreign-investor',
  'start-an-advertising-agency-in-vietnam-a-complete-guide',
  'franchise-in-vietnam',
  'e-commerce-business-vietnam',
  'minimum-capital-requirement-in-vietnam',
  'direct-investment-capital-account',
  'money-out-of-vietnam',
  'move-manufacturing-china-vietnam',
  'special-economic-zones-vietnam',
  'shipping-to-vietnam',
  'guide-import-vietnam',
  'payroll-calculation-vietnam',
  'vietnam-salary-guide',
  'long-term-visa-resident-card-in-vietnam',
  'public-holidays-in-vietnam',
  'vietnam-business-culture',
  'districts-of-ho-chi-minh-city-explained',
  'cost-company-registration-vietnam',
  'common-mistakes-company-vietnam',
  'audited-financial-statements-in-vietnam-guide',
  'renewable-energy-foreign-ownership-vietnam',
  'buying-property',
  'tips-living-doing-business-vietnam',
  'business-location-in-vietnam',
  'invest-in-vietnam-the-dos-and-donts-for-foreign-investors',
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
  t = t.replace(/<(script|style|nav|aside|form|figure|iframe|svg|button)[\s\S]*?<\/\1>/gi, '');
  t = t.replace(/<img[^>]*>/gi, '');
  // headings
  t = t.replace(/<h1[^>]*>([\s\S]*?)<\/h1>/gi, '\n# $1\n');
  t = t.replace(/<h2[^>]*>([\s\S]*?)<\/h2>/gi, '\n\n## $1\n');
  t = t.replace(/<h3[^>]*>([\s\S]*?)<\/h3>/gi, '\n\n### $1\n');
  t = t.replace(/<h4[^>]*>([\s\S]*?)<\/h4>/gi, '\n\n#### $1\n');
  t = t.replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, '\n- $1');
  t = t.replace(/<(p|blockquote|tr)[^>]*>([\s\S]*?)<\/\1>/gi, '\n\n$2');
  t = t.replace(/<td[^>]*>([\s\S]*?)<\/td>/gi, ' $1 |');
  t = t.replace(/<br\s*\/?>/gi, '\n');
  // strip all remaining tags incl links (keep text)
  t = t.replace(/<[^>]+>/g, '');
  // entities
  t = t.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
       .replace(/&quot;/g, '"').replace(/&#39;|&rsquo;|&lsquo;/g, "'")
       .replace(/&ldquo;|&rdquo;/g, '"').replace(/&nbsp;/g, ' ').replace(/&mdash;/g, '—').replace(/&ndash;/g, '–');
  // rebrand: Emerhub -> TTH Business (licensed reuse)
  t = t.replace(/Emerhub'??s/gi, "TTH Business's").replace(/Emerhub/gi, 'TTH Business');
  t = t.replace(/app\.emerhub\.com[^\s)]*/g, '').replace(/emerhub\.com[^\s)]*/g, '');
  // drop boilerplate lines
  t = t.split('\n').filter(l =>
    !/(talk to our team|book a demo|request a free consultation|chat with our team|log in|sign up|whatsapp\s*\+|©|all rights reserved|cookie|privacy policy|terms and conditions|learn more\s*→?|read more|fill in the form|schedule a call|contact us today|get in touch with)/i.test(l)
  ).join('\n');
  t = t.replace(/\n{3,}/g, '\n\n').replace(/[ \t]+\n/g, '\n').trim();
  return t;
}

(async () => {
  for (const slug of SLUGS) {
    const url = `https://emerhub.com/vietnam/${slug}/`;
    try {
      const html = await get(url);
      const body = clean(html);
      if (!body || body.length < 800) { console.log('SKIP(too small)', slug, body ? body.length : 0); continue; }
      fs.writeFileSync(path.join('drafts', slug + '.md'), `<!-- source: ${url} — licensed from Emerhub, rebrand/edit before publishing -->\n\n` + body);
      console.log('OK', slug, body.length);
    } catch (e) { console.log('ERR', slug, e.message); }
    await new Promise(r => setTimeout(r, 700)); // be polite
  }
  console.log('DONE');
})();
