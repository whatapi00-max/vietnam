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
  ['Services', 'services/', 'services'],
  ['Insights', 'insights/', 'insights'],
  ['About', 'about/', 'about'],
  ['Contact', 'contact/', 'contact'],
];

function rel(root, target) {
  // root = depth prefix like '' or '../' or '../../'
  if (target === 'index.html') return root + 'index.html';
  return root + target;
}

function layout({ active, root, title, desc, eyebrow, h1, lead, body }) {
  const nav = NAV.map(([label, href, key]) =>
    `      <a href="${rel(root, href)}"${key === active ? ' class="active"' : ''}>${label}</a>`,
  ).join('\n');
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

<header class="site-header">
  <div class="wrap">
    <a class="brand" href="${root}index.html"><img src="${root}assets/img/tth-logo.png" alt="TTH Business"></a>
    <nav class="main-nav">
${nav}
    </nav>
  </div>
</header>

<section class="hero">
  <div class="wrap">
    <div class="eyebrow">${eyebrow}</div>
    <h1>${h1}</h1>
    <p class="lead">${lead}</p>
  </div>
</section>

${body}

<footer class="site-footer">
  <div class="wrap">
    <div><img class="foot-logo" src="${root}assets/img/tth-logo.png" alt="TTH Business"></div>
    <div class="foot-links">
${NAV.map(([label, href]) => `      <a href="${rel(root, href)}">${label}</a>`).join('\n')}
    </div>
    <p>
      <a href="mailto:tthservices.info@gmail.com">tthservices.info@gmail.com</a> ·
      <a href="tel:+84394430730">+84 394 430 730</a> ·
      <a href="tel:+84941573909">+84 941 573 909</a>
    </p>
    <p style="margin-top:10px">Ho Chi Minh City, Vietnam · © 2026 TTH Business</p>
  </div>
</footer>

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

<section class="section alt">
  <div class="wrap">
    <div class="section-head">
      <h2>What we do</h2>
      <p>Focused advisory and coordination services for companies entering or already operating in the Vietnamese market.</p>
    </div>
    <div class="grid">
      <div class="card">
        <h3><a href="services/company-formation-vietnam/" style="color:inherit">Company Formation &amp; Licensing</a></h3>
        <p>Guidance on choosing the right entity, preparing applications, and managing the registration sequence from investment certificate to operating licences.</p>
      </div>
      <div class="card">
        <h3><a href="services/market-entry-vietnam/" style="color:inherit">Market Entry Advisory</a></h3>
        <p>Clear, practical answers on how to enter Vietnam: structure options, timelines, costs and the regulatory points that matter for your sector.</p>
      </div>
      <div class="card">
        <h3><a href="services/compliance-support-vietnam/" style="color:inherit">Compliance Support</a></h3>
        <p>Ongoing support with the filings, reports and renewals a foreign-invested company faces — so deadlines are met and nothing slips.</p>
      </div>
      <div class="card">
        <h3><a href="services/tax-accounting-coordination/" style="color:inherit">Tax &amp; Accounting Coordination</a></h3>
        <p>Coordination with local accountants and tax agents, plus plain-language explanations of what your obligations actually are.</p>
      </div>
      <div class="card">
        <h3><a href="services/work-permits-immigration/" style="color:inherit">HR &amp; Immigration Support</a></h3>
        <p>Support with work permits, temporary residence cards and employment paperwork for foreign directors and staff.</p>
      </div>
      <div class="card">
        <h3><a href="services/project-transaction-support/" style="color:inherit">Project &amp; Transaction Support</a></h3>
        <p>Local coordination for investments, acquisitions and expansions — from document gathering through to completion.</p>
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="section-head">
      <h2>How we work</h2>
      <p>A straightforward process, with one point of contact throughout.</p>
    </div>
    <div class="grid">
      <div class="card">
        <span class="num">01</span>
        <h3>First conversation</h3>
        <p>A free introductory call to understand your plans. You leave with a realistic view of options, sequence and timeline.</p>
      </div>
      <div class="card">
        <span class="num">02</span>
        <h3>Proposal &amp; plan</h3>
        <p>A written proposal setting out scope, fees and milestones — agreed before any work begins. No surprises later.</p>
      </div>
      <div class="card">
        <span class="num">03</span>
        <h3>Execution &amp; support</h3>
        <p>We coordinate the work locally, keep you updated in plain language, and stay available after the engagement ends.</p>
      </div>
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
  </div>
</section>
`;

const servicesBody = `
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
          <div class="label">Phone / Hotline</div>
          <a class="big" href="tel:+84394430730">+84 394 430 730</a><br>
          <a class="big" href="tel:+84941573909">+84 941 573 909</a>
        </div>
        <div class="contact-line">
          <div class="label">WhatsApp</div>
          <a class="big" href="https://wa.me/84394430730" target="_blank" rel="noopener">Chat on WhatsApp</a>
        </div>
      </div>
      <div class="prose">
        <h2>What to include in your message</h2>
        <ul>
          <li>What you plan to do in Vietnam — in a sentence or two</li>
          <li>Your timeline, if you have one</li>
          <li>Any specific questions you already know about</li>
        </ul>
        <p>That is enough for a first reply. We will come back with an honest view of your options, the likely sequence, and what it would cost.</p>
        <div class="note">
          We do not use website contact forms. Please email or call us directly — your message goes straight to the person who will handle your enquiry.
        </div>
        <div class="contact-line">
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

const insightsIndex = `
<section class="section alt">
  <div class="wrap">
    <div class="grid two">
      <a class="card" href="setting-up-company-vietnam-foreign-investor/" style="display:block;color:inherit">
        <h3>Setting Up a Company in Vietnam as a Foreign Investor</h3>
        <p>The two-certificate sequence, the decisions that control your timeline, and what actually happens after the ERC is issued.</p>
      </a>
      <a class="card" href="vietnam-market-entry-options/" style="display:block;color:inherit">
        <h3>Vietnam Market Entry Options Compared</h3>
        <p>Cross-border sales, distributors, representative offices, subsidiaries and JVs — an honest comparison of cost, speed and control.</p>
      </a>
      <a class="card" href="vietnam-work-permit-guide/" style="display:block;color:inherit">
        <h3>Work Permits and TRCs for Foreign Staff in Vietnam</h3>
        <p>Who needs a work permit, who qualifies for exemption, and the document chain that decides whether the application succeeds.</p>
      </a>
      <a class="card" href="vietnam-tax-basics-foreign-companies/" style="display:block;color:inherit">
        <h3>Vietnam Tax Basics for Foreign-Invested Companies</h3>
        <p>CIT, VAT, PIT and foreign contractor tax — what applies to a typical FDI company, when it is due, and the audit you cannot skip.</p>
      </a>
      <a class="card" href="vietnam-compliance-calendar/" style="display:block;color:inherit">
        <h3>The Annual Compliance Calendar for a Vietnam LLC</h3>
        <p>Every recurring obligation a foreign-invested company faces in a year — mapped so nothing is missed.</p>
      </a>
      <a class="card" href="vietnam-capital-bank-account-rules/" style="display:block;color:inherit">
        <h3>Charter Capital and Bank Accounts: The 90-Day Rule</h3>
        <p>How charter capital works in Vietnam, the contribution deadline new investors miss, and the bank account structure that keeps you compliant.</p>
      </a>
    </div>
  </div>
</section>`;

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

/* ---------------- page registry ---------------- */

const PAGES = [
  { file: 'index.html', root: '', active: 'home',
    title: 'TTH Business — Business Advisory for Foreign Investors in Vietnam',
    desc: 'TTH Business is an independent advisory desk in Ho Chi Minh City helping foreign investors set up, operate and grow in Vietnam.',
    eyebrow: 'Ho Chi Minh City · Vietnam',
    h1: 'Business advisory for foreign investors in Vietnam',
    lead: 'TTH Business helps international companies and investors establish, operate and grow in Vietnam — with practical guidance from the first enquiry through to day-to-day operations.',
    heroButtons: true,
    body: homeBody + ctaBand('', 'Planning to enter or expand in Vietnam?', 'Tell us what you are working on — we will outline your options.') },

  { file: 'services/index.html', root: '../', active: 'services',
    title: 'Services — TTH Business',
    desc: 'Advisory and coordination services for foreign investors in Vietnam: company formation, market entry, compliance, tax, HR and project support.',
    eyebrow: 'Services',
    h1: 'Practical support for doing business in Vietnam',
    lead: 'Every engagement starts with understanding your plan. From there we advise, coordinate and execute — with licensed local professionals brought in wherever the law requires them.',
    body: servicesBody + ctaBand('../', 'Not sure which service fits?', 'Describe your plan in a few lines — we will point you in the right direction.') },

  { file: 'services/company-formation-vietnam/index.html', root: '../../', active: 'services',
    title: 'Company Formation & Licensing in Vietnam — TTH Business',
    desc: 'Foreign-invested company setup in Vietnam: IRC and ERC applications, entity choice, licences and post-registration steps.',
    eyebrow: 'Services',
    h1: 'Company Formation &amp; Licensing',
    lead: 'From entity choice to an operating company — we manage the registration sequence so you can plan around a real date.',
    body: svcFormation + ctaBand('../../', 'Ready to set up your Vietnam company?', 'Send us your intended activity and timeline — we will map the approval path.') },

  { file: 'services/market-entry-vietnam/index.html', root: '../../', active: 'services',
    title: 'Market Entry Advisory for Vietnam — TTH Business',
    desc: 'Market entry advisory for Vietnam: entry routes compared, sector restrictions, partner arrangements, realistic timelines and budgets.',
    eyebrow: 'Services',
    h1: 'Market Entry Advisory',
    lead: 'Straight answers on how your model works in Vietnam — before you commit capital.',
    body: svcMarketEntry + ctaBand('../../', 'Evaluating Vietnam entry?', 'A short call usually answers the questions that take weeks of desk research.') },

  { file: 'services/compliance-support-vietnam/index.html', root: '../../', active: 'services',
    title: 'Compliance Support in Vietnam — TTH Business',
    desc: 'Ongoing compliance support for foreign-invested companies in Vietnam: reporting, filings, renewals and corporate changes.',
    eyebrow: 'Services',
    h1: 'Compliance Support',
    lead: 'Every filing tracked, every deadline owned — so your Vietnamese entity stays in good standing.',
    body: svcCompliance + ctaBand('../../', 'Want a compliance calendar built for your entity?', 'We will list every obligation and take ownership of the deadlines.') },

  { file: 'services/tax-accounting-coordination/index.html', root: '../../', active: 'services',
    title: 'Tax & Accounting Coordination in Vietnam — TTH Business',
    desc: 'Coordination of Vietnamese accounting and audit firms for foreign investors, with plain-language briefings on CIT, VAT, PIT and FCT.',
    eyebrow: 'Services',
    h1: 'Tax &amp; Accounting Coordination',
    lead: 'Your taxes filed by licensed professionals — and actually explained to you.',
    body: svcTax + ctaBand('../../', 'Need accounting coordination in Vietnam?', 'We will match you with a suitable firm and keep the filings on track.') },

  { file: 'services/work-permits-immigration/index.html', root: '../../', active: 'services',
    title: 'Work Permits & Immigration Support in Vietnam — TTH Business',
    desc: 'Work permits, exemption confirmations and temporary residence cards for foreign employees and directors in Vietnam.',
    eyebrow: 'Services',
    h1: 'HR &amp; Immigration Support',
    lead: 'Work permits, TRCs and employment paperwork for your foreign staff — handled before they become a problem.',
    body: svcPermits + ctaBand('../../', 'Hiring foreign staff in Vietnam?', 'Send us the role and nationality — we will confirm the right permit path.') },

  { file: 'services/project-transaction-support/index.html', root: '../../', active: 'services',
    title: 'Project & Transaction Support in Vietnam — TTH Business',
    desc: 'Local coordination for acquisitions, joint ventures and expansions in Vietnam — documents, authorities and schedules.',
    eyebrow: 'Services',
    h1: 'Project &amp; Transaction Support',
    lead: 'One coordination point on the ground for your acquisition, joint venture or expansion.',
    body: svcProject + ctaBand('../../', 'Have a transaction or project in Vietnam?', 'Outline it briefly — we will tell you how we would run the coordination.') },

  { file: 'insights/index.html', root: '../', active: 'insights',
    title: 'Insights — TTH Business',
    desc: 'Practical guides for foreign investors in Vietnam: company setup, market entry, work permits, tax and compliance.',
    eyebrow: 'Insights',
    h1: 'Vietnam business insights',
    lead: 'Practical guides written for foreign investors — the things we explain to clients every week.',
    body: insightsIndex + ctaBand('../', 'Have a question we have not covered?', 'Ask us directly — if it matters to investors, we will write about it.') },

  { file: 'insights/setting-up-company-vietnam-foreign-investor/index.html', root: '../../', active: 'insights',
    title: 'Setting Up a Company in Vietnam as a Foreign Investor — TTH Business',
    desc: 'The IRC/ERC sequence, decisions that control the timeline, and the post-registration checklist for foreign investors in Vietnam.',
    eyebrow: 'Insights',
    h1: 'Setting Up a Company in Vietnam as a Foreign Investor',
    lead: 'The two-certificate sequence, the decisions that control your timeline, and what happens after the ERC is issued.',
    body: art1 + ctaBand('../../', 'Planning a Vietnam setup?', 'Tell us the intended activity — we will outline your approval path.') },

  { file: 'insights/vietnam-market-entry-options/index.html', root: '../../', active: 'insights',
    title: 'Vietnam Market Entry Options Compared — TTH Business',
    desc: 'Cross-border sales, distributors, representative offices, subsidiaries, JVs and M&A — an honest comparison for Vietnam.',
    eyebrow: 'Insights',
    h1: 'Vietnam Market Entry Options Compared',
    lead: 'Six realistic ways into the Vietnamese market — and the trade-offs of each.',
    body: art2 + ctaBand('../../', 'Choosing an entry route?', 'Describe your model — we will compare the options for your case.') },

  { file: 'insights/vietnam-work-permit-guide/index.html', root: '../../', active: 'insights',
    title: 'Work Permits and TRCs for Foreign Staff in Vietnam — TTH Business',
    desc: 'Who needs a Vietnam work permit, exemption cases, the document chain and the TRC — a practical guide for employers.',
    eyebrow: 'Insights',
    h1: 'Work Permits and TRCs for Foreign Staff in Vietnam',
    lead: 'Who needs a permit, who qualifies for exemption, and the document chain that decides whether the application succeeds.',
    body: art3 + ctaBand('../../', 'Posting foreign staff to Vietnam?', 'Ask us for an eligibility check before the offer is signed.') },

  { file: 'insights/vietnam-tax-basics-foreign-companies/index.html', root: '../../', active: 'insights',
    title: 'Vietnam Tax Basics for Foreign-Invested Companies — TTH Business',
    desc: 'CIT, VAT, PIT and foreign contractor tax in Vietnam — what applies to a typical FDI company and the audit you cannot skip.',
    eyebrow: 'Insights',
    h1: 'Vietnam Tax Basics for Foreign-Invested Companies',
    lead: 'The four taxes that matter, when they are due, and the obligations companies forget.',
    body: art4 + ctaBand('../../', 'Need your Vietnam taxes coordinated?', 'We match you with licensed accountants and keep filings on schedule.') },

  { file: 'insights/vietnam-compliance-calendar/index.html', root: '../../', active: 'insights',
    title: 'The Annual Compliance Calendar for a Vietnam LLC — TTH Business',
    desc: 'Every recurring obligation a foreign-invested LLC faces in Vietnam across a year — monthly, quarterly and event-driven.',
    eyebrow: 'Insights',
    h1: 'The Annual Compliance Calendar for a Vietnam LLC',
    lead: 'The recurring obligations of a foreign-invested company, mapped across a year.',
    body: art5 + ctaBand('../../', 'Want this calendar managed for you?', 'We track and file every recurring obligation for client entities.') },

  { file: 'insights/vietnam-capital-bank-account-rules/index.html', root: '../../', active: 'insights',
    title: 'Charter Capital and Bank Accounts: The 90-Day Rule — TTH Business',
    desc: 'Charter capital in Vietnam, the 90-day contribution deadline, and the capital account structure FDI companies must use.',
    eyebrow: 'Insights',
    h1: 'Charter Capital and Bank Accounts: The 90-Day Rule',
    lead: 'The contribution deadline new investors miss, and the account structure that keeps you compliant.',
    body: art6 + ctaBand('../../', 'Setting up your capital structure?', 'We coordinate bank accounts and the contribution sequence end to end.') },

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
    body: contactBody },
];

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
