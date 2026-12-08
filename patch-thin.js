// Append original supplementary sections to the 7 remaining thin articles
const fs = require('fs');

const ADDS = {
  'charter-capital-increase-vietnam': `      <h2>When companies actually increase capital</h2>
      <p>In practice the trigger is usually one of these: the bank or a counterparty wants a stronger balance sheet, a licence or visa category requires a higher declared capital, the group wants to fund expansion through equity rather than intercompany loans, or the original charter capital was set unrealistically low at incorporation and now limits what the company can do.</p>
      <h2>What the process involves</h2>
      <ul>
        <li>Members' or shareholders' resolution approving the increase and the new figure</li>
        <li>Charter amendment reflecting the new capital</li>
        <li>ERC amendment filing with the registration authority — within the statutory window after the change</li>
        <li>Actual contribution of the increased amount through the capital account — the declaration and the cash must match</li>
      </ul>
      <h2>Practical points</h2>
      <ul>
        <li>The increase only counts when the money lands — a declared increase without the contribution is a compliance gap auditors and banks notice</li>
        <li>Keep the capital-account trail clean: contribution references should match the ERC filing</li>
        <li>If the increase accompanies a new investor joining, treat it as a share/capital purchase — the approval path is different and may need prior share-purchase approval</li>
        <li>Decreases are harder than increases — creditors and the authority scrutinise them, so set the figure carefully the first time</li>
      </ul>`,
  'ubo-declaration-procedure-vietnam': `      <h2>How the declaration works in practice</h2>
      <p>The beneficial-owner filing is not a one-off checkbox — it is a standing obligation. The declaration maps your ownership chain down to natural persons: anyone holding the threshold share (directly or through layers), anyone exercising control by other means, and where no natural person qualifies, the senior managing official.</p>
      <h2>What we see companies get wrong</h2>
      <ul>
        <li>Declaring only the immediate shareholder — a foreign parent company is not a beneficial owner; the chain must reach individuals</li>
        <li>Forgetting updates — a share transfer, new investor or restructure triggers a fresh declaration, and late updates are where most penalties land</li>
        <li>Nominee layers with no disclosed principal — this is precisely the structure the rule targets; an undisclosed nominee arrangement is a liability, not a workaround</li>
      </ul>
      <h2>Keeping it clean</h2>
      <ul>
        <li>Keep an ownership chart on file that matches what was declared — inspectors compare the filing against the charter and shareholders' register</li>
        <li>Review the declaration at every corporate change, not annually</li>
        <li>For layered holding structures, identify the natural persons with real control early — control can run through voting agreements, not only share percentages</li>
      </ul>`,
  'pdpl-compliance-checklist-2026': `      <h2>A working implementation sequence</h2>
      <ul>
        <li><strong>Weeks 1–2 — data inventory.</strong> List what personal data you hold (customers, staff, website users), where it sits, who can access it, and whether it crosses borders. Sensitive categories (health, location, financial, children's data) get stricter handling.</li>
        <li><strong>Weeks 3–4 — lawful basis and notices.</strong> For each processing purpose, fix the legal basis — consent is not always required, but where it is, it must be informed and withdrawable. Update privacy notices and consent capture points to match.</li>
        <li><strong>Month 2 — contracts and transfers.</strong> Data-processing agreements with every vendor handling personal data (payroll provider, SaaS tools, marketing platforms). Cross-border transfers need an impact-assessment dossier filed within the deadline after first transfer.</li>
        <li><strong>Ongoing — operations.</strong> A request-handling procedure (access, correction, deletion, objection — with response deadlines), breach-notification readiness (regulator notice within the statutory window), staff training, and a responsible person or DPO where your processing scale requires one.</li>
      </ul>
      <div class="note">The PDPL took effect in January 2026 — the window for filing transfer dossiers and correcting practices is limited. A gap review now costs far less than a violation finding later.</div>`,
  'data-cross-border-transfer-vietnam': `      <h2>What counts as a cross-border transfer</h2>
      <p>The rule reaches further than most companies expect: sending customer records to a regional HQ, giving the parent company dashboard access, hosting HR data on a group server abroad, even routine SaaS usage where personal data of people in Vietnam is stored offshore. If personal data collected in Vietnam leaves the country — physically or by remote access — it is a transfer.</p>
      <h2>The compliance mechanics</h2>
      <ul>
        <li><strong>Transfer impact assessment.</strong> A documented dossier describing the data, purpose, destination and protection measures — prepared before transfer and filed with the authority within the statutory window.</li>
        <li><strong>Consent and notice.</strong> Data subjects must be told their data goes abroad; for sensitive data, consent requirements tighten.</li>
        <li><strong>Vendor chain.</strong> Your processor's sub-processors count too — a payroll tool that mirrors data to a third-country data centre is part of your transfer picture.</li>
      </ul>
      <h2>Practical shortcuts that do not work</h2>
      <ul>
        <li>Anonymising loosely — if re-identification is possible, it is still personal data</li>
        <li>Assuming intra-group transfers are exempt — they are not; group entities still need the dossier</li>
        <li>Relying on the vendor's own compliance — the obligation sits with you as the data controller</li>
      </ul>`,
  'global-minimum-tax-vietnam-qdmtt': `      <h2>Who is actually affected</h2>
      <p>The 15% global minimum tax applies to multinational groups with consolidated revenue of EUR 750 million or more in at least two of the last four years. Below that threshold, QDMTT does not touch you — most mid-size investors can stop reading. Above it, every Vietnamese entity and permanent establishment in the group becomes a potential top-up tax point.</p>
      <h2>What the mechanics look like</h2>
      <ul>
        <li><strong>Effective-rate computation.</strong> Each jurisdiction's covered taxes are divided by GloBE income — Vietnam entities paying below a 15% effective rate create a top-up.</li>
        <li><strong>QDMTT first.</strong> Vietnam collects the top-up on low-taxed local profits itself (that is the point of QDMTT), before the parent's jurisdiction applies the income-inclusion rule.</li>
        <li><strong>Incentive interaction.</strong> CIT holidays and preferential rates that pushed real rates below 15% are exactly what the rule recaptures — incentive value shrinks for in-scope groups, though payroll and tangible-asset substance carve-outs soften it.</li>
      </ul>
      <h2>What to have ready</h2>
      <ul>
        <li>Registration with the tax authority within the deadline for in-scope groups</li>
        <li>GloBE information-return coordination — usually filed at group level, but the Vietnamese entity supplies local data</li>
        <li>QDMTT return and payment by the applicable deadline for the fiscal year</li>
      </ul>`,
  'watch-vietnam-regulatory-changes-2027': `      <h2>The pipeline to track</h2>
      <ul>
        <li><strong>Investment Law implementation.</strong> The 2025 Law's guiding decrees and circulars continue rolling out — SIP procedures, ERC-first mechanics and termination triggers will be clarified in practice through 2027.</li>
        <li><strong>PDPL secondary rules.</strong> Guiding decrees on data-transfer dossiers, breach-notification format and sector rules (finance, telecoms, advertising) are still landing — expect tighter specifics.</li>
        <li><strong>Tax administration.</strong> E-invoicing scope expands and digital-filing integration deepens; the FCT treatment of cross-border digital services keeps evolving.</li>
        <li><strong>Labour.</strong> Social-insurance implementation under the 2024 Law matures — contribution base and withdrawal mechanics are watched closely by employers.</li>
        <li><strong>Enterprise law.</strong> UBO reporting detail, e-governance filings and corporate-registry digitisation continue to tighten.</li>
      </ul>
      <h2>How we track it for clients</h2>
      <p>We watch decree and circular issuance at source rather than English-language summaries — a filing obligation that appears in a circular can be effective within weeks. If you run a Vietnamese entity, the practical habit is a quarterly regulatory check: what issued, does it touch us, by when.</p>`,
  'export-vat-refund-vietnam': `      <h2>When the refund is actually available</h2>
      <p>Exporters accumulate input VAT on materials, equipment and services, but output VAT on exports is zero-rated — so credit builds up. The refund route exists, but it is documentation-driven: customs declarations, export contracts, payment evidence through the bank and purchase invoices must all reconcile. Where the file is weak, the claim stalls or is converted to a long carry-forward.</p>
      <h2>The two realistic paths</h2>
      <ul>
        <li><strong>Monthly/quarterly refund claim</strong> — for exporters meeting the revenue-mix and documentation conditions; faster, but scrutinised.</li>
        <li><strong>Carry-forward offset</strong> — the credit simply offsets future VAT liabilities; zero risk, but cash sits in the tax account.</li>
      </ul>
      <h2>What we see slow claims down</h2>
      <ul>
        <li>Export proceeds received outside the company's own bank account — breaks the payment trail</li>
        <li>Customs-declaration mismatches — HS codes, quantities or values that do not tie to contracts and invoices</li>
        <li>Mixed domestic/export sales not separated in the books</li>
      </ul>`,
};

const FILES = {
  'charter-capital-increase-vietnam': 'content/company-setup.js',
  'ubo-declaration-procedure-vietnam': 'content/company-setup.js',
  'pdpl-compliance-checklist-2026': 'content/data-technology.js',
  'data-cross-border-transfer-vietnam': 'content/data-technology.js',
  'global-minimum-tax-vietnam-qdmtt': 'content/tax-accounting.js',
  'watch-vietnam-regulatory-changes-2027': 'content/tax-accounting.js',
  'export-vat-refund-vietnam': 'content/trade-customs.js',
};

for (const [slug, add] of Object.entries(ADDS)) {
  const f = FILES[slug];
  let s = fs.readFileSync(f, 'utf8');
  const i = s.indexOf('slug: `' + slug + '`');
  if (i < 0) { console.log('MISS', slug); continue; }
  const j = s.indexOf('  ctaH2:', i);
  if (j < 0) { console.log('NOCTA', slug); continue; }
  const bodyEnd = s.lastIndexOf('`,', j);
  if (bodyEnd <= i) { console.log('NOBODYEND', slug); continue; }
  s = s.slice(0, bodyEnd) + add + '\n' + s.slice(bodyEnd);
  fs.writeFileSync(f, s);
  console.log('patched', slug);
}
