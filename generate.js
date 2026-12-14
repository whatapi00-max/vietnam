#!/usr/bin/env node
/* TTH Business — static page generator.
 * Renders every page with the shared navy/gold layout into site/.
 * All page copy is original content written for TTH Business.
 * Run: node generate.js
 */
const fs = require('fs');
const path = require('path');

const OUT = path.join(__dirname, 'site');

const NAV = [
  ['Home', 'index.html', 'home'],
  ['Services', 'services/', 'services', [
    ['Company Formation & Licensing', 'services/company-formation-vietnam/'],
    ['Market Entry Advisory', 'services/market-entry-vietnam/'],
    ['Compliance Support', 'services/compliance-support-vietnam/'],
    ['Tax & Accounting Coordination', 'services/tax-accounting-coordination/'],
    ['HR & Immigration Support', 'services/work-permits-immigration/'],
    ['Employer of Record & HR', 'services/employer-of-record-vietnam/'],
    ['Importer of Record', 'services/importer-of-record-vietnam/'],
    ['Product Registration', 'services/product-registration-vietnam/'],
    ['Trademark & IP Protection', 'services/trademark-ip-vietnam/'],
    ['Project & Transaction Support', 'services/project-transaction-support/'],
  ]],
  ['Industries', 'industries/', 'industries', [
    ['Manufacturing Investors', 'industries/manufacturing-investors/'],
    ['Technology Companies', 'industries/technology-companies/'],
    ['Trading & Distribution', 'industries/trading-distribution/'],
    ['Education & Training Providers', 'industries/education-services/'],
  ]],
  ['Insights', 'insights/', 'insights'],
  ['About', 'about/', 'about'],
  ['FAQ', 'faq/', 'faq'],
  ['Contact', 'contact/', 'contact'],
];

function rel(root, target) {
  // root = depth prefix like '' or '../' or '../../'
  if (target === 'index.html') return root + 'index.html';
  return root + target;
}

function layout({ active, root, title, desc, eyebrow, h1, lead, body, heroBg }) {
  const nav = NAV.map(([label, href, key, drop]) => {
    const inner = `<a href="${rel(root, href)}"${key === active ? ' class="active"' : ''}>${label}</a>`;
    if (!drop) return `      ${inner}`;
    const items = drop.map(([l, h]) => `          <a href="${rel(root, h)}">${l}</a>`).join('\n');
    return `      <div class="nav-item">\n        ${inner}\n        <div class="nav-drop">\n${items}\n        </div>\n      </div>`;
  }).join('\n');
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${title}</title>
<meta name="description" content="${desc}">
<link rel="stylesheet" href="${root}assets/theme.css">
</head>
<body>

<div class="topbar">
  <div class="wrap topbar-inner">
    <a href="mailto:tthservices.info@gmail.com"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5zm2 .4v.6l8 5.3 8-5.3V5.4L12 10.5 4 5.4zM4 8.1V19h16V8.1l-8 5.3-8-5.3z"/></svg>tthservices.info@gmail.com</a>
    <a href="https://wa.me/447846569397" target="_blank" rel="noopener"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 .8C7.6.8.8 7.6.8 16c0 2.7.7 5.3 2 7.6L.8 32l8.6-2c2.2 1.2 4.6 1.8 6.6 1.8 8.4 0 15.2-6.8 15.2-15.2S24.4.8 16 .8zm0 27.7c-2.1 0-4.1-.6-5.9-1.6l-.4-.2-5.1 1.2 1.2-4.9-.3-.4c-1.1-1.9-1.7-4-1.7-6.3C3.8 9.3 9.3 3.8 16 3.8S28.2 9.3 28.2 16 22.7 28.5 16 28.5zm6.8-9.1c-.4-.2-2.2-1.1-2.6-1.2-.3-.1-.6-.2-.8.2-.2.4-.9 1.2-1.1 1.4-.2.2-.4.3-.8.1-.4-.2-1.6-.6-3-1.9-1.1-1-1.9-2.2-2.1-2.6-.2-.4 0-.6.2-.8.2-.2.4-.4.5-.7.2-.2.2-.4.4-.7.1-.3 0-.5 0-.7-.1-.2-.8-2-1.1-2.8-.3-.7-.6-.6-.8-.6h-.7c-.2 0-.6.1-.9.4-.3.4-1.2 1.2-1.2 2.9s1.2 3.4 1.4 3.6c.2.2 2.4 3.7 5.9 5.2.8.4 1.5.6 2 .8.8.3 1.6.2 2.2.1.7-.1 2.2-.9 2.5-1.8.3-.9.3-1.6.2-1.8-.1-.2-.4-.3-.8-.4z"/></svg>WhatsApp&nbsp;+44 7846 569397</a>
    <a class="tb-phone" href="tel:+84941573909"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z"/></svg>+84 941 573 909</a>
  </div>
</div>

<header class="site-header">
  <div class="wrap">
    <a class="brand" href="${root}index.html"><img src="${root}assets/img/tth-logo.png" alt="TTH Business"></a>
    <input type="checkbox" id="nav-toggle" class="nav-toggle">
    <label for="nav-toggle" class="nav-burger" aria-label="Toggle navigation">
      <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>
    </label>
    <nav class="main-nav">
${nav}
    </nav>
    <a class="header-cta" href="${root}contact/">Get in touch</a>
  </div>
</header>

<section class="hero${heroBg ? ' ' + (heroBg === true ? 'has-bg' : heroBg) : ''}">
  <div class="wrap">
    <div class="eyebrow">${eyebrow}</div>
    <h1>${h1}</h1>
    <p class="lead">${lead}</p>
  </div>
</section>

${body}

<footer class="site-footer">
  <div class="wrap">
    <div class="foot-cols">
      <div class="foot-brand">
        <img class="foot-logo" src="${root}assets/img/tth-logo.png" alt="TTH Business">
        <p>Independent advisory firm in Ho Chi Minh City, supporting foreign investors and local businesses in Vietnam.</p>
        <p style="margin-top:12px">
          <a href="mailto:tthservices.info@gmail.com">tthservices.info@gmail.com</a><br>
          <a href="https://wa.me/447846569397" target="_blank" rel="noopener">WhatsApp +44 7846 569397</a><br>
          <a href="tel:+84394430730">+84 394 430 730</a><br>
          <a href="tel:+84941573909">+84 941 573 909</a>
        </p>
      </div>
      <div>
        <h4>Services</h4>
        <ul>
          <li><a href="${root}services/company-formation-vietnam/">Company Formation</a></li>
          <li><a href="${root}services/market-entry-vietnam/">Market Entry</a></li>
          <li><a href="${root}services/compliance-support-vietnam/">Compliance Support</a></li>
          <li><a href="${root}services/tax-accounting-coordination/">Tax &amp; Accounting</a></li>
          <li><a href="${root}services/work-permits-immigration/">HR &amp; Immigration</a></li>
          <li><a href="${root}services/project-transaction-support/">Transactions</a></li>
          <li><a href="${root}services/employer-of-record-vietnam/">Employer of Record</a></li>
          <li><a href="${root}services/importer-of-record-vietnam/">Importer of Record</a></li>
          <li><a href="${root}services/product-registration-vietnam/">Product Registration</a></li>
          <li><a href="${root}services/trademark-ip-vietnam/">Trademark &amp; IP</a></li>
        </ul>
      </div>
      <div>
        <h4>Industries</h4>
        <ul>
          <li><a href="${root}industries/manufacturing-investors/">Manufacturing</a></li>
          <li><a href="${root}industries/technology-companies/">Technology</a></li>
          <li><a href="${root}industries/trading-distribution/">Trading &amp; Distribution</a></li>
          <li><a href="${root}industries/education-services/">Education &amp; Training</a></li>
        </ul>
      </div>
      <div>
        <h4>Company</h4>
        <ul>
          <li><a href="${root}about/">About us</a></li>
          <li><a href="${root}insights/">Insights</a></li>
          <li><a href="${root}faq/">FAQ</a></li>
          <li><a href="${root}contact/">Contact</a></li>
          <li><a href="${root}privacy/">Privacy</a></li>
        </ul>
      </div>
    </div>
    <div class="foot-bottom">
      <p>Ho Chi Minh City, Vietnam · TTH Business is an advisory firm, not a law firm · © 2026 TTH Business</p>
    </div>
  </div>
</footer>

<a class="wa-float" href="https://wa.me/447846569397" target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp">
  <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 .8C7.6.8.8 7.6.8 16c0 2.7.7 5.3 2 7.6L.8 32l8.6-2c2.2 1.2 4.6 1.8 6.6 1.8 8.4 0 15.2-6.8 15.2-15.2S24.4.8 16 .8zm0 27.7c-2.1 0-4.1-.6-5.9-1.6l-.4-.2-5.1 1.2 1.2-4.9-.3-.4c-1.1-1.9-1.7-4-1.7-6.3C3.8 9.3 9.3 3.8 16 3.8S28.2 9.3 28.2 16 22.7 28.5 16 28.5zm6.8-9.1c-.4-.2-2.2-1.1-2.6-1.2-.3-.1-.6-.2-.8.2-.2.4-.9 1.2-1.1 1.4-.2.2-.4.3-.8.1-.4-.2-1.6-.6-3-1.9-1.1-1-1.9-2.2-2.1-2.6-.2-.4 0-.6.2-.8.2-.2.4-.4.5-.7.2-.2.2-.4.4-.7.1-.3 0-.5 0-.7-.1-.2-.8-2-1.1-2.8-.3-.7-.6-.6-.8-.6h-.7c-.2 0-.6.1-.9.4-.3.4-1.2 1.2-1.2 2.9s1.2 3.4 1.4 3.6c.2.2 2.4 3.7 5.9 5.2.8.4 1.5.6 2 .8.8.3 1.6.2 2.2.1.7-.1 2.2-.9 2.5-1.8.3-.9.3-1.6.2-1.8-.1-.2-.4-.3-.8-.4z"/></svg>
</a>

</body>
</html>
`;
}

const ctaBand = (root, h2, p) => `
<section class="cta-band">
  <div class="wrap">
    <h2>${h2}</h2>
    <p>${p}</p>
    <div class="btn-row">
      <a class="btn btn-gold" href="${root}contact/">Get in Touch</a>
    </div>
  </div>
</section>`;

const imgBlock = (root, img, alt) => `
<section class="section" style="padding-top:48px;padding-bottom:8px">
  <div class="wrap"><div class="img-frame" style="max-width:980px;margin:0 auto"><img src="${root}assets/img/${img}" alt="${alt}"></div></div>
</section>`;

const PHOTO_POOL = [
  'office-01.jpeg','office-02.jpeg','office-03.jpeg','office-04.jpeg','office-05.jpeg',
  'office-06.jpeg','office-07.jpeg','office-08.jpeg','office-09.jpeg','office-10.jpeg',
  'office-11.jpeg','office-12.jpeg','office-13.jpeg','office-14.jpeg','office-15.jpeg',
  'office-16.jpeg','office-17.jpeg','office-18.jpeg','office-19.jpeg',
  'bg1.jpeg','bg2.jpeg','bg3.jpeg','bg4.jpeg','bg6.jpeg',
  'tth-consultation.jpeg','tth-tax-desk.jpeg','em-consult.jpeg','em-office.jpeg','em-hallway.jpeg',
];
const pickImage = (slug) => PHOTO_POOL[Math.abs([...slug].reduce((h, c) => (h * 31 + c.charCodeAt(0)) | 0, 7)) % PHOTO_POOL.length];

const proseSection = (inner) => `
<section class="section alt">
  <div class="wrap">
    <div class="prose">
${inner}
    </div>
  </div>
</section>`;

/* ---------------- existing core pages ---------------- */

const homeBody = `
<div class="stat-strip">
  <div class="stat"><b>2020</b><span>Advising in Vietnam</span></div>
  <div class="stat"><b>6</b><span>Service lines</span></div>
  <div class="stat"><b>4</b><span>Sector practices</span></div>
  <div class="stat"><b>2</b><span>Languages</span></div>
</div>

<section class="section light">
  <div class="wrap">
    <div class="section-head">
      <h2>What we do</h2>
      <p>Focused advisory and coordination services for companies entering or already operating in the Vietnamese market.</p>
    </div>
    <div class="grid">
      <div class="card-light">
        <div class="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="12" height="18" rx="1"/><path d="M16 9h4v12"/><path d="M4 21h20"/><path d="M8 7h4M8 10h4M8 13h4M8 16h4"/></svg></div>
        <h3><a href="services/company-formation-vietnam/">Company Formation &amp; Licensing</a></h3>
        <p>Choosing the right entity, preparing applications, and managing the sequence from investment certificate to operating licences.</p>
        <a class="more" href="services/company-formation-vietnam/">Learn more →</a>
      </div>
      <div class="card-light">
        <div class="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/></svg></div>
        <h3><a href="services/market-entry-vietnam/">Market Entry Advisory</a></h3>
        <p>Clear, practical answers on how to enter Vietnam: structure options, timelines, costs and the regulatory points that matter.</p>
        <a class="more" href="services/market-entry-vietnam/">Learn more →</a>
      </div>
      <div class="card-light">
        <div class="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6l8-3z"/><path d="M9 12l2 2 4-4"/></svg></div>
        <h3><a href="services/compliance-support-vietnam/">Compliance Support</a></h3>
        <p>Ongoing support with the filings, reports and renewals a foreign-invested company faces — so deadlines are met.</p>
        <a class="more" href="services/compliance-support-vietnam/">Learn more →</a>
      </div>
      <div class="card-light">
        <div class="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2"/><path d="M8 6h8"/><path d="M8 10h2M11 10h2M14 10h2M8 14h2M11 14h2M14 14h2M8 18h2M11 18h2M14 18h2"/></svg></div>
        <h3><a href="services/tax-accounting-coordination/">Tax &amp; Accounting Coordination</a></h3>
        <p>Coordination with local accountants and tax agents, plus plain-language explanations of what your obligations actually are.</p>
        <a class="more" href="services/tax-accounting-coordination/">Learn more →</a>
      </div>
      <div class="card-light">
        <div class="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="7" r="4"/><path d="M4 21v-1a8 8 0 0 1 16 0v1"/><path d="M17 8h4M17 12h4"/></svg></div>
        <h3><a href="services/work-permits-immigration/">HR &amp; Immigration Support</a></h3>
        <p>Work permits, temporary residence cards and employment paperwork for foreign directors and staff.</p>
        <a class="more" href="services/work-permits-immigration/">Learn more →</a>
      </div>
      <div class="card-light">
        <div class="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M7 11l-4 4 4 4"/><path d="M3 15h11a4 4 0 0 0 4-4V8"/><path d="M17 13l4-4-4-4"/><path d="M21 9H10a4 4 0 0 0-4 4"/></svg></div>
        <h3><a href="services/project-transaction-support/">Project &amp; Transaction Support</a></h3>
        <p>Local coordination for investments, acquisitions and expansions — from document gathering through to completion.</p>
        <a class="more" href="services/project-transaction-support/">Learn more →</a>
      </div>
      <div class="card-light">
        <div class="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.5"/><path d="M3 20v-1a6 6 0 0 1 12 0v1"/><circle cx="17" cy="9" r="2.5"/><path d="M15.5 14.5a6 6 0 0 1 5.5 4.5v1"/></svg></div>
        <h3><a href="services/employer-of-record-vietnam/">Employer of Record &amp; HR</a></h3>
        <p>Put staff on the ground in Vietnam without your own entity — contracts, payroll, tax and insurance carried for you.</p>
        <a class="more" href="services/employer-of-record-vietnam/">Learn more →</a>
      </div>
      <div class="card-light">
        <div class="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="12" rx="1"/><path d="M2 11h20M2 15h20M7 7v12"/><circle cx="17" cy="4" r="2"/></svg></div>
        <h3><a href="services/importer-of-record-vietnam/">Importer of Record</a></h3>
        <p>Import goods into Vietnam under a licensed local importer — customs, duties and VAT handled while you keep commercial control.</p>
        <a class="more" href="services/importer-of-record-vietnam/">Learn more →</a>
      </div>
      <div class="card-light">
        <div class="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8l-9-5-9 5v8l9 5 9-5V8z"/><path d="M3 8l9 5 9-5M12 13v8"/><path d="M9 10.5l2 2 4-4" transform="translate(0 1)"/></svg></div>
        <h3><a href="services/product-registration-vietnam/">Product Registration</a></h3>
        <p>Registration and notification for cosmetics, food, medical devices and other regulated goods before they reach the market.</p>
        <a class="more" href="services/product-registration-vietnam/">Learn more →</a>
      </div>
      <div class="card-light">
        <div class="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 15.5v-7h3a2 2 0 0 1 0 4h-3l4.5 3"/></svg></div>
        <h3><a href="services/trademark-ip-vietnam/">Trademark &amp; IP Protection</a></h3>
        <p>Vietnam is first-to-file — we run the search, file your mark and keep it protected as you grow.</p>
        <a class="more" href="services/trademark-ip-vietnam/">Learn more →</a>
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="split">
      <div class="img-frame"><img src="assets/img/tth-consultation.jpeg" alt="TTH Business consultation in Ho Chi Minh City"></div>
      <div class="prose">
        <h2>Your local desk in Vietnam</h2>
        <p>TTH Business is an independent advisory firm based in Ho Chi Minh City. We work with foreign investors who need a straightforward, English-language path through Vietnamese procedures — and a local team that gets things done.</p>
        <p>From your first question about market entry to the everyday compliance of a running company, we are your single point of contact on the ground.</p>
        <p><a href="about/">More about us →</a></p>
      </div>
    </div>
  </div>
</section>

<section class="section light">
  <div class="wrap">
    <div class="quote-split">
      <div class="img-frame"><img src="assets/img/bg3.jpeg" alt="TTH Business meeting room"></div>
      <div>
        <blockquote>"Good advice in Vietnam is not about knowing the law — it is about knowing which steps actually matter, in which order, for your project."</blockquote>
        <div class="attr">How we approach every engagement</div>
        <p style="margin-top:20px"><a href="about/" class="btn btn-outline" style="border-color:rgba(16,38,74,.35);color:var(--navy)">Our approach</a></p>
      </div>
    </div>
  </div>
</section>

<section class="section light" style="padding-top:0">
  <div class="wrap">
    <div class="section-head">
      <h2>How we work</h2>
      <p>A straightforward process, with one point of contact throughout.</p>
    </div>
    <div class="grid">
      <div class="card-light">
        <span class="num">01</span>
        <h3>First conversation</h3>
        <p>A free introductory call to understand your plans. You leave with a realistic view of options, sequence and timeline.</p>
      </div>
      <div class="card-light">
        <span class="num">02</span>
        <h3>Proposal &amp; plan</h3>
        <p>A written proposal setting out scope, fees and milestones — agreed before any work begins. No surprises later.</p>
      </div>
      <div class="card-light">
        <span class="num">03</span>
        <h3>Execution &amp; support</h3>
        <p>We coordinate the work locally, keep you updated in plain language, and stay available after the engagement ends.</p>
      </div>
    </div>
  </div>
</section>

<section class="section light">
  <div class="wrap">
    <div class="section-head">
      <h2>Advisory by industry</h2>
      <p>Vietnam entry looks different in every sector. These are the ones we work in most.</p>
    </div>
    <div class="market-grid">
      <a class="market-card" href="industries/manufacturing-investors/" style="display:block;text-decoration:none">
        <div class="mc-head"><h3>Manufacturing Investors</h3><span class="mc-arrow">→</span></div>
        <div class="mc-loc">Industrial zones · Nationwide</div>
        <p class="mc-desc">Site selection, industrial zones, factory licensing and the post-investment compliance a plant in Vietnam actually carries.</p>
        <div class="mc-spec"><span>Typical entity</span><b>Manufacturing LLC</b></div>
        <div class="mc-spec"><span>Setup</span><b>8–12 weeks</b></div>
      </a>
      <a class="market-card" href="industries/technology-companies/" style="display:block;text-decoration:none">
        <div class="mc-head"><h3>Technology Companies</h3><span class="mc-arrow">→</span></div>
        <div class="mc-loc">Software · SaaS · IT services</div>
        <p class="mc-desc">Entity setup for software, IT services and digital businesses — plus hiring, data and contractor-tax points specific to tech.</p>
        <div class="mc-spec"><span>Typical entity</span><b>LLC / Dev centre</b></div>
        <div class="mc-spec"><span>Setup</span><b>4–6 weeks</b></div>
      </a>
      <a class="market-card" href="industries/trading-distribution/" style="display:block;text-decoration:none">
        <div class="mc-head"><h3>Trading &amp; Distribution</h3><span class="mc-arrow">→</span></div>
        <div class="mc-loc">Import · Wholesale · Retail</div>
        <p class="mc-desc">Import, wholesale and retail rights for foreign companies — what trading licences allow and what they do not.</p>
        <div class="mc-spec"><span>Typical entity</span><b>Trading LLC</b></div>
        <div class="mc-spec"><span>Setup</span><b>6–10 weeks</b></div>
      </a>
      <a class="market-card" href="industries/education-services/" style="display:block;text-decoration:none">
        <div class="mc-head"><h3>Education &amp; Training Providers</h3><span class="mc-arrow">→</span></div>
        <div class="mc-loc">Schools · Centres · Training</div>
        <p class="mc-desc">Foreign-capital education institutions: the approval layers, the licensing authority and the operational conditions.</p>
        <div class="mc-spec"><span>Typical entity</span><b>LLC + sub-licences</b></div>
        <div class="mc-spec"><span>Setup</span><b>3–6 months</b></div>
      </a>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="ems-split">
      <div>
        <div class="eyebrow" style="color:var(--gold);font-size:13px;letter-spacing:3px;text-transform:uppercase;margin-bottom:16px">One point of contact</div>
        <h2 style="font-family:Georgia,serif;font-size:34px;line-height:1.3;margin:0 0 18px">One team for your whole Vietnam journey</h2>
        <p style="color:var(--cream-80);font-size:16px;line-height:1.7;margin:0">From the first filing to every renewal after it — you brief one team, we coordinate everything: the registrations, the accountants, the permits and the deadlines.</p>
        <div class="ems-feats">
          <div class="ems-feat">
            <div class="fi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M3 12l6 6L21 6"/></svg></div>
            <div><h4>Every step in one view</h4><p>You always know what stage your matter is at — no chasing five different providers.</p></div>
          </div>
          <div class="ems-feat">
            <div class="fi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/></svg></div>
            <div><h4>Documents handled for you</h4><p>We collect, prepare, translate and file — you sign what needs signing.</p></div>
          </div>
          <div class="ems-feat">
            <div class="fi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg></div>
            <div><h4>Deadlines watched</h4><p>Filings, renewals and reports tracked by the team — flagged before they are due.</p></div>
          </div>
          <div class="ems-feat">
            <div class="fi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M21 12a8 8 0 0 1-8 8H5l-2 2V12a8 8 0 0 1 8-8h2a8 8 0 0 1 8 8z"/></svg></div>
            <div><h4>Plain-language updates</h4><p>Reports written for people, not lawyers — in English or Vietnamese.</p></div>
          </div>
        </div>
      </div>
      <div class="tracker-card">
        <div class="tc-eyebrow">Example engagement</div>
        <div class="tc-title">Vietnam LLC setup — status</div>
        <div class="tc-row"><span>Company registration (IRC + ERC)</span><span class="status st-done">Done</span></div>
        <div class="tc-row"><span>Tax registration &amp; e-invoicing</span><span class="status st-done">Done</span></div>
        <div class="tc-row"><span>Capital &amp; bank accounts</span><span class="status st-prog">In progress</span></div>
        <div class="tc-row"><span>Work permits for foreign staff</span><span class="status st-next">Next step</span></div>
        <div class="tc-row"><span>Annual compliance calendar</span><span class="status st-next">Scheduled</span></div>
        <div class="tc-bar"><i></i></div>
        <div class="tc-note">Every client gets the same view of their matter — status, next steps, owners.</div>
      </div>
    </div>
  </div>
</section>

<section class="section light">
  <div class="wrap">
    <div class="section-head">
      <h2>Latest insights</h2>
      <p>Practical notes on the 2025–2026 regulations affecting foreign businesses in Vietnam.</p>
    </div>
    <div class="grid">
      <div class="article-card">
        <div class="thumb"><span class="cat">Tax</span><img src="assets/img/bg5.jpeg" alt=""></div>
        <div class="body">
          <h3><a href="insights/new-cit-law-2025-vietnam/">CIT Law 2025: What the New Corporate Income Tax Changes</a></h3>
          <p>Incentive reform, new rate brackets and what foreign-invested companies should review before filing season.</p>
          <a class="more" href="insights/new-cit-law-2025-vietnam/">Read article →</a>
        </div>
      </div>
      <div class="article-card">
        <div class="thumb"><span class="cat">Data</span><img src="assets/img/bg1.jpeg" alt=""></div>
        <div class="body">
          <h3><a href="insights/pdpl-compliance-checklist-2026/">Personal Data Protection Law 2026: Compliance Checklist</a></h3>
          <p>Vietnam's first comprehensive data protection law is in force — the checklist of what businesses must actually do.</p>
          <a class="more" href="insights/pdpl-compliance-checklist-2026/">Read article →</a>
        </div>
      </div>
      <div class="article-card">
        <div class="thumb"><span class="cat">FDI</span><img src="assets/img/bg2.jpeg" alt=""></div>
        <div class="body">
          <h3><a href="insights/investment-law-2025-fdi-changes/">The New Investment Law: What Changes for FDI</a></h3>
          <p>Conditional lines, capital rules and approval mechanics under the updated investment framework.</p>
          <a class="more" href="insights/investment-law-2025-fdi-changes/">Read article →</a>
        </div>
      </div>
    </div>
    <div class="btn-row" style="margin-top:36px">
      <a class="btn btn-outline" style="border-color:rgba(16,38,74,.35);color:var(--navy)" href="insights/">All 57 insights</a>
    </div>
  </div>
</section>

<section class="section alt">
  <div class="wrap">
    <div class="section-head">
      <h2>Why TTH Business</h2>
    </div>
    <div class="grid two">
      <div class="card">
        <h3>Based in Vietnam, built for foreign clients</h3>
        <p>We work with international investors every day, so we explain Vietnamese requirements the way a foreign business actually needs them explained — clearly and honestly.</p>
      </div>
      <div class="card">
        <h3>The right professional for each task</h3>
        <p>TTH Business is an advisory firm, not a law firm. Where a matter requires a licensed Vietnamese lawyer, accountant or auditor, we introduce and coordinate with independent licensed professionals.</p>
      </div>
      <div class="card">
        <h3>Transparent fees</h3>
        <p>Defined scopes are quoted fixed where possible. The fee basis is agreed in writing before work starts.</p>
      </div>
      <div class="card">
        <h3>Direct contact</h3>
        <p>No ticket systems and no call centres. You speak directly with the people handling your work, by phone, WhatsApp or email.</p>
      </div>
    </div>
    <div class="img-frame" style="max-width:980px;margin:56px auto 0"><img src="assets/img/bg6.jpeg" alt="A TTH Business advisory session"></div>
  </div>
</section>

<section class="section" style="background:var(--navy-deep);border-top:1px solid rgba(210,160,81,.25)">
  <div class="wrap">
    <div class="contact-split">
      <div class="prose" style="margin:0">
        <h2>Tell us what you are working on</h2>
        <p>Send a short brief — we reply within one business day with an honest view of your options, the likely sequence, and what it would cost.</p>
        <div class="contact-line" style="margin-top:28px">
          <div class="label">Email</div>
          <a class="big" href="mailto:tthservices.info@gmail.com">tthservices.info@gmail.com</a>
        </div>
        <div class="contact-line">
          <div class="label">WhatsApp / Hotline</div>
          <a class="big" href="https://wa.me/447846569397" target="_blank" rel="noopener">WhatsApp +44 7846 569397</a><br>
          <a class="big" href="tel:+84394430730">+84 394 430 730</a><br>
          <a class="big" href="tel:+84941573909">+84 941 573 909</a>
        </div>
      </div>
      <form class="enquiry-form" method="POST" action="https://api.web3forms.com/submit">
        <input type="hidden" name="access_key" value="13fcc78b-af9a-4d94-b0fc-0b32a087bdd5">
        <input type="hidden" name="subject" value="TTH website enquiry">
        <input type="hidden" name="from_name" value="TTH Website">
        <input type="hidden" name="redirect" value="https://www.tthbusiness.com/thank-you/">
        <input type="hidden" name="form_type" value="enquiry">
        <input type="hidden" name="source" value="home-page">
        <p style="position:absolute;left:-9999px" aria-hidden="true"><label>Website<input type="checkbox" name="botcheck" style="display:none"></label></p>
        <input type="text" name="name" required placeholder="Your name">
        <input type="email" name="email" required placeholder="Work email">
        <textarea rows="4" name="message" required placeholder="What are you planning in Vietnam?"></textarea>
        <label class="consent">
          <input type="checkbox" name="consent" required>
          <span>I agree that TTH may use my details to respond to this enquiry. See our <a href="privacy/">privacy notice</a>.</span>
        </label>
        <button class="btn btn-gold" type="submit" style="justify-self:start">Send enquiry</button>
      </form>
    </div>
  </div>
</section>
`;

const servicesBody = `
<section class="section light">
  <div class="wrap">
    <div class="grid">
      <div class="card-light">
        <div class="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="12" height="18" rx="1"/><path d="M16 9h4v12"/><path d="M4 21h20"/><path d="M8 7h4M8 10h4M8 13h4M8 16h4"/></svg></div>
        <h3><a href="company-formation-vietnam/">Company Formation &amp; Licensing</a></h3>
        <p>Entity choice, IRC and ERC applications, sector licences and the post-registration steps that follow.</p>
        <a class="more" href="company-formation-vietnam/">Learn more →</a>
      </div>
      <div class="card-light">
        <div class="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/></svg></div>
        <h3><a href="market-entry-vietnam/">Market Entry Advisory</a></h3>
        <p>Structure options, sector conditions, ownership limits and realistic timelines for your specific plan.</p>
        <a class="more" href="market-entry-vietnam/">Learn more →</a>
      </div>
      <div class="card-light">
        <div class="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6l8-3z"/><path d="M9 12l2 2 4-4"/></svg></div>
        <h3><a href="compliance-support-vietnam/">Compliance Support</a></h3>
        <p>Annual filings, authority reports, corporate changes and licence renewals — kept on schedule.</p>
        <a class="more" href="compliance-support-vietnam/">Learn more →</a>
      </div>
      <div class="card-light">
        <div class="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2"/><path d="M8 6h8"/><path d="M8 10h2M11 10h2M14 10h2M8 14h2M11 14h2M14 14h2M8 18h2M11 18h2M14 18h2"/></svg></div>
        <h3><a href="tax-accounting-coordination/">Tax &amp; Accounting Coordination</a></h3>
        <p>Local accountant coordination plus plain-language briefings on CIT, PIT, VAT and contractor tax.</p>
        <a class="more" href="tax-accounting-coordination/">Learn more →</a>
      </div>
      <div class="card-light">
        <div class="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="7" r="4"/><path d="M4 21v-1a8 8 0 0 1 16 0v1"/><path d="M17 8h4M17 12h4"/></svg></div>
        <h3><a href="work-permits-immigration/">HR &amp; Immigration Support</a></h3>
        <p>Work permits, exemptions, residence cards and employment paperwork for foreign staff.</p>
        <a class="more" href="work-permits-immigration/">Learn more →</a>
      </div>
      <div class="card-light">
        <div class="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M7 11l-4 4 4 4"/><path d="M3 15h11a4 4 0 0 0 4-4V8"/><path d="M17 13l4-4-4-4"/><path d="M21 9H10a4 4 0 0 0-4 4"/></svg></div>
        <h3><a href="project-transaction-support/">Project &amp; Transaction Support</a></h3>
        <p>Local coordination for investments, acquisitions and expansions — documents through completion.</p>
        <a class="more" href="project-transaction-support/">Learn more →</a>
      </div>
      <div class="card-light">
        <div class="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.5"/><path d="M3 20v-1a6 6 0 0 1 12 0v1"/><circle cx="17" cy="9" r="2.5"/><path d="M15.5 14.5a6 6 0 0 1 5.5 4.5v1"/></svg></div>
        <h3><a href="employer-of-record-vietnam/">Employer of Record &amp; HR</a></h3>
        <p>Hire in Vietnam without a local entity — contracts, payroll, PIT and insurance carried for you.</p>
        <a class="more" href="employer-of-record-vietnam/">Learn more →</a>
      </div>
      <div class="card-light">
        <div class="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="12" rx="1"/><path d="M2 11h20M2 15h20M7 7v12"/><circle cx="17" cy="4" r="2"/></svg></div>
        <h3><a href="importer-of-record-vietnam/">Importer of Record</a></h3>
        <p>Import under a licensed local importer — customs, duties and VAT handled while you keep commercial control.</p>
        <a class="more" href="importer-of-record-vietnam/">Learn more →</a>
      </div>
      <div class="card-light">
        <div class="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8l-9-5-9 5v8l9 5 9-5V8z"/><path d="M3 8l9 5 9-5M12 13v8"/><path d="M9 10.5l2 2 4-4" transform="translate(0 1)"/></svg></div>
        <h3><a href="product-registration-vietnam/">Product Registration</a></h3>
        <p>Registration and notification for cosmetics, food, medical devices and other regulated goods.</p>
        <a class="more" href="product-registration-vietnam/">Learn more →</a>
      </div>
      <div class="card-light">
        <div class="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 15.5v-7h3a2 2 0 0 1 0 4h-3l4.5 3"/></svg></div>
        <h3><a href="trademark-ip-vietnam/">Trademark &amp; IP Protection</a></h3>
        <p>First-to-file country — we run the search, file your mark and keep it protected.</p>
        <a class="more" href="trademark-ip-vietnam/">Learn more →</a>
      </div>
    </div>
  </div>
</section>

<section class="section" style="padding-top:56px;padding-bottom:56px">
  <div class="wrap">
    <div class="img-frame" style="max-width:980px;margin:0 auto"><img src="../assets/img/bg4.jpeg" alt="TTH Business partnership handshake in Ho Chi Minh City"></div>
  </div>
</section>

<section class="section alt">
  <div class="wrap">
    <div class="prose">
      <h2>Company Formation &amp; Licensing</h2>
      <p>Setting up a foreign-invested company in Vietnam involves a defined sequence of approvals. We help you choose the right structure and manage the process end to end.</p>
      <ul>
        <li>Advisory on entity types: LLC, joint-stock company, representative office, branch</li>
        <li>Investment Registration Certificate and Enterprise Registration Certificate applications</li>
        <li>Sector-specific licences and sub-licences</li>
        <li>Registered office, legal representative and charter capital planning</li>
        <li>Post-registration steps: seals, bank accounts, tax registration</li>
      </ul>
      <p><a href="company-formation-vietnam/">Read more about company formation →</a></p>

      <h2>Market Entry Advisory</h2>
      <p>Before committing capital, you need straight answers about whether and how your model works in Vietnam.</p>
      <ul>
        <li>Entry structure options compared — cost, timeline and risk</li>
        <li>Sector conditions and foreign ownership limits</li>
        <li>Partner, distributor and agent arrangements</li>
        <li>Realistic timelines and budgets for your specific plan</li>
      </ul>
      <p><a href="market-entry-vietnam/">Read more about market entry →</a></p>

      <h2>Compliance Support</h2>
      <p>Once operating, a Vietnamese entity carries recurring obligations. We help you stay on top of them.</p>
      <ul>
        <li>Annual and periodic reporting obligations</li>
        <li>Investment activity reports and authority filings</li>
        <li>Corporate changes: capital increases, address changes, scope amendments</li>
        <li>Renewals for licences, permits and registrations</li>
      </ul>
      <p><a href="compliance-support-vietnam/">Read more about compliance support →</a></p>

      <h2>Tax &amp; Accounting Coordination</h2>
      <p>Vietnamese tax compliance is handled by licensed local accountants — we make sure you understand it and that it gets done.</p>
      <ul>
        <li>Introduction and coordination of local accounting firms</li>
        <li>Plain-language briefings on CIT, PIT, VAT and foreign contractor tax</li>
        <li>Support during tax inspections and authority queries</li>
      </ul>
      <p><a href="tax-accounting-coordination/">Read more about tax coordination →</a></p>

      <h2>HR &amp; Immigration Support</h2>
      <ul>
        <li>Work permits and exemptions for foreign employees</li>
        <li>Temporary residence cards and visa matters</li>
        <li>Labour contract and internal regulation basics</li>
        <li>Social insurance registration guidance</li>
      </ul>
      <p><a href="work-permits-immigration/">Read more about work permits &amp; immigration →</a></p>

      <h2>Project &amp; Transaction Support</h2>
      <p>For investments, acquisitions and expansions we act as your local coordination point.</p>
      <ul>
        <li>Document collection, translation and notarisation logistics</li>
        <li>Coordination between foreign counsel and Vietnamese parties</li>
        <li>Schedule management across authorities and counterparties</li>
      </ul>
      <p><a href="project-transaction-support/">Read more about project support →</a></p>

      <div class="note">
        TTH Business is an advisory firm, not a licensed law practice. Where a matter formally requires a Vietnamese lawyer, auditor or other licensed professional, we introduce independent licensed professionals and coordinate the engagement on your behalf.
      </div>
    </div>
  </div>
</section>`;

const aboutBody = `
<section class="section" style="padding-top:56px;padding-bottom:56px">
  <div class="wrap">
    <div class="img-frame" style="max-width:980px;margin:0 auto"><img src="../assets/img/bg3.jpeg" alt="TTH Business advisory team in a meeting"></div>
  </div>
</section>

<section class="section alt">
  <div class="wrap">
    <div class="prose">
      <h2>Who we are</h2>
      <p>TTH Business is an independent business advisory firm based in Ho Chi Minh City, Vietnam. We work with foreign companies, investors and entrepreneurs who are entering the Vietnamese market or already operating here.</p>
      <p>Our clients come to us because Vietnamese procedures are rarely self-explanatory: requirements differ by sector, forms differ by authority, and timelines differ from what is written down. Our job is to give you a clear picture, then handle the local legwork with you.</p>
      <p class="img-frame" style="margin:24px 0"><img src="../assets/img/tth-consultation.jpeg" alt="A TTH Business advisory meeting in Ho Chi Minh City"></p>

      <h2>How we approach our work</h2>
      <ul>
        <li><strong>Plain language.</strong> We explain Vietnamese requirements the way a foreign business needs them explained — no jargon, no hedging.</li>
        <li><strong>One point of contact.</strong> You deal with the same person from the first call to the last filing.</li>
        <li><strong>Written proposals.</strong> Scope, fees and milestones are agreed in writing before work starts.</li>
        <li><strong>Honest timelines.</strong> We tell you how long things actually take, not how long the regulations say they should.</li>
      </ul>

      <h2>An important distinction</h2>
      <p>TTH Business is an advisory firm, not a licensed law practice, accounting firm or audit firm. Many Vietnamese procedures can be navigated with advisory and coordination support. Where a matter formally requires a licensed professional — a Vietnamese lawyer, a tax agent, an auditor — we introduce you to independent licensed professionals and coordinate the work on your behalf.</p>
      <p>This keeps your costs sensible: you pay professional fees only where a licence is genuinely required.</p>

      <h2>Who we work with</h2>
      <ul>
        <li>Foreign investors setting up their first Vietnamese entity</li>
        <li>Manufacturers evaluating or expanding production in Vietnam</li>
        <li>Trading and distribution companies entering the market</li>
        <li>Technology and services firms hiring in Vietnam</li>
        <li>Existing foreign-invested companies needing ongoing compliance support</li>
        <li>Local Vietnamese businesses seeking business development, strategic partnerships, market expansion, and operational support</li>
      </ul>
    </div>
  </div>
</section>`;

const contactBody = `
<section class="section alt">
  <div class="wrap">
    <div class="contact-grid">
      <div>
        <div class="contact-line">
          <div class="label">Email</div>
          <a class="big" href="mailto:tthservices.info@gmail.com">tthservices.info@gmail.com</a>
        </div>
        <div class="contact-line">
          <div class="label">WhatsApp / Hotline</div>
          <a class="big" href="https://wa.me/447846569397" target="_blank" rel="noopener">WhatsApp +44 7846 569397</a><br>
          <a class="big" href="tel:+84394430730">+84 394 430 730</a><br>
          <a class="big" href="tel:+84941573909">+84 941 573 909</a>
        </div>
        <div class="contact-line">
          <div class="label">WhatsApp</div>
          <a class="big" href="https://wa.me/447846569397" target="_blank" rel="noopener">Chat on WhatsApp +44 7846 569397</a>
        </div>
      </div>
      <div>
        <form class="enquiry-form" method="POST" action="https://api.web3forms.com/submit">
          <input type="hidden" name="access_key" value="13fcc78b-af9a-4d94-b0fc-0b32a087bdd5">
          <input type="hidden" name="subject" value="TTH website enquiry">
          <input type="hidden" name="from_name" value="TTH Website">
          <input type="hidden" name="redirect" value="https://www.tthbusiness.com/thank-you/">
          <input type="hidden" name="form_type" value="enquiry">
          <input type="hidden" name="source" value="contact-page">
          <p style="position:absolute;left:-9999px" aria-hidden="true"><label>Website<input type="checkbox" name="botcheck" style="display:none"></label></p>
          <input type="text" name="name" required placeholder="Your name">
          <input type="text" name="company" placeholder="Company">
          <input type="email" name="email" required placeholder="Work email">
          <input type="tel" name="phone" placeholder="Phone (optional)">
          <textarea rows="4" name="message" required placeholder="What are you planning in Vietnam?"></textarea>
          <label class="consent">
            <input type="checkbox" name="consent" required>
            <span>I agree that TTH may use my details to respond to this enquiry. See our <a href="../privacy/">privacy notice</a>.</span>
          </label>
          <button class="btn btn-gold" type="submit" style="justify-self:start">Send enquiry</button>
          <p class="form-note">Submitting this form does not create any advisory or legal relationship. You can also email or call us directly.</p>
        </form>
        <div class="contact-line" style="margin-top:26px">
          <div class="label">Location</div>
          <p style="font-size:19px">Ho Chi Minh City, Vietnam</p>
        </div>
      </div>
    </div>
  </div>
</section>`;

/* ---------------- service detail pages ---------------- */

const svcFormation = proseSection(`
      <h2>How foreign-invested companies are set up in Vietnam</h2>
      <p>A foreign investor does not simply register a company — it registers an <em>investment project</em> first, then an enterprise. In practice that means two main approvals:</p>
      <ul>
        <li><strong>Investment Registration Certificate (IRC)</strong> — approves the investment project: investor, objectives, location, capital.</li>
        <li><strong>Enterprise Registration Certificate (ERC)</strong> — creates the legal entity itself, with its tax code and charter.</li>
      </ul>
      <p>After the ERC, a number of practical steps remain before the company can truly operate: the company seal, bank accounts, initial tax registrations, and any sector-specific licences your business lines require.</p>

      <h2>Choosing the entity type</h2>
      <ul>
        <li><strong>Limited liability company (LLC)</strong> — the default for most foreign investors. One member or multi-member, straightforward governance.</li>
        <li><strong>Joint-stock company (JSC)</strong> — needed if you plan many shareholders now or later; three shareholders minimum.</li>
        <li><strong>Representative office</strong> — cannot trade; for liaison, research and marketing only.</li>
        <li><strong>Branch</strong> — available only in certain sectors; rare in practice.</li>
      </ul>

      <h2>Decisions that shape the timeline</h2>
      <ul>
        <li><strong>Business lines.</strong> Vietnam registers the specific activities you will carry out. Some are unconditional, some need extra approvals, some limit foreign ownership.</li>
        <li><strong>Charter capital.</strong> There is rarely a statutory minimum, but the capital must credibly fund the plan — authorities judge it.</li>
        <li><strong>Registered address.</strong> A real address is required; virtual offices are restricted for FDI companies.</li>
        <li><strong>Legal representative.</strong> At least one must reside in Vietnam.</li>
      </ul>

      <h2>What we handle</h2>
      <ul>
        <li>Structure advice and business-line drafting</li>
        <li>IRC and ERC application preparation and filing</li>
        <li>Seal, bank account and tax registration coordination</li>
        <li>Sector licence applications after incorporation</li>
        <li>A realistic timeline — typically 4–8 weeks for unconditional sectors, longer where approvals stack up</li>
      </ul>

      <div class="note">
        Where your sector or structure requires formal legal filings by a Vietnamese lawyer, we coordinate the engagement with independent licensed counsel on your behalf.
      </div>`);

const svcMarketEntry = proseSection(`
      <h2>Entry routes into Vietnam</h2>
      <p>There is no single correct way to enter the Vietnamese market — the right route depends on what you sell, who you sell it to, and how fast you need to move.</p>
      <ul>
        <li><strong>Sell cross-border.</strong> Export or contract with Vietnamese buyers without a local entity. Fast, but limited: you cannot invoice locally or hire directly.</li>
        <li><strong>Distributor or agent.</strong> A local partner carries your product. Low cost, but you trade margin and control for speed.</li>
        <li><strong>Representative office.</strong> A legal presence without the right to trade — useful for market research and partner management.</li>
        <li><strong>Foreign-invested company.</strong> The full route: hire, contract, invoice and keep profits in Vietnam. Slowest to set up, most capable once running.</li>
        <li><strong>Joint venture or M&amp;A.</strong> Buy or partner into an existing Vietnamese company — faster access, but due diligence matters enormously.</li>
      </ul>

      <h2>Questions we help you answer</h2>
      <ul>
        <li>Is my business line open to foreign ownership — fully, partially, or not at all?</li>
        <li>What licences sit behind the activity, and how long do they take?</li>
        <li>What does each route really cost — setup and per year?</li>
        <li>If a partner is involved, what should the agreement cover and how do we check them?</li>
      </ul>

      <h2>Our market entry work</h2>
      <ul>
        <li>Structured comparison of entry routes for your specific model</li>
        <li>Sector restriction and licensing checks</li>
        <li>Partner screening and introduction coordination</li>
        <li>A phased plan: what to do now, what to defer, what to avoid</li>
      </ul>`);

const svcCompliance = proseSection(`
      <h2>What compliance looks like after incorporation</h2>
      <p>The registration certificate is the start, not the finish. A Vietnamese company — especially a foreign-invested one — carries a recurring set of obligations across investment, tax, labour and statistics authorities.</p>

      <h2>Recurring obligations we track for you</h2>
      <ul>
        <li><strong>Investment reporting</strong> — quarterly and annual reports on project implementation to the investment authority</li>
        <li><strong>Statistical reporting</strong> — periodic returns to the statistics office</li>
        <li><strong>Tax filings</strong> — monthly or quarterly VAT and PIT, quarterly CIT advances, annual CIT and PIT finalisation</li>
        <li><strong>Annual audited financial statements</strong> — required for foreign-invested enterprises</li>
        <li><strong>Labour reporting</strong> — periodic declarations on workforce and foreign employees</li>
      </ul>

      <h2>Event-driven changes</h2>
      <ul>
        <li>Charter capital increases or reductions</li>
        <li>Change of legal representative, director or members</li>
        <li>Registered address moves — especially across districts, which trigger tax office transfers</li>
        <li>Business line additions or amendments</li>
        <li>Licence renewals and sector approvals</li>
      </ul>

      <h2>How we support you</h2>
      <ul>
        <li>A compliance calendar built for your entity — every deadline, owned and tracked</li>
        <li>Change filings prepared and submitted with the right authority</li>
        <li>Reminders ahead of every deadline, not after</li>
        <li>Coordination with your accountant so investment, tax and labour filings stay consistent</li>
      </ul>`);

const svcTax = proseSection(`
      <h2>Tax in Vietnam, in plain terms</h2>
      <p>Your Vietnamese entity will deal mainly with four taxes. We make sure you know which apply, when they are due, and who is filing them.</p>
      <ul>
        <li><strong>Corporate income tax (CIT)</strong> — standard rate 20%, with quarterly advance payments and an annual finalisation. Incentives exist for encouraged sectors and locations.</li>
        <li><strong>Value-added tax (VAT)</strong> — standard 10% on most goods and services; some categories at 5% or exempt. Monthly or quarterly filing depending on revenue.</li>
        <li><strong>Personal income tax (PIT)</strong> — progressive rates up to 35% for residents; employers withhold and declare for staff.</li>
        <li><strong>Foreign contractor tax (FCT)</strong> — withholding that can apply when paying overseas suppliers for services used in Vietnam.</li>
      </ul>

      <h2>The audit requirement</h2>
      <p>Foreign-invested enterprises must have their annual financial statements audited by an independent Vietnamese audit firm. Budget for it from year one — it is not optional, and banks and authorities ask for it.</p>

      <h2>What we coordinate</h2>
      <ul>
        <li>Introduction of accounting firms that fit your size and sector</li>
        <li>Audit firm selection and annual audit coordination</li>
        <li>Briefings so your HQ understands the filings being made locally</li>
        <li>Support during tax inspections — document preparation, communication with the tax office</li>
      </ul>
      <p class="img-frame" style="margin:24px 0"><img src="../assets/img/tth-tax-desk.jpeg" alt="Tax and accounting coordination by TTH Business"></p>

      <div class="note">
        Tax filing and audit work itself is performed by licensed Vietnamese accountants and audit firms. Our role is advisory and coordination — making sure the right work is done, on time, and that you understand it.
      </div>`);

const svcPermits = proseSection(`
      <h2>Foreign staff in Vietnam: the paperwork</h2>
      <p>A foreign national generally cannot work in Vietnam on a business visa alone. The standard sequence is: work permit (or exemption confirmation), then a temporary residence card for longer stays.</p>

      <h2>Work permits</h2>
      <ul>
        <li>Issued by the provincial labour authority, usually valid up to two years</li>
        <li>Require the sponsoring entity, a defined job position, qualifications and health and criminal-record documents</li>
        <li>Foreign documents need consular legalisation and certified translation — start early</li>
      </ul>

      <h2>Exemption cases</h2>
      <ul>
        <li>Owners and members of an LLC who contribute a qualifying amount of capital</li>
        <li>Board members of a JSC meeting the capital condition</li>
        <li>Short assignments under defined limits and intra-company transferees in committed sectors</li>
      </ul>
      <p>Exemption is not automatic — it is confirmed in writing by the labour authority.</p>

      <h2>Temporary residence cards (TRC)</h2>
      <ul>
        <li>Replace repeated visa renewals for staff posted to Vietnam</li>
        <li>Tied to the sponsoring company and the work permit position</li>
        <li>Family members can be sponsored on dependent TRCs</li>
      </ul>

      <h2>Employment basics</h2>
      <ul>
        <li>Labour contracts in the prescribed form; definite-term contracts capped before indefinite status</li>
        <li>Social, health and unemployment insurance registration for employees</li>
        <li>Internal labour regulations required once you reach ten employees</li>
      </ul>

      <h2>What we handle</h2>
      <ul>
        <li>Eligibility assessment before you commit to a candidate</li>
        <li>Document checklist, legalisation and translation coordination</li>
        <li>Work permit, exemption and TRC applications</li>
        <li>Renewals before expiry — lapses interrupt legal employment</li>
      </ul>`);

const svcEOR = proseSection(`
      <h2>Hiring in Vietnam without a local entity</h2>
      <p>You do not always need a company on day one. An employer-of-record arrangement lets you put staff on the ground in Vietnam while a local entity — arranged through us — acts as the legal employer: it signs the labour contracts, runs payroll, withholds personal income tax and pays social, health and unemployment insurance.</p>
      <p>You direct the person's work. The employment obligations sit with the local employer of record, and you pay a predictable monthly fee instead of carrying a full compliance function for a small team.</p>

      <h2>When this route makes sense</h2>
      <ul>
        <li><strong>Testing the market</strong> — one or two people on the ground before committing to an entity</li>
        <li><strong>Bridging the setup period</strong> — staff start working while your company registration is still in progress</li>
        <li><strong>Small permanent teams</strong> — where running your own entity would cost more than it returns</li>
        <li><strong>Project-based presence</strong> — fixed-term teams for installations, rollouts or market studies</li>
      </ul>

      <h2>What the arrangement covers</h2>
      <ul>
        <li>Labour contracts compliant with the Labour Code — Vietnamese and bilingual versions</li>
        <li>Monthly payroll, PIT withholding and statutory insurance contributions</li>
        <li>Employee registration and reporting to the labour authority</li>
        <li>Leave, benefits and termination handled to local rules</li>
        <li>A clean transition path: staff can transfer to your own entity once it is established</li>
      </ul>

      <div class="note">
        Employer-of-record services are delivered through licensed local partners we coordinate on your behalf — you deal with one team, we manage the arrangements behind it.
      </div>`);

const svcIOR = proseSection(`
      <h2>Importing into Vietnam without your own import licence</h2>
      <p>To clear goods through Vietnamese customs you need a registered importer — an entity holding the right business lines and, for many products, additional permits. An importer-of-record arrangement lets your goods move while a local partner carries that responsibility.</p>
      <p>The importer of record is the party customs sees: it files the declarations, pays the duties and VAT, and answers for the shipment's compliance. You keep commercial control of the goods and the sale.</p>

      <h2>Where it is used</h2>
      <ul>
        <li><strong>Before your entity exists</strong> — machinery, samples or stock arriving while registration is still underway</li>
        <li><strong>Testing a product line</strong> — shipping commercial volumes without building your own import function</li>
        <li><strong>Regulated goods</strong> — where import licensing sits with the local party in any case</li>
        <li><strong>Delivered-duty-paid sales</strong> — quoting Vietnamese customers a landed price rather than asking them to import</li>
      </ul>

      <h2>What we coordinate</h2>
      <ul>
        <li>HS classification and duty / VAT assessment before you ship</li>
        <li>Importer-of-record arrangements through established local partners</li>
        <li>Customs declarations, duty payment and clearance</li>
        <li>Conditional-goods licensing where the product requires it</li>
        <li>Planning the handover: moving imports onto your own entity once it holds the right licences</li>
      </ul>

      <div class="note">
        Importer-of-record is a commercial arrangement, not a shortcut around product rules — goods still need the registrations and standards compliance that apply to them. We flag those requirements before cargo is booked.
      </div>`);

const svcProductReg = proseSection(`
      <h2>Regulated products need registration before they can be sold</h2>
      <p>Vietnam does not let regulated goods onto the market on trust. Depending on the product, it must first be notified to or registered with a ministry — and only a locally established entity can hold the registration. Selling without it risks seizure at the border or delisting after market entry.</p>

      <h2>Main product categories</h2>
      <ul>
        <li><strong>Cosmetics</strong> — product notification to the Ministry of Health; claims and ingredients checked against ASEAN cosmetic rules</li>
        <li><strong>Food and health supplements</strong> — self-declaration for ordinary foods; registration for supplements, functional and medical foods</li>
        <li><strong>Medical devices</strong> — classification, then a registration number from the Ministry of Health; higher classes need fuller dossiers</li>
        <li><strong>Pharmaceuticals</strong> — drug registration through the Drug Administration; the longest timeline of the group</li>
        <li><strong>Chemicals and industrial goods</strong> — Ministry of Industry and Trade requirements, chemical declaration rules</li>
      </ul>

      <h2>What a registration file involves</h2>
      <ul>
        <li>Product classification — which regime applies, and whether the product is registrable at all</li>
        <li>Dossier preparation: specifications, certificates of analysis, free-sale certificates, labelling</li>
        <li>A Vietnamese registration holder — your entity, or an arrangement we set up for you</li>
        <li>Label compliance in Vietnamese before goods reach the shelf</li>
        <li>Renewals and variations when formulations or ownership change</li>
      </ul>

      <div class="note">
        Timelines vary widely — weeks for a cosmetic notification, a year or more for pharmaceuticals. We confirm the real pathway for your specific product before you commit stock or launch budget.
      </div>`);

const svcTrademark = proseSection(`
      <h2>Vietnam is a first-to-file country</h2>
      <p>Whoever files the trademark first generally owns it — not whoever used it first. Foreign brands that wait until after launch regularly find their own mark already registered by someone else. Filing early, before market entry, is the only reliable protection.</p>

      <h2>What registration involves</h2>
      <ul>
        <li><strong>Availability search</strong> — checking the mark and its classes against existing registrations and prior applications</li>
        <li><strong>Application to IP Vietnam</strong> — the national IP office examines formally, then substantively</li>
        <li><strong>Class strategy</strong> — one filing can cover several classes; coverage should match what you sell now and plan to sell</li>
        <li><strong>Examination and publication</strong> — opposition is possible during examination</li>
        <li><strong>Registration certificate</strong> — protection for ten years, renewable indefinitely</li>
      </ul>

      <p>Expect roughly a year to eighteen months from filing to certificate for an uncontested mark — protection dates from filing, so an early application already puts you ahead of later filers.</p>

      <h2>What we handle</h2>
      <ul>
        <li>Trademark searches and honest advice on registrability</li>
        <li>Application preparation and filing for foreign and local applicants</li>
        <li>Multi-class strategy for brands with several product lines</li>
        <li>Responses to examiner objections and opposition handling</li>
        <li>Renewals, assignment and licence recordals, and watching for conflicting applications</li>
      </ul>

      <div class="note">
        Trademark filings are made with qualified local IP agents — we coordinate the engagement, track deadlines and keep the registration aligned with your business as it grows.
      </div>`);

/* ---- per-service extras: process steps + service FAQ + related links ---- */
const SVC_EXTRA = {
  'company-formation-vietnam': {
    steps: [
      ['Scope & structure', 'Confirm business lines, ownership caps, entity type, charter capital and registered address.'],
      ['Document legalisation', 'Passport / corporate documents notarised, consular-legalised or apostilled for use in Vietnam.'],
      ['IRC application', 'Investment Registration Certificate filed with the licensing authority — typically 15 working days.'],
      ['ERC application', 'Enterprise Registration Certificate issued in about 3 working days once the IRC is granted.'],
      ['Post-licensing setup', 'Seal, capital account, corporate bank account, tax registrations, e-invoice and digital signature.'],
      ['Operate', 'Charter capital contributed within 90 days; compliance calendar starts — we can run it for you.'],
    ],
    faqs: [
      ['How long does company formation take?', 'Unconditional sectors: typically 4–8 weeks end to end once documents are ready. Conditional sectors add licensing time behind the ERC.'],
      ['What documents do foreign investors need?', 'Passport or corporate certificate, bank/financial standing proof, office lease or address arrangement, and a legalised translation set — we provide the full checklist for your case.'],
      ['Can the company be 100% foreign owned?', 'Yes in most sectors. Conditional business lines can cap ownership or require a Vietnamese partner — we verify your specific business lines first.'],
      ['What is the minimum charter capital?', 'Most sectors have no statutory minimum, but the amount must credibly fund the plan. Conditional sectors set fixed minimums.'],
      ['Who can be the legal representative?', 'At least one legal representative must reside in Vietnam. We can arrange a local representative during setup until your own residence is in place.'],
    ],
  },
  'market-entry-vietnam': {
    steps: [
      ['Assessment', 'Map your product/service to Vietnam business lines; confirm openness to foreign ownership.'],
      ['Route selection', 'Compare cross-border sales, distributor, rep office, FDI company and M&A against your timeline and budget.'],
      ['Licensing plan', 'Identify every licence behind your activity and the realistic sequence to obtain them.'],
      ['Partner screening', 'If a local partner is needed, run integrity and capability checks before you sign.'],
      ['Execution plan', 'A phased roadmap: what to do now, what to defer, what to avoid entirely.'],
    ],
    faqs: [
      ['What is the fastest way to start selling in Vietnam?', 'Cross-border sales or a distributor are fastest; a foreign-invested company takes weeks but gives full capability — invoicing, hiring, local contracts.'],
      ['Do I need a Vietnamese partner?', 'Only for conditional business lines with ownership caps. Most sectors allow 100% foreign ownership.'],
      ['How do I check if my sector is restricted?', 'We map your activity to the official business-line codes and the conditional list, then confirm the exact market-access conditions.'],
      ['Rep office or company first?', 'A rep office is cheap and quick but cannot trade — it suits research and liaison. If you will invoice within a year, go straight to a company.'],
    ],
  },
  'compliance-support-vietnam': {
    steps: [
      ['Obligation map', 'List every filing your entity owes across investment, tax, labour and statistics authorities.'],
      ['Calendar setup', 'A compliance calendar with owners, deadlines and document requirements for each filing.'],
      ['Execution', 'We prepare or coordinate each filing and keep evidence organised for inspections.'],
      ['Change handling', 'UBO updates, charter changes, licence renewals and address/legal-rep changes filed on time.'],
    ],
    faqs: [
      ['What filings does a foreign-invested company owe each year?', 'Monthly/quarterly VAT and PIT, quarterly CIT advances and investment reports, annual audited statements, CIT/PIT finalisation, statistical returns and UBO updates.'],
      ['What happens if we miss a deadline?', 'Late filing triggers administrative fines and, for tax, interest. Repeated misses raise audit risk — our calendar exists to prevent that.'],
      ['Do we need to report UBOs?', 'Yes — beneficial-owner reporting is now mandatory and must be kept current when ownership changes.'],
      ['Can you handle a backlog of missed filings?', 'Yes — we triage overdue items, negotiate penalties where possible and restore a clean compliance baseline.'],
    ],
  },
  'tax-accounting-coordination': {
    steps: [
      ['Obligation review', 'Map your taxes: CIT 20%, VAT 8–10%, FCT on offshore payments, PIT on staff, transfer-pricing duties.'],
      ['System setup', 'E-invoicing, digital signature, chart of accounts and filing calendar configured.'],
      ['Recurring operation', 'Monthly/quarterly filings coordinated with licensed local accountants.'],
      ['Annual close', 'Audited statements, CIT/PIT finalisation and investment-report reconciliation.'],
    ],
    faqs: [
      ['What is the corporate income tax rate?', 'Standard 20%. Preferential rates and holidays exist for encouraged sectors and locations — including hi-tech and industrial zones.'],
      ['Is e-invoicing mandatory?', 'Yes — e-invoices with digital signatures are mandatory nationwide under Decree 70/2025; paper invoices are no longer valid.'],
      ['What is foreign contractor tax?', 'FCT applies to payments to offshore suppliers for services used in Vietnam — a mix of VAT and CIT withheld at source.'],
      ['Do we owe transfer-pricing documentation?', 'If you transact with related parties, TP documentation and disclosure forms apply from defined thresholds.'],
      ['What changed for 2025–2026?', 'New CIT Law, VAT Law changes, the abolished business licence fee, and global minimum tax (QDMTT) for large groups — see our Insights for details.'],
    ],
  },
  'work-permits-immigration': {
    steps: [
      ['Eligibility check', 'Role, qualifications and experience mapped against Decree 219/2025 categories.'],
      ['Foreign-labour demand approval', 'Employer files the demand explanation before applying for the permit.'],
      ['Document set', 'Degree, experience letters, criminal record and health check — legalised and translated.'],
      ['Permit application', 'Work permit issued; then TRC for stays over the visa duration.'],
      ['Renewals & changes', 'Track expiry, employer changes and exemption cases.'],
    ],
    faqs: [
      ['Who needs a work permit?', 'Foreign nationals working in Vietnam for a Vietnamese entity — unless an exemption category applies (e.g., short business trips, certain intra-company cases).'],
      ['What changed under Decree 219/2025?', 'Experience and documentation rules were revised; some categories were simplified and new exemption cases added — see our Insights article for detail.'],
      ['How long is a work permit valid?', 'Up to 2 years, renewable. The TRC for residence follows the permit.'],
      ['Is a business visa enough to work?', 'No — a business visa or e-visa allows entry and meetings, not employment. Working without a permit risks fines and deportation.'],
    ],
  },
  'project-transaction-support': {
    steps: [
      ['Scope', 'Define the transaction: share purchase, asset deal, JV, merger filing or expansion project.'],
      ['Approvals', 'Map required approvals — share-purchase approval, competition notification, sector licences.'],
      ['Documents', 'Gather and legalise the document set from all parties.'],
      ['Execution', 'File, follow up with authorities and keep the transaction timetable on track.'],
      ['Close', 'Post-completion updates: ERC amendments, UBO changes, integration reporting.'],
    ],
    faqs: [
      ['Does buying shares in a Vietnamese company need approval?', 'For FDI into conditional sectors or where foreign ownership thresholds are crossed, a share-purchase approval from the investment authority is required before closing.'],
      ['When is a merger filing required?', 'When combined turnover, assets or market share cross the competition-law thresholds — we assess notification duty early.'],
      ['How long does an M&A approval take?', 'Share-purchase approvals run in weeks; merger filings can run longer depending on the phase. We build the approval lead time into the deal timetable.'],
      ['Can you support post-deal integration?', 'Yes — licence amendments, UBO updates, contract novation and compliance onboarding for the acquired entity.'],
    ],
  },
  'employer-of-record-vietnam': {
    steps: [
      ['Scope the team', 'Roles, headcount, duration and work locations.'],
      ['Engagement setup', 'Service agreement plus per-employee employment terms.'],
      ['Onboarding', 'Labour contracts, payroll registration, insurance enrolment.'],
      ['Monthly operation', 'Payroll runs, filings and a single consolidated invoice to you.'],
      ['Transfer or exit', 'Move staff to your entity later, or terminate per labour law.'],
    ],
    faqs: [
      ['Is employer of record legal in Vietnam?', 'The structure is delivered through licensed local employment partners — the arrangement keeps contracts, payroll and insurance compliant under Vietnamese law.'],
      ['How fast can someone start?', 'Once terms are agreed, onboarding typically takes days — contracts, registration and payroll enrolment are quick when documents are ready.'],
      ['Who manages the employee?', 'You direct day-to-day work; the employer of record carries the legal employer obligations.'],
      ['Can staff move to our own entity later?', 'Yes — a designed transition path transfers employment to your company when it is established.'],
    ],
  },
  'importer-of-record-vietnam': {
    steps: [
      ['Goods check', 'HS classification, duty and VAT estimate, and any conditional-goods licensing flagged before shipment.'],
      ['Arrangement', 'Importer-of-record terms agreed with the licensed local partner.'],
      ['Shipment & clearance', 'Declarations filed, duties and import VAT paid, goods released.'],
      ['Settlement', 'One consolidated settlement covering duties, taxes and service fees.'],
    ],
    faqs: [
      ['Can we import before our company is registered?', 'Yes — that is the main use case: goods move while incorporation is still in progress.'],
      ['Who owns the goods during import?', 'Commercial ownership stays with you under the arrangement; the importer of record is the customs-facing party.'],
      ['What about regulated or conditional goods?', 'They still need their product registrations — IOR does not bypass product rules. We flag these before shipment.'],
      ['Can we switch to our own import rights later?', 'Yes — once your entity holds the right business lines and licences, imports transfer to it.'],
    ],
  },
  'product-registration-vietnam': {
    steps: [
      ['Classification', 'Identify the governing ministry and regime for your product.'],
      ['Registrability check', 'Ingredients, claims and specs reviewed against the rules — some products are not registrable as-is.'],
      ['Dossier', 'Compile specifications, certificates, free-sale documents and Vietnamese labelling.'],
      ['Submission', 'Filed by the local registration holder; ministry review follows.'],
      ['Approval & maintenance', 'Certificate/notification issued; renewals and variations tracked.'],
    ],
    faqs: [
      ['Which ministry handles my product?', 'Cosmetics, food, supplements, medical devices and drugs sit with the Ministry of Health; chemicals and many industrial goods with the Ministry of Industry and Trade; others (telecoms, toys, etc.) have their own regimes.'],
      ['Can we register without a Vietnam entity?', 'The registration holder must be a locally established entity — we arrange a holder structure where you do not have one yet.'],
      ['How long does cosmetic notification take?', 'Typically weeks for a compliant dossier — far faster than drug or device registration.'],
      ['Do labels have to be in Vietnamese?', 'Yes — Vietnamese labelling is mandatory before regulated goods are sold, and we check it as part of the dossier.'],
    ],
  },
  'trademark-ip-vietnam': {
    steps: [
      ['Search', 'Availability check across classes for identical and similar marks.'],
      ['Strategy', 'Pick classes covering current and planned products/services.'],
      ['Filing', 'Application submitted to IP Vietnam — protection dates from filing.'],
      ['Examination', 'Formal then substantive examination; we respond to objections.'],
      ['Certificate & watch', '10-year protection on grant; ongoing watch for conflicting filings.'],
    ],
    faqs: [
      ['Why file before entering the market?', 'First-to-file means a later applicant — even a squatter — beats an earlier user. Filing before launch is the only safe order.'],
      ['How long does registration take?', 'Roughly 12–18 months for an uncontested application; rights are anchored to the filing date.'],
      ['Can a foreign company file directly?', 'Yes — through local agents. We coordinate the whole filing with qualified agents on your behalf.'],
      ['What if our mark is already taken in Vietnam?', 'Options include negotiation, invalidation for bad-faith registrations, or filing a modified mark — we assess which is realistic.'],
    ],
  },
};

const svcExtra = (slug, root) => {
  const x = SVC_EXTRA[slug]; if (!x) return '';
  const steps = x.steps.map(([t, d], i) => `      <div class="card-light"><div class="num">0${i + 1}</div><h3>${t}</h3><p>${d}</p></div>`).join('\n');
  const faqs = x.faqs.map(([q, a]) => `      <details class="faq-item"><summary>${q}</summary><p>${a}</p></details>`).join('\n');
  const others = Object.keys(SVC_EXTRA).filter(s => s !== slug).slice(0, 3)
    .map(s => `        <li><a href="${root}services/${s}/">${s.split('-').map(w => w[0].toUpperCase() + w.slice(1)).join(' ')}</a></li>`).join('\n');
  return `
<section class="section light">
  <div class="wrap">
    <div class="section-head"><h2>How it works</h2></div>
    <div class="grid">
${steps}
    </div>
  </div>
</section>
<section class="section alt">
  <div class="wrap">
    <div class="section-head"><h2>Frequently asked questions</h2></div>
    <div class="prose faq-list">
${faqs}
    </div>
  </div>
</section>
<section class="section">
  <div class="wrap">
    <div class="prose"><h2>Related services</h2>
      <ul>
${others}
      </ul>
    </div>
  </div>
</section>`;
};

/* ---- per-industry extras: FAQ + related reading ---- */
const IND_EXTRA = {
  'manufacturing-investors': {
    faqs: [
      ['Can a foreigner own 100% of a factory in Vietnam?', 'Yes — most manufacturing business lines are open to full foreign ownership. Conditional production categories may cap it or need ministry comment on the IRC; we check your specific product lines first.'],
      ['Industrial zone or standalone site?', 'Zones offer ready infrastructure and the SIP fast-track (IRC in ~15 working days with several appraisals waived); standalone gives flexibility at the cost of extra months of pre-approvals. Most foreign manufacturers choose a zone.'],
      ['What is the Special Investment Procedure?', 'Under the Law on Investment 2025, projects inside industrial/hi-tech/economic zones can skip investment-policy approval, technology appraisal, EIA, construction-permit and fire-safety appraisals — replaced by a compliance commitment with post-inspection.'],
      ['How much charter capital does a factory need?', 'No fixed statutory minimum for most manufacturing, but the amount must credibly fund the facility — authorities assess it. We advise on a defensible figure for your capacity plan.'],
      ['What environmental approvals does a factory need?', 'Depending on scale and zone status: environmental impact assessment, registration, or none under SIP. It is a critical-path item — we sequence it correctly.'],
      ['Can I export duty-free from Vietnam?', 'If your goods meet FTA rules of origin (e.g., EVFTA) or you hold EPE status, yes — but eligibility depends on your supply chain, not just the certificate. We verify before you commit.'],
    ],
    related: [
      ['industrial-zone-selection-vietnam', 'How to choose an industrial zone in Vietnam'],
      ['epe-status-vietnam-export-processing', 'EPE status and export processing enterprises'],
      ['environmental-approval-factory-vietnam', 'Environmental approval for factories (EIA)'],
      ['fire-safety-approval-factory-vietnam', 'Fire safety approval for factories'],
      ['machinery-import-tax-exemption-vietnam', 'Machinery import tax exemptions'],
      ['move-manufacturing-china-vietnam', 'Moving manufacturing from China to Vietnam'],
    ],
  },
};

const indExtra = (slug, root) => {
  const x = IND_EXTRA[slug]; if (!x) return '';
  const faqs = x.faqs.map(([q, a]) => `      <details class="faq-item"><summary>${q}</summary><p>${a}</p></details>`).join('\n');
  const rel = x.related.map(([s, t]) => `        <li><a href="${root}insights/${s}/">${t}</a></li>`).join('\n');
  return `
<section class="section alt">
  <div class="wrap">
    <div class="section-head"><h2>Frequently asked questions</h2></div>
    <div class="prose faq-list">
${faqs}
    </div>
  </div>
</section>
<section class="section">
  <div class="wrap">
    <div class="prose"><h2>Related insights</h2>
      <ul>
${rel}
      </ul>
    </div>
  </div>
</section>`;
};

const svcProject = proseSection(`
      <h2>Local coordination for bigger moves</h2>
      <p>Acquisitions, joint ventures, relocations and major expansions in Vietnam touch multiple authorities, counterparties and document chains at once. Our role is to be the single coordination point on the ground.</p>

      <h2>Typical engagements</h2>
      <ul>
        <li><strong>Share or asset acquisitions</strong> — coordinating diligence document collection, authority filings and completion mechanics</li>
        <li><strong>Joint venture formation</strong> — structuring discussions, partner coordination and the approval sequence</li>
        <li><strong>Factory and site moves</strong> — multi-authority updates across investment, tax, customs and labour registrations</li>
        <li><strong>Expansion projects</strong> — new business lines, new locations, capital increases</li>
      </ul>

      <h2>What we actually do</h2>
      <ul>
        <li>Build and run the document checklist — collection, notarisation, consular legalisation, translation</li>
        <li>Coordinate between your foreign counsel, local licensed professionals, authorities and counterparties</li>
        <li>Track the approval chain so one stalled filing does not silently hold up the whole deal</li>
        <li>Report progress in plain language on an agreed schedule</li>
      </ul>

      <div class="note">
        For transactions we work alongside your lawyers and, where Vietnamese licensed counsel is required, independent local firms we introduce — TTH Business keeps the whole matter moving, whatever professional signs which document.
      </div>`);

/* ---------------- insights pages ---------------- */

const articleCard = (href, h3, p) =>
  `      <a class="card" href="${href}/" style="display:block;color:inherit">
        <h3>${h3}</h3>
        <p>${p}</p>
      </a>`;

const art1 = proseSection(`
      <p><em>Practical guide — for general information, not legal advice for a specific matter.</em></p>
      <h2>The two certificates</h2>
      <p>Foreign investors register an investment project before registering the company. That produces two approvals in sequence:</p>
      <ul>
        <li><strong>Investment Registration Certificate (IRC):</strong> records the investor, the project, the location and the capital.</li>
        <li><strong>Enterprise Registration Certificate (ERC):</strong> creates the company — its name, charter, business lines and tax code.</li>
      </ul>
      <p>Some sectors add a third layer: sub-licences or conditions approvals after (or before) the ERC.</p>

      <h2>The decisions that control your timeline</h2>
      <ul>
        <li><strong>Business lines.</strong> Every activity is registered. Unconditional lines move fast; conditional ones add approvals and sometimes ownership caps.</li>
        <li><strong>Charter capital.</strong> Rarely a fixed statutory minimum — but it must credibly fund your stated plan, and it must actually be contributed after incorporation.</li>
        <li><strong>Address.</strong> FDI companies need a real registered address; virtual office arrangements are restricted.</li>
        <li><strong>Legal representative.</strong> At least one legal representative must reside in Vietnam. If yours will be foreign and offshore, plan a resident co-representative.</li>
      </ul>

      <h2>After the ERC: the operational checklist</h2>
      <ul>
        <li>Make the company seal and register its specimen</li>
        <li>Open the direct investment capital account (DICA) and operating accounts</li>
        <li>Initial tax registration, e-invoice registration, insurance registration</li>
        <li>Contribute the charter capital within the statutory deadline (90 days of the ERC)</li>
        <li>Apply for any sub-licences before actually trading in conditional lines</li>
      </ul>

      <h2>Realistic timeline</h2>
      <p>For a simple consulting or trading LLC with unconditional lines, expect roughly 4–8 weeks from a complete document set to an operating company. Conditional sectors, land-related projects or manufacturing add weeks or months. The longest pole is usually your own documents: overseas corporate papers need notarisation and consular legalisation before filing.</p>

      <div class="note">
        Planning a setup? <a href="../../contact/">Tell us your intended activity and timeline</a> — we will outline the approval path specific to your sector.
      </div>`);

const art2 = proseSection(`
      <p><em>Overview — route choice is fact-specific; this explains the trade-offs.</em></p>
      <h2>The realistic options</h2>
      <ul>
        <li><strong>Cross-border sale.</strong> No local presence. You invoice from home, your customer imports. Zero setup cost; but you cannot hire, sign local leases easily, or collect payment in Vietnam conveniently.</li>
        <li><strong>Distributor / commercial agent.</strong> A Vietnamese partner sells for you under contract. Fastest market access with the least control — the partner owns the customer relationship.</li>
        <li><strong>Representative office.</strong> A licensed presence that can research, liaise and promote — but cannot sell, invoice or sign contracts with customers.</li>
        <li><strong>Wholly foreign-owned company.</strong> Full capability: hire, contract, invoice, hold assets. Takes the longest to create and carries full compliance obligations.</li>
        <li><strong>Joint venture.</strong> A local partner's licence, network or assets plus your capital. Faster sector access; success depends on partner selection and the JV agreement.</li>
        <li><strong>M&amp;A entry.</strong> Acquire an existing Vietnamese company — its licences, staff and sometimes its problems. Speed bought with due diligence.</li>
      </ul>

      <h2>How to think about the choice</h2>
      <ul>
        <li><strong>Sector first.</strong> If foreign ownership is capped in your line, a JV or nominee-free partnership may be the only legal route.</li>
        <li><strong>Revenue model second.</strong> Need to invoice Vietnamese customers in VND? You need an entity or a distributor.</li>
        <li><strong>Commitment third.</strong> Representative offices and distributors are easy to exit; a company is not.</li>
      </ul>

      <div class="note">
        Not sure which fits? <a href="../../contact/">Describe your model</a> and we will compare the routes honestly for your case.
      </div>`);

const art3 = proseSection(`
      <p><em>Practical guide — immigration rules change; confirm current requirements before filing.</em></p>
      <h2>Who needs what</h2>
      <p>A foreign national working in Vietnam needs a <strong>work permit</strong> unless an exemption applies, and typically a <strong>temporary residence card (TRC)</strong> for stays beyond short trips. A business visa alone does not authorise employment.</p>

      <h2>Work permit essentials</h2>
      <ul>
        <li>Sponsored by the Vietnamese entity you will work for</li>
        <li>Position must be one Vietnam reserves for foreign workers (manager, executive, expert, technical worker)</li>
        <li>Core documents: qualifications and experience evidence, health check, criminal record from home country, passport</li>
        <li>Foreign documents must be consular-legalised and translated — the most common cause of delay</li>
        <li>Validity up to two years; renewable</li>
      </ul>

      <h2>Common exemption routes</h2>
      <ul>
        <li>LLC members/owners contributing charter capital of VND 3 billion or more</li>
        <li>JSC chairpersons and board members meeting the capital condition</li>
        <li>Intra-company transferees in services sectors committed under Vietnam's WTO schedule, after one year employed abroad</li>
        <li>Certain short-term and specialised assignments</li>
      </ul>
      <p>Even exempt workers need written confirmation of exemption from the labour authority.</p>

      <h2>The TRC</h2>
      <ul>
        <li>Issued by immigration, tied to the sponsoring entity and position</li>
        <li>Usually aligned with work permit validity (up to two years, sometimes longer)</li>
        <li>Spouses and children can receive dependent TRCs</li>
      </ul>

      <div class="note">
        Recruiting a foreigner into Vietnam? <a href="../../contact/">Ask us for an eligibility check</a> before the offer is signed — it is cheaper than fixing a refusal.
      </div>`);

const art4 = proseSection(`
      <p><em>General information — rates and rules change; confirm current figures with your accountant.</em></p>
      <h2>The four taxes that matter most</h2>
      <ul>
        <li><strong>Corporate income tax — 20% standard.</strong> Quarterly advance payments (rule of thumb: cumulative advances should reach at least 80% of the year's final liability by Q4) and annual finalisation within roughly three months of year-end.</li>
        <li><strong>VAT — 10% standard.</strong> Most goods and services; reduced or exempt categories exist. Filing is monthly or quarterly depending on prior-year revenue.</li>
        <li><strong>PIT — progressive to 35%.</strong> Residents are taxed on worldwide income; non-residents at a flat 20% on Vietnam-source income. Employers withhold monthly.</li>
        <li><strong>Foreign contractor tax.</strong> Withholding (VAT + CIT components) applied when Vietnamese entities pay foreign suppliers for services used in Vietnam — often missed on software, consulting and intercompany charges.</li>
      </ul>

      <h2>The obligations companies forget</h2>
      <ul>
        <li><strong>Annual audit.</strong> FDI enterprises must have annual financial statements audited by a Vietnamese audit firm.</li>
        <li><strong>Business licence tax.</strong> A small annual fee based on charter capital, due each January.</li>
        <li><strong>Transfer pricing.</strong> Related-party transactions trigger declaration and documentation duties — plan before the first intercompany invoice, not after.</li>
      </ul>

      <div class="note">
        We coordinate accounting and audit firms and explain the filings in plain language. <a href="../../contact/">Contact us</a> to set up your tax coordination.
      </div>`);

const art5 = proseSection(`
      <p><em>A working map of recurring obligations — specifics vary by entity and sector.</em></p>
      <h2>Monthly / quarterly</h2>
      <ul>
        <li>VAT and PIT declarations (monthly or quarterly by revenue size)</li>
        <li>CIT quarterly advance payments</li>
        <li>Quarterly investment project implementation report to the investment authority</li>
        <li>Invoice and bookkeeping obligations, payroll and insurance contributions</li>
      </ul>

      <h2>Annually</h2>
      <ul>
        <li>Audited financial statements by a licensed audit firm</li>
        <li>Annual CIT finalisation and PIT finalisation</li>
        <li>Annual investment activity report to the investment registration authority</li>
        <li>Statistical reports as required by the statistics office</li>
        <li>Business licence (gate) tax in January</li>
      </ul>

      <h2>Event-driven</h2>
      <ul>
        <li>Charter capital must be fully contributed within 90 days of the ERC — and reported</li>
        <li>Any change to registered particulars — representative, address, members, capital, business lines — must be notified or approved, usually within about 10 days of the change</li>
        <li>Foreign employee changes trigger work permit and labour filings</li>
      </ul>

      <div class="note">
        We maintain a compliance calendar per client entity so each of these is tracked, owned and filed on time. <a href="../../contact/">Ask us to build yours.</a>
      </div>`);

const art6 = proseSection(`
      <p><em>Commonly missed mechanics — worth reading before your ERC is even issued.</em></p>
      <h2>Charter capital: the 90-day rule</h2>
      <p>When you register a Vietnamese LLC, you declare charter capital — the equity the members commit to contribute. The deadline most new investors miss: <strong>it must be fully contributed within 90 days of the Enterprise Registration Certificate being issued</strong>, and contributed <em>through the capital account</em>, not just spent on the company.</p>
      <p>Missing it is not automatically fatal, but it can delay filings, complicate bank reporting and create problems at audit or when you later change registration particulars.</p>

      <h2>The accounts a foreign-invested company needs</h2>
      <ul>
        <li><strong>DICA — direct investment capital account.</strong> The account through which capital contributions and later investment-related flows (profit repatriation, loans) must pass. In VND or foreign currency as registered.</li>
        <li><strong>Operating account(s).</strong> For ordinary receipts and payments — revenue, salaries, suppliers.</li>
      </ul>
      <p>Routing investment money through the wrong account is a classic, avoidable mistake.</p>

      <h2>How much capital to declare</h2>
      <p>Most business lines have no statutory minimum. Authorities instead judge whether declared capital credibly funds the plan — an unrealistically low figure invites questions; an inflated one commits you to contributing it. We advise sizing it to your first 12–18 months of actual funding needs.</p>

      <div class="note">
        Setting up? We coordinate bank account opening and the capital contribution sequence so the paper trail is clean. <a href="../../contact/">Get in touch.</a>
      </div>`);

/* ---------------- industries pages ---------------- */

const industriesIndex = `
<section class="section alt">
  <div class="wrap">
    <div class="grid two">
      <a class="card" href="manufacturing-investors/" style="display:block;color:inherit">
        <h3>Manufacturing Investors</h3>
        <p>Site selection, industrial zones, factory licensing and the post-investment compliance a plant in Vietnam actually carries.</p>
      </a>
      <a class="card" href="technology-companies/" style="display:block;color:inherit">
        <h3>Technology Companies</h3>
        <p>Entity setup for software, IT services and digital businesses — plus hiring, data and contractor-tax points specific to tech.</p>
      </a>
      <a class="card" href="trading-distribution/" style="display:block;color:inherit">
        <h3>Trading &amp; Distribution</h3>
        <p>Import, wholesale and retail rights for foreign companies — what trading licences allow and what they do not.</p>
      </a>
      <a class="card" href="education-services/" style="display:block;color:inherit">
        <h3>Education &amp; Training Providers</h3>
        <p>Foreign-capital education institutions: the approval layers, the licensing authority and the operational conditions.</p>
      </a>
    </div>
  </div>
</section>`;

const indManufacturing = proseSection(`
      <h2>Why foreign manufacturers set up in Vietnam</h2>
      <p>Vietnam ranks among the top manufacturing destinations in Asia — the case rests on three structural factors that directly affect plant economics.</p>

      <h3>Free trade agreements that benefit manufacturers</h3>
      <p>Vietnam holds more than a dozen active free trade agreements, making it one of the most trade-connected manufacturing bases in the region. FTAs reduce or eliminate tariffs on goods traded with partner countries — lowering both the cost of exporting finished goods and importing raw materials. The three most relevant for foreign manufacturers:</p>
      <ul>
        <li><strong>EU-Vietnam Free Trade Agreement (EVFTA)</strong> — preferential access to one of the world's largest consumer markets; most industrial goods now enter the EU duty-free</li>
        <li><strong>UK-Vietnam Free Trade Agreement (UKVFTA)</strong> — carries the EU-framework benefits to the British market</li>
        <li><strong>CPTPP</strong> — connects Vietnam to Japan, Canada, Australia and other major economies</li>
      </ul>
      <p>One condition before counting on these benefits: your goods must meet the agreement's rules of origin. Under the EVFTA, for example, garments must use fabric woven in Vietnam or a qualifying partner country to claim zero duty. Your supply chain — not the certificate alone — determines eligibility. We check this before you commit to a sourcing model.</p>

      <h3>A streamlined investment framework</h3>
      <p>The Law on Investment 2025, effective from March 2026, brought two changes that matter to manufacturers:</p>
      <ul>
        <li><strong>ERC-first sequencing.</strong> You can now establish the company (Enterprise Registration Certificate) before the Investment Registration Certificate — incorporating, signing leases and opening bank accounts while the IRC runs in parallel, provided it is obtained within 12 months of the ERC.</li>
        <li><strong>Special Investment Procedure (SIP) for zone projects.</strong> Projects inside industrial parks, export processing zones, hi-tech zones and economic-zone functional areas can use a simplified route: the zone Management Board issues the IRC within about 15 working days, and the project is exempt from investment-policy approval, technology appraisal, environmental impact assessment, detailed planning, construction-permit and fire-safety appraisals — replaced by a compliance commitment subject to post-inspection.</li>
      </ul>
      <p>The SIP is the single biggest practical argument for locating inside a designated zone: outside one, the equivalent pre-approvals typically add months to the project.</p>

      <h3>Labour costs and workforce</h3>
      <p>Vietnamese manufacturing labour runs at roughly half of China's cost per hour, with wages growing at high single digits annually — still a durable advantage. Where you locate within Vietnam matters as much as the headline rate:</p>
      <ul>
        <li><strong>The North</strong> — Hanoi, Hai Phong and Bac Ninh form the electronics and high-tech heartland; decades of anchor investors have produced a workforce suited to precision assembly and component production</li>
        <li><strong>The South</strong> — Ho Chi Minh City, Binh Duong and Dong Nai hold the country's largest concentration of industrial zones and the most diverse base: garments, footwear, furniture, food processing and consumer goods, supported by mature supplier networks and port connectivity</li>
        <li><strong>Central Vietnam</strong> — Da Nang and Quang Nam offer lower costs and improving infrastructure for lighter manufacturing and processing</li>
      </ul>

      <h2>Choosing the structure: LLC or JSC</h2>
      <p>Foreign manufacturers use one of two entity types — both allow 100% foreign ownership in most manufacturing sectors.</p>
      <table class="spec-table">
        <tr><td>Feature</td><td>LLC</td><td>JSC</td></tr>
        <tr><td>Members</td><td>1 (single-member) or 2–50</td><td>Minimum 3 founding shareholders</td></tr>
        <tr><td>Foreign ownership</td><td>Up to 100% in most sectors</td><td>Up to 100% in most sectors</td></tr>
        <tr><td>Shares</td><td>No formal shares — capital contributions</td><td>Formal shares, multiple classes possible</td></tr>
        <tr><td>Public listing</td><td>Not eligible</td><td>Eligible</td></tr>
        <tr><td>Typical use</td><td>Most foreign factories</td><td>Large multi-investor facilities, listing plans</td></tr>
      </table>
      <p>The LLC is the standard choice — most foreign manufacturing in Vietnam, from electronics to garments, runs on it. A JSC suits large facilities with several investors or a public-listing horizon. Whichever you choose, register charter capital that credibly funds a manufacturing operation — authorities assess it.</p>

      <h2>The approval chain, in order</h2>
      <p>Manufacturing combines the normal FDI approvals with land, construction and environmental layers. Done in the right order it is predictable; out of order it stalls for months:</p>
      <ul>
        <li><strong>Site selection</strong> — industrial zone or standalone plot; this choice shapes your whole approval path, utilities and incentives</li>
        <li><strong>Company setup</strong> — ERC, then IRC (or the SIP route inside a zone), with manufacturing business lines drafted correctly</li>
        <li><strong>Environmental procedures</strong> — impact assessment or registration depending on scale and zone status</li>
        <li><strong>Construction and fire safety</strong> — building permits and fire-prevention design approval run on separate tracks</li>
        <li><strong>Equipment and customs</strong> — machinery import (often duty-exempt for encouraged projects), customs registration, utilities</li>
        <li><strong>Operation</strong> — sector licences, first compliance filings, labour registrations</li>
      </ul>

      <h2>What shapes your cost and timeline</h2>
      <ul>
        <li><strong>Zone vs standalone.</strong> Zones offer ready infrastructure and the SIP shortcut; standalone sites offer flexibility at the cost of longer approvals.</li>
        <li><strong>EPE status.</strong> Export processing enterprises inside a zone get customs and VAT advantages on inputs — worth structuring for if most output is exported.</li>
        <li><strong>Environmental track.</strong> The EIA/registration requirement depends on production type and scale — it sets part of the critical path.</li>
        <li><strong>Incentives.</strong> Hi-tech and encouraged manufacturing can attract CIT holidays and reduced rates, import-duty relief on machinery, and land-rent reductions — incentives attach to what you make and where.</li>
        <li><strong>Labour catchment.</strong> Zone dormitory capacity, commuting radius and competing employers determine how fast you can staff the line.</li>
      </ul>

      <h2>Where we help</h2>
      <ul>
        <li>Zone and site comparison — incentives, logistics, labour catchment</li>
        <li>IRC/ERC applications with manufacturing business lines drafted correctly</li>
        <li>Coordination of environmental, construction, fire-safety and customs steps with the responsible local parties</li>
        <li>Ongoing compliance once the plant is running</li>
      </ul>`);

const indTech = proseSection(`
      <h2>Tech companies entering Vietnam</h2>
      <p>Software and IT-services businesses usually enter Vietnam for two reasons: selling into the market, or building a development/engineering team. The setup differs between the two — and so do the traps.</p>

      <h2>Common structures</h2>
      <ul>
        <li><strong>Dev-center subsidiary.</strong> An LLC employing engineers serving the group abroad — intra-company services are the typical model.</li>
        <li><strong>Trading-facing subsidiary.</strong> An LLC selling software/IT services to Vietnamese customers under local contracts.</li>
        <li><strong>Contracting without an entity.</strong> Foreign tech firms can sometimes serve Vietnam clients cross-border — but foreign contractor tax and permanent-establishment risk need checking first.</li>
      </ul>

      <h2>Tech-specific points</h2>
      <ul>
        <li><strong>Business lines.</strong> Software production and IT services are registered activities; some digital products touch conditional areas (e.g., certain online services).</li>
        <li><strong>Foreign contractor tax.</strong> Overseas vendors billing Vietnam entities attract FCT — apply it correctly to SaaS and cloud spend.</li>
        <li><strong>Data rules.</strong> Handling personal data of users in Vietnam triggers protection obligations; transfers abroad need care.</li>
        <li><strong>Transfer pricing.</strong> Dev-center cost-plus arrangements create related-party documentation duties from day one.</li>
        <li><strong>Work permits.</strong> Foreign tech hires qualify under expert/technical categories, but documents still lead the timeline.</li>
      </ul>

      <div class="note">
        Building a Vietnam dev team or selling into the market? <a href="../../contact/">Tell us your model</a> — we will outline the structure and the tax points.
      </div>`);

const indTrading = proseSection(`
      <h2>Trading rights for foreign companies</h2>
      <p>Vietnam treats trading as a licensed activity for foreign-invested companies. Owning a company is not the same as having the right to import, distribute, wholesale or retail — those rights are added through specific registrations and, for retail, a separate licence.</p>

      <h2>What the layers look like</h2>
      <ul>
        <li><strong>Export/import rights</strong> — relatively straightforward registration alongside the business lines</li>
        <li><strong>Distribution rights</strong> — wholesale and commission agency rights have their own registration layer</li>
        <li><strong>Retail</strong> — a separate trading licence per outlet, with an economic-needs test in many cases</li>
        <li><strong>Conditional goods</strong> — certain product categories (e.g., food, medical, chemicals, telecoms equipment) carry sector conditions on top</li>
      </ul>

      <h2>Common models we support</h2>
      <ul>
        <li>Import-plus-distribution subsidiary for international brands</li>
        <li>Sourcing entity buying Vietnamese goods for export</li>
        <li>E-commerce and marketplace structures</li>
        <li>Logistics and warehousing coordination alongside trading rights</li>
      </ul>

      <div class="note">
        The right licence stack depends on your goods and channels. <a href="../../contact/">Tell us what you sell</a> and we will map the registrations needed.
      </div>`);

const indEducation = proseSection(`
      <h2>Foreign investment in Vietnamese education</h2>
      <p>Education is a conditional sector in Vietnam — open to foreign investors, but through a defined institutional framework with approval layers above the normal company-registration path.</p>

      <h2>What the framework involves</h2>
      <ul>
        <li>A foreign-invested education institution requires its own establishment approval in addition to investment and enterprise registration</li>
        <li>Capital, facilities and programme conditions apply — minimum investment levels and capacity requirements exist for most institution types</li>
        <li>Different rules cover kindergartens, schools, universities and short-course training centres — the category decides the licensing authority and conditions</li>
        <li>Foreign teacher recruitment brings its own qualification and permit requirements</li>
      </ul>

      <h2>How projects typically proceed</h2>
      <ul>
        <li>Feasibility and category selection — what type of institution you are licensed to run</li>
        <li>Investment approval at the required government level</li>
        <li>Company and institutional registration in sequence</li>
        <li>Facility, curriculum and staffing approvals before opening</li>
        <li>Ongoing education-authority compliance once operating</li>
      </ul>

      <div class="note">
        Education projects have more approval layers than most sectors — sequencing matters. <a href="../../contact/">Talk to us early</a> so the plan is built around the real order of approvals.
      </div>`);

/* ---------------- privacy page ---------------- */

const privacyBody = `
<section class="section alt">
  <div class="wrap">
    <div class="prose">
      <h2>What we collect</h2>
      <p>The only personal data we receive is what you choose to send us — through the enquiry form on our contact page (your name, company, email, phone number and message), or directly by email, phone or WhatsApp. This website does not use analytics trackers or advertising cookies.</p>
      <p>Form submissions are processed by Web3Forms, a third-party form-handling service, which delivers your message to us by email.</p>

      <h2>How we use it</h2>
      <ul>
        <li>To respond to your enquiry and advise on your matter</li>
        <li>To perform any engagement you retain us for</li>
        <li>To meet obligations required by Vietnamese law where applicable</li>
      </ul>
      <p>We do not sell, rent or share your personal data with third parties for marketing.</p>

      <h2>How long we keep it</h2>
      <p>Enquiry correspondence that does not lead to an engagement is not retained longer than needed for reasonable follow-up. Matter files are kept for the engagement and any period required by law or professional practice.</p>

      <h2>Your rights</h2>
      <p>You may ask us at any time what personal data we hold about you, request correction, or request deletion where we are not required to keep it. Write to <a href="mailto:tthservices.info@gmail.com">tthservices.info@gmail.com</a>.</p>

      <div class="note">
        Questions about this notice? Contact us at <a href="mailto:tthservices.info@gmail.com">tthservices.info@gmail.com</a>.
      </div>
    </div>
  </div>
</section>`;

/* ---------------- insights articles (batch 2) ---------------- */

const art7 = proseSection(`
      <p><em>Practical guide — requirements vary by project and location.</em></p>
      <h2>Before you commit to a site</h2>
      <ul>
        <li>Confirm your products' business lines and any production conditions</li>
        <li>Compare industrial zones on land cost, utilities, logistics and labour supply</li>
        <li>Check the zone's remaining lease term and master plan status</li>
        <li>Estimate the full approval timeline — environmental and construction steps dominate it</li>
      </ul>

      <h2>The approval track</h2>
      <ul>
        <li>Land/sublease arrangement with the industrial zone</li>
        <li>IRC and ERC for the manufacturing company</li>
        <li>Environmental procedures scaled to the project's size and sector</li>
        <li>Construction permit and fire-prevention design approval</li>
        <li>Fit-out, machinery import and customs registration</li>
        <li>Operational licences and commencement of compliance reporting</li>
      </ul>

      <h2>What catches investors out</h2>
      <ul>
        <li>Signing a land commitment before confirming the zone can host your production category</li>
        <li>Underestimating environmental procedures for the specific product line</li>
        <li>Importing machinery before the customs and tax registrations exist</li>
        <li>Treating fire-safety approval as an afterthought — it gates operation</li>
      </ul>

      <div class="note">
        Evaluating factory setup? <a href="../../contact/">Send us the product and target region</a> — we will outline the approval sequence.
      </div>`);

const art8 = proseSection(`
      <p><em>Common comparison — the right answer depends on what you need the entity to do.</em></p>
      <h2>What a representative office is</h2>
      <p>A representative office is a registered presence that exists to liaise, research and promote its parent company. It is not a separate legal entity and — the decisive point — <strong>it cannot conduct business</strong>: no selling, no invoicing, no customer contracts, no profit-making activities.</p>

      <h2>What it can and cannot do</h2>
      <ul>
        <li><strong>Can:</strong> hire staff (through permitted arrangements), lease an office, research the market, coordinate with partners, promote the parent brand.</li>
        <li><strong>Cannot:</strong> sign sales contracts, issue invoices, earn revenue, or act for the parent in commercial transactions.</li>
      </ul>

      <h2>When it makes sense</h2>
      <ul>
        <li>Exploring Vietnam before committing capital</li>
        <li>Managing distributors or suppliers without selling directly</li>
        <li>A lightweight presence while the parent builds the business case for a full company</li>
      </ul>

      <h2>When to skip straight to a company</h2>
      <ul>
        <li>You will invoice Vietnamese customers — you need the LLC</li>
        <li>You want to hire engineers or staff producing deliverable work — grey territory for a rep office</li>
        <li>The parent expects the Vietnam operation to sign contracts of any commercial kind</li>
      </ul>

      <div class="note">
        Choosing between the two? <a href="../../contact/">Tell us what the Vietnam office will actually do</a> — the honest answer is usually quick.
      </div>`);

const art9 = proseSection(`
      <p><em>Employment basics — thresholds and rates change; verify current figures.</em></p>
      <h2>Labour contracts</h2>
      <p>Vietnam recognises definite-term and indefinite-term labour contracts. A definite-term contract can be renewed once before the employment converts to indefinite status — plan headcount commitments with that in mind. Contracts must cover the prescribed contents; foreign-employee contracts additionally interact with work permit terms.</p>

      <h2>The insurance trio</h2>
      <ul>
        <li><strong>Social insurance</strong> — retirement, sickness, maternity and occupational coverage; mandatory for employees under contract</li>
        <li><strong>Health insurance</strong> — mandatory alongside social insurance</li>
        <li><strong>Unemployment insurance</strong> — applies to employees on definite-term and indefinite contracts</li>
      </ul>
      <p>Contributions are shared between employer and employee and calculated on the insurance-declared salary — which is not always identical to the gross salary.</p>

      <h2>Payroll and PIT</h2>
      <ul>
        <li>Employers withhold and declare PIT monthly or quarterly</li>
        <li>Annual PIT finalisation applies to the workforce</li>
        <li>Foreign employees' tax residency status changes the calculation — 183 days is the basic line, but registration matters too</li>
      </ul>

      <h2>Obligations employers forget</h2>
      <ul>
        <li>Internal labour regulations once the workforce reaches ten employees</li>
        <li>Periodic labour reports to the labour authority</li>
        <li>Occupational safety training records</li>
      </ul>

      <div class="note">
        Building a Vietnam team? <a href="../../contact/">Ask about HR and immigration support</a> — we coordinate the setup so payroll and permits stay consistent.
      </div>`);

const art10 = proseSection(`
      <p><em>For investors buying into, or buying out, a Vietnamese business.</em></p>
      <h2>What due diligence is really for</h2>
      <p>In Vietnam, the purpose of diligence is not just to value the target — it is to find out whether the company you are buying is the company you think it is. Registration particulars, licences, land rights and liabilities all need checking against reality.</p>

      <h2>What to check</h2>
      <ul>
        <li><strong>Registration chain.</strong> IRC/ERC history, amendment records, actual business lines versus what is registered, charter capital actually contributed.</li>
        <li><strong>Licences.</strong> Every sector licence the business relies on — valid, in the right entity name, transferable or not.</li>
        <li><strong>Land and premises.</strong> Land-use-right certificates, lease terms, sublease rights in industrial zones.</li>
        <li><strong>Labour.</strong> Contracts, insurance arrears, foreign-worker permits.</li>
        <li><strong>Tax.</strong> Filing history, open inspections, exposure on transfer pricing and foreign contractor tax.</li>
        <li><strong>Contracts and litigation.</strong> Key customer/supplier terms, disputes, pledges and security interests.</li>
      </ul>

      <h2>Deal mechanics that matter</h2>
      <ul>
        <li>Share purchases by foreign investors can themselves need approval — particularly where the target holds land or operates in a conditional sector</li>
        <li>Ownership caps may apply after acquisition, not just at setup</li>
        <li>Completion typically involves registration changes at investment and enterprise level</li>
      </ul>

      <div class="note">
        We coordinate diligence document collection, local checks and the approval sequence for acquisitions. <a href="../../contact/">Outline the target and we will explain the process.</a>
      </div>`);

const art11 = proseSection(`
      <p><em>Incentives change by year and location — treat this as orientation, not a quotation.</em></p>
      <h2>What kinds of incentives exist</h2>
      <ul>
        <li><strong>CIT preferences</strong> — reduced rates and holiday periods for encouraged sectors, locations and large projects</li>
        <li><strong>Land-related preferences</strong> — rent reductions or exemptions in encouraged locations and zones</li>
        <li><strong>Import duty relief</strong> — exemptions on goods imported to form fixed assets, and on certain inputs in encouraged projects</li>
        <li><strong>Zone-level advantages</strong> — industrial, economic and high-tech zones bundle infrastructure and administrative streamlining</li>
      </ul>

      <h2>Who actually qualifies</h2>
      <p>Incentives attach to <em>what you do and where</em>, not simply to being foreign. Encouraged sectors (e.g., high-tech, supporting industry, R&amp;D, education, healthcare, certain manufacturing) and disadvantaged locations receive the strongest treatment. The same project can qualify differently in a different district.</p>

      <h2>Practical cautions</h2>
      <ul>
        <li>Incentives are often self-assessed against conditions — if the conditions are later judged unmet, back taxes and interest follow</li>
        <li>Some reliefs require registration or certification, not just eligibility</li>
        <li>Headline rates in marketing material are rarely the effective outcome — model the real cash effect</li>
      </ul>

      <div class="note">
        We can screen your project's likely incentive position as part of market-entry advisory. <a href="../../contact/">Contact us</a> with the sector and location.
      </div>`);

const art12 = proseSection(`
      <p><em>Structuring notes — JV terms are deal-specific; this covers the recurring issues.</em></p>
      <h2>Why JVs happen in Vietnam</h2>
      <ul>
        <li>The sector caps foreign ownership — a Vietnamese partner is mandatory</li>
        <li>The partner brings licences, land, customers or distribution you cannot easily build</li>
        <li>Risk-sharing on a market you are still learning</li>
      </ul>

      <h2>The questions that decide whether it works</h2>
      <ul>
        <li><strong>Control.</strong> Vietnam reserves some decisions to defined voting thresholds — understand what your percentage actually controls, not just what it owns.</li>
        <li><strong>Contributions.</strong> Capital, assets, land-use rights and IP each contribute differently — and are valued differently.</li>
        <li><strong>Exit.</strong> Deadlock resolution, buy-out mechanics and transfer restrictions decide whether you can ever leave.</li>
        <li><strong>Compliance.</strong> Who controls seals, bank accounts and filings day to day — control of the paperwork is control of the company.</li>
      </ul>

      <h2>Formation notes</h2>
      <ul>
        <li>A JV is usually an LLC or JSC owned jointly — formed through the normal IRC/ERC path, with the JV agreement as the foundation</li>
        <li>Partner diligence matters as much as partner chemistry — verify licences, litigation, finances and beneficial owners before the agreement</li>
      </ul>

      <div class="note">
        Negotiating a JV? We coordinate local checks and the approval sequence alongside your counsel. <a href="../../contact/">Get in touch.</a>
      </div>`);

const art13 = proseSection(`
      <p><em>Document logistics — the step that silently decides your filing timeline.</em></p>
      <h2>Why foreign documents need work</h2>
      <p>Vietnamese authorities will not accept overseas corporate and personal documents as-is. Before a Vietnamese filing can rely on them, foreign documents typically need a chain of authentication — and then certified translation into Vietnamese.</p>

      <h2>The usual chain</h2>
      <ul>
        <li><strong>Notarisation</strong> in the country of issue</li>
        <li><strong>Apostille or consular legalisation</strong> — apostille where the issuing country and Vietnam's treaty position allows it; otherwise legalisation via the foreign ministry and the Vietnamese embassy</li>
        <li><strong>Certified translation</strong> into Vietnamese for submission</li>
      </ul>

      <h2>What to legalise</h2>
      <ul>
        <li>Investor-side corporate documents: incorporation certificates, registers, authorisations</li>
        <li>Financial-capacity evidence for the investment project</li>
        <li>Personal documents for work permits: degrees, experience letters, criminal records, marriage/birth certificates for dependents</li>
      </ul>

      <h2>Practical advice</h2>
      <ul>
        <li>Start legalisation in the home country early — it is regularly the longest lead time in a setup</li>
        <li>Check validity windows: some documents (criminal records, health checks) expire quickly for filing purposes</li>
        <li>Use translators whose certification the receiving authority accepts — a rejected translation resets the clock</li>
      </ul>

      <div class="note">
        We coordinate the document chain end to end — legalisation, translation and filing. <a href="../../contact/">Send us your document list</a> for a sequence and timeline.
      </div>`);

const art14 = proseSection(`
      <p><em>Reporting duty — applies to most Vietnamese companies, including yours.</em></p>
      <h2>What the obligation is</h2>
      <p>Vietnam requires companies to identify and report their beneficial owners — the real individuals who ultimately own or control the entity — to the business registration authority. For foreign-invested companies with layered offshore structures, this means tracing ownership down to natural persons.</p>

      <h2>Who counts as a beneficial owner</h2>
      <ul>
        <li>Individuals with a qualifying share of ownership or voting rights (the regime uses a threshold concept)</li>
        <li>Individuals who control the company by other means — appointment power, agreements, dominance over decisions</li>
        <li>Where no individual qualifies, the senior managing official concept fills the gap</li>
      </ul>

      <h2>What to file and when</h2>
      <ul>
        <li>Beneficial-owner information accompanies enterprise registration and must be kept current — changes are reported within the prescribed period</li>
        <li>The company's own register of beneficial owners must also be maintained at the office</li>
      </ul>

      <h2>Why it matters for foreign structures</h2>
      <ul>
        <li>Nominee layers must be untangled to real persons — a holding company name is not an answer</li>
        <li>Groups should map the chain to individuals before filing season, not during it</li>
        <li>Penalties exist for missing or false declarations</li>
      </ul>

      <div class="note">
        Need your ownership chain mapped for filing? <a href="../../contact/">Send us your structure chart</a> — we will identify what must be declared.
      </div>`);

const art15 = proseSection(`
      <p><em>Setup guide for the lightest legal presence a foreign company can hold in Vietnam.</em></p>
      <h2>What a rep office is for</h2>
      <p>A representative office lets a foreign company keep boots on the ground without creating a taxable trading entity. It exists to liaise, research the market and promote the parent — and it stops there.</p>

      <h2>Conditions and registration</h2>
      <ul>
        <li>The parent company must generally have operated for a minimum period before applying</li>
        <li>Registration is with the provincial industry-and-trade authority, producing a rep office licence with a defined term</li>
        <li>A chief representative is appointed; the office registers a seal, tax code and address like a company</li>
      </ul>

      <h2>Running a rep office</h2>
      <ul>
        <li>Funded entirely by the parent — it earns nothing locally</li>
        <li>Employs staff, which triggers labour registration, insurance and PIT duties even without revenue</li>
        <li>Reports periodically on its activities and must renew its licence to continue</li>
      </ul>

      <h2>Upgrade path</h2>
      <p>Many investors run a rep office for 6–18 months, then incorporate an LLC once the business case is proven. The rep office does not "convert" — the company is formed separately and the office is wound down or kept for liaison alongside it.</p>

      <div class="note">
        Considering a rep office as your first step? <a href="../../contact/">Tell us the parent's home country and purpose</a> — we will confirm eligibility and the filing path.
      </div>`);

const art16 = proseSection(`
      <p><em>Leasing notes — Vietnam office and industrial leases have their own traps.</em></p>
      <h2>Before you sign</h2>
      <ul>
        <li><strong>Use rights.</strong> Confirm the permitted use covers your registered business lines — some buildings restrict FDI or manufacturing tenants.</li>
        <li><strong>Registration.</strong> Your registered address is the lease address; a bad address means filing problems later.</li>
        <li><strong>Term and renewal.</strong> Match the lease term to your investment horizon; Vietnamese leases commonly run 3–5 years for offices and longer for factories.</li>
      </ul>

      <h2>Clauses to review hard</h2>
      <ul>
        <li><strong>Deposit and reinstatement.</strong> Deposits of several months are normal — check what triggers forfeiture and what condition you must restore.</li>
        <li><strong>Early exit.</strong> Break rights and notice periods differ widely; subletting often needs landlord consent.</li>
        <li><strong>Escalation.</strong> Rent review formulas and service-charge caps decide your real cost in year three.</li>
        <li><strong>Fit-out approvals.</strong> Construction sign-off and fire-safety responsibility for your own works.</li>
        <li><strong>Landlord title.</strong> Verify the lessor actually holds the right to lease — sublease chains without head-lease consent are a real risk.</li>
      </ul>

      <div class="note">
        Signing a lease for a Vietnam office or site? <a href="../../contact/">Have it reviewed first</a> — we coordinate lease review with licensed local counsel.
      </div>`);

/* ---------------- article registry ---------------- */

const { EXTRA_ARTICLES } = require('./articles-content.js');
const PAGE_EXTRAS = require('./content/page-extras.js');

const CATS = {
  'fdi-market-entry': 'FDI & Market Entry',
  'company-setup': 'Company Setup & Corporate',
  'tax-accounting': 'Tax & Accounting',
  'labour-immigration': 'Labour & Immigration',
  'manufacturing': 'Manufacturing & Industrial',
  'trade-customs': 'Trade & Customs',
  'data-technology': 'Data & Technology',
  'ma-transactions': 'M&A & Transactions',
  'sector-guides': 'Sector Guides',
};

// The 16 founding articles — bodies are already wrapped in proseSection().
const CORE_ARTICLES = [
  { slug: 'setting-up-company-vietnam-foreign-investor', cat: 'company-setup', wrapped: true, body: art1,
    cardT: 'Setting Up a Company in Vietnam as a Foreign Investor',
    cardD: 'The two-certificate sequence, the decisions that control your timeline, and what actually happens after the ERC is issued.',
    title: 'Setting Up a Company in Vietnam as a Foreign Investor — TTH Business',
    h1: 'Setting Up a Company in Vietnam as a Foreign Investor',
    lead: 'The two-certificate sequence, the decisions that control your timeline, and what happens after the ERC is issued.' },
  { slug: 'vietnam-market-entry-options', cat: 'fdi-market-entry', wrapped: true, body: art2,
    cardT: 'Vietnam Market Entry Options Compared',
    cardD: 'Cross-border sales, distributors, representative offices, subsidiaries and JVs — an honest comparison of cost, speed and control.',
    title: 'Vietnam Market Entry Options Compared — TTH Business',
    h1: 'Vietnam Market Entry Options Compared',
    lead: 'Six realistic ways into the Vietnamese market — and the trade-offs of each.' },
  { slug: 'vietnam-work-permit-guide', cat: 'labour-immigration', wrapped: true, body: art3,
    cardT: 'Work Permits and TRCs for Foreign Staff in Vietnam',
    cardD: 'Who needs a work permit, who qualifies for exemption, and the document chain that decides whether the application succeeds.',
    title: 'Work Permits and TRCs for Foreign Staff in Vietnam — TTH Business',
    h1: 'Work Permits and TRCs for Foreign Staff in Vietnam',
    lead: 'Who needs a permit, who qualifies for exemption, and the document chain that decides whether the application succeeds.' },
  { slug: 'vietnam-tax-basics-foreign-companies', cat: 'tax-accounting', wrapped: true, body: art4,
    cardT: 'Vietnam Tax Basics for Foreign-Invested Companies',
    cardD: 'CIT, VAT, PIT and foreign contractor tax — what applies to a typical FDI company and the audit you cannot skip.',
    title: 'Vietnam Tax Basics for Foreign-Invested Companies — TTH Business',
    h1: 'Vietnam Tax Basics for Foreign-Invested Companies',
    lead: 'The four taxes that matter, when they are due, and the obligations companies forget.' },
  { slug: 'vietnam-compliance-calendar', cat: 'company-setup', wrapped: true, body: art5,
    cardT: 'The Annual Compliance Calendar for a Vietnam LLC',
    cardD: 'Every recurring obligation a foreign-invested company faces in a year — mapped so nothing is missed.',
    title: 'The Annual Compliance Calendar for a Vietnam LLC — TTH Business',
    h1: 'The Annual Compliance Calendar for a Vietnam LLC',
    lead: 'The recurring obligations of a foreign-invested company, mapped across a year.' },
  { slug: 'vietnam-capital-bank-account-rules', cat: 'company-setup', wrapped: true, body: art6,
    cardT: 'Charter Capital and Bank Accounts: The 90-Day Rule',
    cardD: 'How charter capital works, the contribution deadline new investors miss, and the account structure that keeps you compliant.',
    title: 'Charter Capital and Bank Accounts: The 90-Day Rule — TTH Business',
    h1: 'Charter Capital and Bank Accounts: The 90-Day Rule',
    lead: 'The contribution deadline new investors miss, and the account structure that keeps you compliant.' },
  { slug: 'factory-setup-vietnam-checklist', cat: 'manufacturing', wrapped: true, body: art7,
    cardT: 'Factory Setup in Vietnam: A Practical Checklist',
    cardD: 'Site selection, industrial zones, environmental approvals and the order of steps that keeps a factory project moving.',
    title: 'Factory Setup in Vietnam: A Practical Checklist — TTH Business',
    h1: 'Factory Setup in Vietnam: A Practical Checklist',
    lead: 'Site selection, approval layers and the order of steps that keeps a factory project moving.' },
  { slug: 'representative-office-vs-company', cat: 'company-setup', wrapped: true, body: art8,
    cardT: 'Representative Office vs Company in Vietnam',
    cardD: 'What a rep office can and cannot do, when it makes sense, and when to skip straight to a full company.',
    title: 'Representative Office vs Company in Vietnam — TTH Business',
    h1: 'Representative Office vs Company in Vietnam',
    lead: 'The decisive difference: a rep office cannot trade. When that is fine — and when it is not.' },
  { slug: 'hiring-employees-vietnam', cat: 'labour-immigration', wrapped: true, body: art9,
    cardT: 'Hiring Employees in Vietnam: Contracts, Insurance, Payroll',
    cardD: 'Labour contract rules, the mandatory insurance trio, payroll withholding and the obligations employers forget.',
    title: 'Hiring Employees in Vietnam — TTH Business',
    h1: 'Hiring Employees in Vietnam: Contracts, Insurance, Payroll',
    lead: 'Contract rules, the insurance trio and the employer obligations that are easy to miss.' },
  { slug: 'ma-due-diligence-vietnam', cat: 'ma-transactions', wrapped: true, body: art10,
    cardT: 'Buying a Vietnamese Company: Due Diligence Basics',
    cardD: 'What to check before acquiring a Vietnamese business — registration, licences, land, labour, tax and contracts.',
    title: 'Buying a Vietnamese Company: Due Diligence Basics — TTH Business',
    h1: 'Buying a Vietnamese Company: Due Diligence Basics',
    lead: 'Find out whether the company you are buying is the company you think it is.' },
  { slug: 'vietnam-investment-incentives', cat: 'fdi-market-entry', wrapped: true, body: art11,
    cardT: 'Investment Incentives in Vietnam: What Exists and Who Qualifies',
    cardD: 'CIT preferences, land relief, duty exemptions and zone advantages — and the conditions that decide if they apply.',
    title: 'Investment Incentives in Vietnam — TTH Business',
    h1: 'Investment Incentives in Vietnam: What Exists and Who Qualifies',
    lead: 'Incentives attach to what you do and where — not simply to being foreign.' },
  { slug: 'vietnam-joint-venture-basics', cat: 'fdi-market-entry', wrapped: true, body: art12,
    cardT: 'Joint Ventures in Vietnam: Structure and Traps',
    cardD: 'Why JVs happen, the control and exit questions that decide whether they work, and how they are formed.',
    title: 'Joint Ventures in Vietnam: Structure and Traps — TTH Business',
    h1: 'Joint Ventures in Vietnam: Structure and Traps',
    lead: 'What your percentage actually controls, and the exit questions to settle before signing.' },
  { slug: 'document-legalization-apostille-vietnam', cat: 'company-setup', wrapped: true, body: art13,
    cardT: 'Document Legalisation and Apostille for Vietnam Filings',
    cardD: 'Why foreign documents need authentication, the notarise-legalise-translate chain, and what to legalise.',
    title: 'Document Legalisation and Apostille for Vietnam — TTH Business',
    h1: 'Document Legalisation and Apostille for Vietnam Filings',
    lead: 'The authentication chain foreign documents need before Vietnamese authorities will accept them.' },
  { slug: 'beneficial-owner-reporting-vietnam', cat: 'company-setup', wrapped: true, body: art14,
    cardT: 'Beneficial Ownership (UBO) Reporting in Vietnam',
    cardD: 'Who counts as a beneficial owner, what must be declared, and why layered offshore structures need mapping first.',
    title: 'Beneficial Ownership (UBO) Reporting in Vietnam — TTH Business',
    h1: 'Beneficial Ownership (UBO) Reporting in Vietnam',
    lead: 'Companies must declare the real individuals who own or control them — layered structures need mapping first.' },
  { slug: 'setting-up-representative-office-vietnam', cat: 'company-setup', wrapped: true, body: art15,
    cardT: 'Setting Up a Representative Office in Vietnam',
    cardD: 'Conditions, registration and running rules for the lightest legal presence a foreign company can hold.',
    title: 'Setting Up a Representative Office in Vietnam — TTH Business',
    h1: 'Setting Up a Representative Office in Vietnam',
    lead: 'The lightest legal presence a foreign company can hold — conditions, registration and running rules.' },
  { slug: 'vietnam-lease-review-guide', cat: 'company-setup', wrapped: true, body: art16,
    cardT: 'Office and Factory Leases in Vietnam: Review Points',
    cardD: 'Permitted use, deposits, exit rights, escalation and landlord title — what to check before signing.',
    title: 'Office and Factory Leases in Vietnam: Review Points — TTH Business',
    h1: 'Office and Factory Leases in Vietnam: Review Points',
    lead: 'What to check before signing a Vietnam lease — the clauses that decide your real cost and your filings.' },
];

const ALL_ARTICLES = [...CORE_ARTICLES, ...EXTRA_ARTICLES];

// Insights index grouped by category
const insightsIndex = `
<section class="section alt">
  <div class="wrap">
${Object.keys(CATS).map((cat) => {
  const arts = ALL_ARTICLES.filter((a) => a.cat === cat);
  if (!arts.length) return '';
  return `    <div class="section-head" style="margin-bottom:26px${cat === Object.keys(CATS)[0] ? '' : ';margin-top:56px'}">
      <h2 style="font-size:26px">${CATS[cat]}</h2>
    </div>
    <div class="grid two" style="margin-bottom:40px">
${arts.map((a) => articleCard(a.slug, a.cardT, a.cardD)).join('\n')}
    </div>`;
}).join('\n')}
  </div>
</section>`;

/* ---------------- page registry ---------------- */

const PAGES = [
  { file: 'index.html', root: '', active: 'home',
    title: 'TTH Business — Business Advisory for Foreign Investors in Vietnam',
    desc: 'TTH Business is an independent advisory desk in Ho Chi Minh City helping foreign investors set up, operate and grow in Vietnam.',
    eyebrow: 'Ho Chi Minh City · Vietnam',
    h1: 'Business advisory for foreign investors in Vietnam',
    lead: 'TTH Business helps international companies and investors establish, operate and grow in Vietnam — with practical guidance from the first enquiry through to day-to-day operations.',
    heroButtons: true,
    body: homeBody },

  { file: 'services/index.html', root: '../', active: 'services',
    title: 'Services — TTH Business',
    desc: 'Advisory and coordination services for foreign investors in Vietnam: company formation, market entry, compliance, tax, HR and project support.',
    eyebrow: 'Services',
    h1: 'Practical support for doing business in Vietnam',
    lead: 'Every engagement starts with understanding your plan. From there we advise, coordinate and execute — with licensed local professionals brought in wherever the law requires them.',
    body: imgBlock('../','office-08.jpeg','TTH Business advisory team in discussion with a client') + servicesBody + ctaBand('../', 'Not sure which service fits?', 'Describe your plan in a few lines — we will point you in the right direction.') },

  { file: 'services/company-formation-vietnam/index.html', root: '../../', active: 'services',
    title: 'Company Formation & Licensing in Vietnam — TTH Business',
    desc: 'Foreign-invested company setup in Vietnam: IRC and ERC applications, entity choice, licences and post-registration steps.',
    eyebrow: 'Services',
    h1: 'Company Formation &amp; Licensing',
    lead: 'From entity choice to an operating company — we manage the registration sequence so you can plan around a real date.',
    body: imgBlock('../../','office-05.jpeg','TTH Business advisory team in a client meeting in Ho Chi Minh City') + svcFormation + (PAGE_EXTRAS['company-formation-vietnam']||'') + svcExtra('company-formation-vietnam', '../../') + ctaBand('../../', 'Ready to set up your Vietnam company?', 'Send us your intended activity and timeline — we will map the approval path.') },

  { file: 'services/market-entry-vietnam/index.html', root: '../../', active: 'services',
    title: 'Market Entry Advisory for Vietnam — TTH Business',
    desc: 'Market entry advisory for Vietnam: entry routes compared, sector restrictions, partner arrangements, realistic timelines and budgets.',
    eyebrow: 'Services',
    h1: 'Market Entry Advisory',
    lead: 'Straight answers on how your model works in Vietnam — before you commit capital.',
    body: imgBlock('../../','office-11.jpeg','TTH Business office in Ho Chi Minh City') + svcMarketEntry + (PAGE_EXTRAS['market-entry-vietnam']||'') + svcExtra('market-entry-vietnam', '../../') + ctaBand('../../', 'Evaluating Vietnam entry?', 'A short call usually answers the questions that take weeks of desk research.') },

  { file: 'services/compliance-support-vietnam/index.html', root: '../../', active: 'services',
    title: 'Compliance Support in Vietnam — TTH Business',
    desc: 'Ongoing compliance support for foreign-invested companies in Vietnam: reporting, filings, renewals and corporate changes.',
    eyebrow: 'Services',
    h1: 'Compliance Support',
    lead: 'Every filing tracked, every deadline owned — so your Vietnamese entity stays in good standing.',
    body: imgBlock('../../','office-15.jpeg','TTH Business advisory team reviewing documents') + svcCompliance + (PAGE_EXTRAS['compliance-support-vietnam']||'') + svcExtra('compliance-support-vietnam', '../../') + ctaBand('../../', 'Want a compliance calendar built for your entity?', 'We will list every obligation and take ownership of the deadlines.') },

  { file: 'services/tax-accounting-coordination/index.html', root: '../../', active: 'services',
    title: 'Tax & Accounting Coordination in Vietnam — TTH Business',
    desc: 'Coordination of Vietnamese accounting and audit firms for foreign investors, with plain-language briefings on CIT, VAT, PIT and FCT.',
    eyebrow: 'Services',
    h1: 'Tax &amp; Accounting Coordination',
    lead: 'Your taxes filed by licensed professionals — and actually explained to you.',
    body: imgBlock('../../','office-10.jpeg','TTH Business advisor working with client documents') + svcTax + (PAGE_EXTRAS['tax-accounting-coordination']||'') + svcExtra('tax-accounting-coordination', '../../') + ctaBand('../../', 'Need accounting coordination in Vietnam?', 'We will match you with a suitable firm and keep the filings on track.') },

  { file: 'services/work-permits-immigration/index.html', root: '../../', active: 'services',
    title: 'Work Permits & Immigration Support in Vietnam — TTH Business',
    desc: 'Work permits, exemption confirmations and temporary residence cards for foreign employees and directors in Vietnam.',
    eyebrow: 'Services',
    h1: 'HR &amp; Immigration Support',
    lead: 'Work permits, TRCs and employment paperwork for your foreign staff — handled before they become a problem.',
    body: imgBlock('../../','em-office.jpeg','TTH Business advisor in Ho Chi Minh City office') + svcPermits + (PAGE_EXTRAS['work-permits-immigration']||'') + svcExtra('work-permits-immigration', '../../') + ctaBand('../../', 'Hiring foreign staff in Vietnam?', 'Send us the role and nationality — we will confirm the right permit path.') },

  { file: 'services/project-transaction-support/index.html', root: '../../', active: 'services',
    title: 'Project & Transaction Support in Vietnam — TTH Business',
    desc: 'Local coordination for acquisitions, joint ventures and expansions in Vietnam — documents, authorities and schedules.',
    eyebrow: 'Services',
    h1: 'Project &amp; Transaction Support',
    lead: 'One coordination point on the ground for your acquisition, joint venture or expansion.',
    body: imgBlock('../../','office-02.jpeg','TTH Business team in a partnership meeting') + svcProject + (PAGE_EXTRAS['project-transaction-support']||'') + svcExtra('project-transaction-support', '../../') + ctaBand('../../', 'Have a transaction or project in Vietnam?', 'Outline it briefly — we will tell you how we would run the coordination.') },

  { file: 'services/employer-of-record-vietnam/index.html', root: '../../', active: 'services',
    title: 'Employer of Record & HR Outsourcing in Vietnam — TTH Business',
    desc: 'Hire staff in Vietnam without a local entity — employer of record arrangements covering contracts, payroll, PIT and insurance.',
    eyebrow: 'Services',
    h1: 'Employer of Record &amp; HR Outsourcing',
    lead: 'Put people on the ground in Vietnam before — or instead of — setting up your own entity.',
    body: imgBlock('../../','em-consult.jpeg','TTH Business consultation with client') + svcEOR + (PAGE_EXTRAS['employer-of-record-vietnam']||'') + svcExtra('employer-of-record-vietnam', '../../') + ctaBand('../../', 'Need staff in Vietnam without an entity?', 'Tell us the roles and headcount — we will map the arrangement.') },

  { file: 'services/importer-of-record-vietnam/index.html', root: '../../', active: 'services',
    title: 'Importer of Record & Trade Support in Vietnam — TTH Business',
    desc: 'Import goods into Vietnam without your own import licence — importer of record arrangements, customs clearance and duty handling.',
    eyebrow: 'Services',
    h1: 'Importer of Record &amp; Trade Support',
    lead: 'Move goods into Vietnam under a licensed importer — while you keep commercial control.',
    body: imgBlock('../../','office-13.jpeg','Ho Chi Minh City business district') + svcIOR + (PAGE_EXTRAS['importer-of-record-vietnam']||'') + svcExtra('importer-of-record-vietnam', '../../') + ctaBand('../../', 'Need to import into Vietnam?', 'Describe the goods and volumes — we will confirm the import route.') },

  { file: 'services/product-registration-vietnam/index.html', root: '../../', active: 'services',
    title: 'Product Registration & Market Access in Vietnam — TTH Business',
    desc: 'Registration and notification for cosmetics, food, medical devices and other regulated products before they can be sold in Vietnam.',
    eyebrow: 'Services',
    h1: 'Product Registration &amp; Market Access',
    lead: 'Get regulated products legally onto the Vietnamese market — registered correctly the first time.',
    body: imgBlock('../../','office-07.jpeg','TTH Business team planning a registration project') + svcProductReg + (PAGE_EXTRAS['product-registration-vietnam']||'') + svcExtra('product-registration-vietnam', '../../') + ctaBand('../../', 'Have a product to register in Vietnam?', 'Tell us the product type — we will confirm which regime applies.') },

  { file: 'services/trademark-ip-vietnam/index.html', root: '../../', active: 'services',
    title: 'Trademark & IP Protection in Vietnam — TTH Business',
    desc: 'Trademark search, filing and protection in Vietnam — a first-to-file country where early registration is essential.',
    eyebrow: 'Services',
    h1: 'Trademark &amp; IP Protection',
    lead: 'Vietnam is first-to-file — register your brand before someone else does.',
    body: imgBlock('../../','em-hallway.jpeg','TTH Business office in Ho Chi Minh City') + svcTrademark + (PAGE_EXTRAS['trademark-ip-vietnam']||'') + svcExtra('trademark-ip-vietnam', '../../') + ctaBand('../../', 'Need to protect your brand in Vietnam?', 'Send us the mark and product classes — we will run the search.') },

  { file: 'insights/index.html', root: '../', active: 'insights', heroBg: true,
    title: 'Insights — TTH Business',
    desc: 'Practical guides for foreign investors in Vietnam: company setup, market entry, work permits, tax and compliance.',
    eyebrow: 'Insights',
    h1: 'Vietnam business insights',
    lead: 'Practical guides written for foreign investors — the things we explain to clients every week.',
    body: insightsIndex + ctaBand('../', 'Have a question we have not covered?', 'Ask us directly — if it matters to investors, we will write about it.') },

  { file: 'industries/index.html', root: '../', active: 'industries', heroBg: 'has-bg2',
    title: 'Industries — TTH Business',
    desc: 'Advisory for foreign investors by industry: manufacturing, technology, trading & distribution, and education in Vietnam.',
    eyebrow: 'Industries',
    h1: 'Advisory by industry',
    lead: 'Vietnam entry looks different in every sector. These pages cover what is specific to yours.',
    body: industriesIndex + ctaBand('../', 'Your industry is not listed?', 'Contact us anyway — the approval logic applies across sectors.') },

  { file: 'industries/manufacturing-investors/index.html', root: '../../', active: 'industries',
    title: 'Advisory for Manufacturing Investors in Vietnam — TTH Business',
    desc: 'Manufacturing setup in Vietnam: site selection, industrial zones, environmental and construction approvals, ongoing compliance.',
    eyebrow: 'Industries',
    h1: 'Manufacturing Investors',
    lead: 'The most involved entry type in Vietnam — and predictable when done in the right order.',
    body: imgBlock('../../','office-14.jpeg','Advisory session with a manufacturing investor') + indManufacturing + (PAGE_EXTRAS['manufacturing-investors']||'') + indExtra('manufacturing-investors', '../../') + ctaBand('../../', 'Planning production in Vietnam?', 'Send the product and region — we will map the approval chain.') },

  { file: 'industries/technology-companies/index.html', root: '../../', active: 'industries',
    title: 'Advisory for Technology Companies in Vietnam — TTH Business',
    desc: 'Vietnam entry for software and IT companies: entity setup, dev centers, data rules, contractor tax and transfer pricing.',
    eyebrow: 'Industries',
    h1: 'Technology Companies',
    lead: 'Selling into Vietnam or building a team here — the setup differs, and so do the traps.',
    body: imgBlock('../../','office-01.jpeg','TTH Business advisory team working together on laptops') + indTech + (PAGE_EXTRAS['technology-companies']||'') + ctaBand('../../', 'Bringing a tech business to Vietnam?', 'Describe the model — we will outline structure and tax points.') },

  { file: 'industries/trading-distribution/index.html', root: '../../', active: 'industries',
    title: 'Trading & Distribution Rights in Vietnam — TTH Business',
    desc: 'Trading rights for foreign companies in Vietnam: import, wholesale, retail licences and conditional goods.',
    eyebrow: 'Industries',
    h1: 'Trading &amp; Distribution',
    lead: 'Owning a company is not the same as having the right to trade — the licence layers explained.',
    body: imgBlock('../../','office-17.jpeg','TTH Business partnership discussion') + indTrading + (PAGE_EXTRAS['trading-distribution']||'') + ctaBand('../../', 'Planning to trade in Vietnam?', 'Tell us your goods and channels — we will map the registrations.') },

  { file: 'industries/education-services/index.html', root: '../../', active: 'industries',
    title: 'Advisory for Education Providers in Vietnam — TTH Business',
    desc: 'Foreign-invested education institutions in Vietnam: approval layers, licensing authorities and operational conditions.',
    eyebrow: 'Industries',
    h1: 'Education &amp; Training Providers',
    lead: 'A conditional sector — open to foreign investors, but through defined institutional approvals.',
    body: imgBlock('../../','office-19.jpeg','TTH Business advisor desk with documents') + indEducation + (PAGE_EXTRAS['education-services']||'') + ctaBand('../../', 'Planning an education project?', 'Talk to us early — sequencing the approvals matters here.') },

  { file: 'privacy/index.html', root: '../', active: '',
    title: 'Privacy Notice — TTH Business',
    desc: 'How TTH Business handles personal data — what we collect, how we use it, and your rights.',
    eyebrow: 'Privacy',
    h1: 'Privacy notice',
    lead: 'What we collect, how we use it, and how to reach us about your data.',
    body: imgBlock('../','office-12.jpeg','TTH Business office workspace') + privacyBody },

  { file: 'about/index.html', root: '../', active: 'about',
    title: 'About — TTH Business',
    desc: 'TTH Business is an independent advisory desk in Ho Chi Minh City serving foreign investors in Vietnam.',
    eyebrow: 'About',
    h1: 'An independent advisory desk in Ho Chi Minh City',
    lead: 'We exist to make doing business in Vietnam understandable for foreign investors — before, during and after the paperwork.',
    body: aboutBody + ctaBand('../', 'Talk to us about your plans', 'A short introductory call costs nothing and usually saves weeks of guesswork.') },

  { file: 'contact/index.html', root: '../', active: 'contact',
    title: 'Contact — TTH Business',
    desc: 'Contact TTH Business in Ho Chi Minh City — email, phone or WhatsApp.',
    eyebrow: 'Contact',
    h1: 'Get in touch',
    lead: 'Tell us briefly what you are working on. We reply within one business day.',
    body: imgBlock('../','office-06.jpeg','TTH Business advisor preparing for a client call') + contactBody },

  { file: 'faq/index.html', root: '../', active: 'faq',
    title: 'FAQ — Setting Up a Company in Vietnam — TTH Business',
    desc: 'Common questions foreign founders ask before setting up a company in Vietnam — ownership, entity types, IRC and ERC, capital, taxes.',
    eyebrow: 'Common questions',
    h1: 'Company formation in Vietnam',
    lead: 'What foreign founders ask before they set up.',
    body: imgBlock('../','office-16.jpeg','TTH Business handshake with a client') + `
<section class="section alt">
  <div class="wrap">
    <div class="prose faq-list">
      <details class="faq-item">
        <summary>Can foreigners own 100% of a company in Vietnam?</summary>
        <p>Yes — full foreign ownership is allowed in most sectors. Some conditional business lines on the restricted list, such as logistics, advertising, education and real estate, carry ownership caps, need a Vietnamese partner, or require extra licensing. The answer depends on your specific business lines, and we confirm it before you commit.</p>
      </details>
      <details class="faq-item">
        <summary>What types of company can a foreigner set up in Vietnam?</summary>
        <p>Most foreign investors set up a limited liability company (LLC), with one member or several. A joint-stock company (JSC) suits larger ventures that want to issue shares or list later, and needs at least three shareholders. A representative office works for market research and liaison only — it cannot earn revenue.</p>
      </details>
      <details class="faq-item">
        <summary>What is the difference between the IRC and the ERC?</summary>
        <p>A foreign-owned company needs two documents. The Investment Registration Certificate (IRC) approves the foreign investment project. The Enterprise Registration Certificate (ERC) then creates the company itself and issues its tax code. We prepare and file both and handle the steps in between.</p>
      </details>
      <details class="faq-item">
        <summary>Do I need a resident legal representative in Vietnam?</summary>
        <p>Yes. Every company must have a legal representative who lives in Vietnam, and the digital ID that runs tax filing and e-invoicing is tied to that person. Foreign founders without residency appoint a local legal representative for the setup period, then can transfer the role once a residence permit is in place.</p>
      </details>
      <details class="faq-item">
        <summary>How much charter capital do I need to set up a company in Vietnam?</summary>
        <p>Most sectors have no fixed legal minimum, but the figure you propose must credibly fund your planned operations — authorities judge it. Conditional sectors do set minimums. Charter capital is contributed into a capital account within 90 days of the ERC. We advise on a realistic amount for your activity.</p>
      </details>
      <details class="faq-item">
        <summary>How long does it take to register a company in Vietnam?</summary>
        <p>For a foreign-invested company, plan on a few weeks to a couple of months once documents are ready. The ERC itself takes a few working days, but the IRC, document legalisation and post-licensing steps add time, and conditional sectors take longer. We give you the realistic timeline for your case up front.</p>
      </details>
      <details class="faq-item">
        <summary>What are the main taxes a company pays in Vietnam?</summary>
        <p>Corporate income tax is 20%, with preferential rates for encouraged sectors and locations. VAT is 10%, currently reduced to 8% on many goods and services under the ongoing relief. Payments to offshore suppliers can attract foreign contractor tax, and employers handle personal income tax and social insurance for staff.</p>
      </details>
      <details class="faq-item">
        <summary>Which sectors are restricted for foreign investment in Vietnam?</summary>
        <p>Sectors on the restricted list — including logistics, advertising, education, real estate, parts of e-commerce and some financial services — can limit foreign ownership, require a local partner or need prior approval. Most manufacturing, trading, technology and general services are open to full foreign ownership.</p>
      </details>
      <details class="faq-item">
        <summary>Can I set up a company without travelling to Vietnam?</summary>
        <p>Largely yes. The preparation, filings and most steps can be handled under a power of attorney. Some banks still want the account signatory present for account opening, and certain steps go faster if someone can attend in person — but a fully remote setup is workable for most projects.</p>
      </details>
      <details class="faq-item">
        <summary>What happens after the company is registered?</summary>
        <p>The ERC is the start, not the finish: company seal, capital and corporate bank accounts, tax registrations, e-invoicing and digital signature setup, then charter capital contribution within 90 days. After that the recurring obligations begin — monthly or quarterly filings, annual audited statements and licence renewals. We can carry all of it.</p>
      </details>
      <div class="note">
        Have a question not covered here? <a href="../contact/">Ask us directly</a> — a short call usually answers what takes days of searching.
      </div>
    </div>
  </div>
</section>` },

  { file: 'thank-you/index.html', root: '../', active: 'contact',
    title: 'Thank you — TTH Business',
    desc: 'Thank you for your enquiry — TTH Business will reply within one business day.',
    eyebrow: 'Enquiry received',
    h1: 'Thank you',
    lead: 'Your message has been sent. We will reply within one business day.',
    body: `
<section class="section alt">
  <div class="wrap">
    <div class="prose" style="max-width:640px;margin:0 auto;text-align:center">
      <p>If your matter is urgent, you can also reach us directly:</p>
      <p>
        <a href="mailto:tthservices.info@gmail.com">tthservices.info@gmail.com</a><br>
        <a href="https://wa.me/447846569397" target="_blank" rel="noopener">WhatsApp +44 7846 569397</a> · <a href="tel:+84394430730">+84 394 430 730</a> · <a href="tel:+84941573909">+84 941 573 909</a>
      </p>
      <div class="btn-row" style="justify-content:center;display:flex;gap:14px;margin-top:26px">
        <a class="btn btn-gold" href="../">Back to home</a>
        <a class="btn btn-outline" href="../insights/">Read insights</a>
      </div>
    </div>
  </div>
</section>` },
];

// Article pages are generated from ALL_ARTICLES (CORE_ARTICLES + EXTRA_ARTICLES).
for (const a of ALL_ARTICLES) {
  PAGES.push({
    file: `insights/${a.slug}/index.html`, root: '../../', active: 'insights',
    title: a.title,
    desc: a.cardD,
    eyebrow: 'Insights · ' + CATS[a.cat],
    h1: a.h1,
    lead: a.lead,
    body: imgBlock('../../', pickImage(a.slug), 'TTH Business advisory team in Ho Chi Minh City') + (a.wrapped ? a.body : proseSection(a.body)) + (PAGE_EXTRAS['art:' + a.slug] || '') +
      ctaBand('../../', a.ctaH2 || 'Questions about your situation in Vietnam?', a.ctaP || 'Send us a short description — we will point you in the right direction.'),
  });
}

/* ---------------- render ---------------- */

let count = 0;
for (const p of PAGES) {
  const heroBtns = p.heroButtons
    ? `    <div class="btn-row">
      <a class="btn btn-gold" href="services/">Our Services</a>
      <a class="btn btn-outline" href="contact/">Contact Us</a>
    </div>\n`
    : '';
  let html = layout(p);
  if (heroBtns) html = html.replace('</p>\n  </div>\n</section>', `</p>\n${heroBtns}  </div>\n</section>`);
  const dest = path.join(OUT, p.file);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, html);
  count++;
  console.log('wrote', p.file);
}
console.log(`\n${count} pages generated → site/`);
