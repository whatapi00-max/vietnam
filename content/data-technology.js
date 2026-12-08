// TTH Business articles — category: data-technology
// 5 articles. Edit any field freely; run "node generate.js" to rebuild the site.
// body = raw HTML inside .prose (use h2 / p / ul / li / .note).
module.exports = [
{
  slug: `pdpl-compliance-checklist-2026`,
  cat: `data-technology`,
  cardT: `Personal Data Protection Law 2026: Compliance Checklist`,
  cardD: `The PDPL in force from January 2026 — what businesses must do about consent, impact assessment, transfers and breach duties.`,
  title: `Personal Data Protection Law 2026: Compliance Checklist — TTH Business`,
  h1: `Personal Data Protection Law 2026: Compliance Checklist`,
  lead: `Vietnam’s first comprehensive data protection law is in force from January 2026 — this is the checklist of what businesses must actually do.`,
  body: `
      <p><em>The Personal Data Protection Law applies from 1 January 2026 — implementing guidance continues to land through the year.</em></p>
      <h2>Who it covers</h2>
      <p>Any organisation processing personal data of individuals in Vietnam — including foreign companies targeting or handling data of people in Vietnam. Employee data, customer data, user data: all in scope.</p>
      <h2>The compliance checklist</h2>
      <ul>
        <li><strong>Map your data</strong> — what personal data you hold, where it flows, who touches it</li>
        <li><strong>Lawful basis and consent</strong> — consent requirements are tighter; marketing use especially needs clean consent records</li>
        <li><strong>Notices</strong> — privacy notices that say what you actually do, in language data subjects can understand</li>
        <li><strong>Impact assessment</strong> — data protection impact assessment filings apply to many processing activities</li>
        <li><strong>Cross-border transfers</strong> — transfers abroad face assessment and documentation duties</li>
        <li><strong>Breach handling</strong> — notification duties when personal data is breached</li>
        <li><strong>Sensitive data</strong> — special-category data (health, biometric, location and more) carries heavier requirements</li>
        <li><strong>Personnel</strong> — data protection roles/structures expected for material processing operations</li>
      </ul>
      <h2>Sanctions context</h2>
      <ul>
        <li>Fines and enforcement powers are real under the new law — regulator attention starts where consumer-facing data is processed at scale</li>
        <li>Existing Decree 13 practices remain the foundation — the law builds on, rather than replaces, that base</li>
      </ul>`,
  ctaH2: `Need a PDPL readiness check?`,
  ctaP: `Tell us what data you process — we will flag your must-do items.`,
},

{
  slug: `data-cross-border-transfer-vietnam`,
  cat: `data-technology`,
  cardT: `Cross-Border Data Transfers From Vietnam`,
  cardD: `Moving personal data of people in Vietnam abroad — assessment duties, documentation and the structures that complicate it.`,
  title: `Cross-Border Data Transfers From Vietnam — TTH Business`,
  h1: `Cross-Border Data Transfers From Vietnam`,
  lead: `Sending personal data of people in Vietnam to overseas servers or group companies now carries formal duties.`,
  body: `
      <h2>What counts as a cross-border transfer</h2>
      <ul>
        <li>Storing data on overseas cloud regions</li>
        <li>Sharing customer or employee data with foreign group entities</li>
        <li>Remote access by offshore teams to Vietnam-held personal data</li>
        <li>Routing through global SaaS platforms hosted outside Vietnam</li>
      </ul>
      <h2>The duties</h2>
      <ul>
        <li>Transfer impact assessment documenting the flow, the purpose and the protections</li>
        <li>Consent covering the transfer where consent is the basis</li>
        <li>Documentation kept available for the authority</li>
      </ul>
      <h2>Structures that complicate compliance</h2>
      <ul>
        <li>Global CRM/ERP platforms storing Vietnam customer data abroad by default</li>
        <li>Regional shared-service centres processing Vietnam payroll data offshore</li>
        <li>Marketing stacks exporting user data to foreign ad platforms</li>
      </ul>
      <h2>Practical approach</h2>
      <ul>
        <li>Map every outbound data flow before the authorities ask</li>
        <li>Prepare the transfer impact assessment per flow type rather than per vendor panic</li>
        <li>Consider Vietnam-region hosting where feasible — it removes a recurring compliance task</li>
      </ul>`,
  ctaH2: `Moving data offshore?`,
  ctaP: `Describe the flows — we will outline the assessment duties.`,
},

{
  slug: `saas-software-business-vietnam`,
  cat: `data-technology`,
  cardT: `Running a Software/SaaS Business in Vietnam`,
  cardD: `Entity options, business lines, taxes and data points for foreign software companies selling into or building in Vietnam.`,
  title: `Running a Software/SaaS Business in Vietnam — TTH Business`,
  h1: `Running a Software/SaaS Business in Vietnam`,
  lead: `Selling software into Vietnam and building software in Vietnam are different setups — here is what each involves.`,
  body: `
      <h2>Selling into Vietnam from abroad</h2>
      <ul>
        <li>No entity needed to sell B2B software cross-border — but your Vietnamese customer withholds foreign contractor tax on payments</li>
        <li>Selling to consumers or running platform services can pull you into e-commerce VAT registration duties even without an entity</li>
        <li>Permanent-establishment risk exists where people on the ground habitually close contracts</li>
      </ul>
      <h2>Building in Vietnam</h2>
      <ul>
        <li>An LLC with software production/IT services business lines is the standard vehicle</li>
        <li>Dev centres serving the group trigger transfer pricing documentation duties from the start — cost-plus intercompany contracts are the usual model</li>
        <li>Foreign tech hires qualify under expert/technical permit categories; the document chain still rules the timeline</li>
      </ul>
      <h2>Product-side obligations</h2>
      <ul>
        <li>Personal data protection duties under the 2026 PDPL if your product processes user data</li>
        <li>Certain online service categories carry licence or notification duties — content, social and telecom-adjacent services especially</li>
        <li>IP protection: register software copyright and trademarks locally for enforcement leverage</li>
      </ul>`,
  ctaH2: `Launching a software operation?`,
  ctaP: `Tell us the model — we will map entity, tax and data obligations.`,
},

{
  slug: `fintech-company-vietnam-foreign-ownership`,
  cat: `data-technology`,
  cardT: `Fintech Companies in Vietnam: Ownership and Licences`,
  cardD: `Payment services, lending platforms and financial-adjacent tech — what foreign fintech founders can and cannot own.`,
  title: `Fintech Companies in Vietnam — TTH Business`,
  h1: `Fintech Companies in Vietnam: Ownership and Licences`,
  lead: `Fintech sits in regulated territory — the tech layer is open, but the financial activity underneath often needs a State Bank licence.`,
  body: `
      <h2>What is genuinely open</h2>
      <ul>
        <li>Software development, SaaS, back-office tech sold to banks and financial institutions</li>
        <li>Tools and infrastructure — where you sell technology, not financial services</li>
      </ul>
      <h2>What is regulated</h2>
      <ul>
        <li><strong>Payment services</strong> — intermediary payment services (e-wallets, gateways, switching) require a State Bank of Vietnam licence, and foreign ownership in those entities is constrained in practice</li>
        <li><strong>Lending and credit</strong> — lending activity sits in regulated territory; pure peer-to-peer models face scrutiny</li>
        <li><strong>Securities, insurance, fund services</strong> — each carries its own regulator and licensing regime</li>
      </ul>
      <h2>Structures founders actually use</h2>
        <li>A Vietnam tech company serving overseas licensed entities — the regulated activity stays offshore or with licensed partners</li>
        <li>Partnership with licensed local institutions — you supply the tech, they hold the licence</li>
        <li>Direct licensing where the model qualifies — slower and heavier, but real</li>
      <h2>Before committing</h2>
      <ul>
        <li>Classify what your product actually does — moving money, holding money, advising, or just software</li>
        <li>Check whether the regulator treats your model as licensed activity — this is the question that decides structure</li>
      </ul>`,
  ctaH2: `Building fintech for Vietnam?`,
  ctaP: `Describe the product flow — we will map which licence layer applies.`,
},

{
  slug: `cloud-computing-business-vietnam-setup`,
  cat: `data-technology`,
  cardT: `Cloud Computing Business in Vietnam: Setup Rules`,
  cardD: `Foreign ownership structures for cloud and data services — WTO commitments, telecoms overlay and the data-localisation angle.`,
  title: `Cloud Computing Business in Vietnam — TTH Business`,
  h1: `Cloud Computing Business in Vietnam: Setup Rules`,
  lead: `Selling cloud services into Vietnam touches telecoms regulation — the entity structure depends on whether you host, resell, or just write software.`,
  body: `
      <h2>Three different models, three different answers</h2>
      <ul>
        <li><strong>Software/SaaS</strong> — selling applications cross-border or through a local entity; largely open to foreign ownership</li>
        <li><strong>Data centre / hosting</strong> — operating data centres and hosting services sits under telecoms-related rules with ownership restrictions and licensing</li>
        <li><strong>Reseller/cloud services provision</strong> — reselling capacity or providing cloud services to Vietnamese customers can pull in telecom-adjacent obligations</li>
      </ul>
      <h2>The telecoms overlay</h2>
      <ul>
        <li>Telecom services in Vietnam are a conditional line — foreign participation is capped and needs agreement-type arrangements in many cases</li>
        <li>Whether "cloud service" counts as telecom service depends on the service definition — this classification drives everything</li>
      </ul>
      <h2>The data angle</h2>
      <ul>
        <li>Cybersecurity rules push certain data categories toward local storage — foreign cloud providers serving Vietnam users should know which data they must host where</li>
        <li>The 2026 data protection law adds processing and transfer duties on top</li>
      </ul>
      <h2>Practical setups</h2>
      <ul>
        <li>Vietnam LLC selling software and professional services — the common, workable route</li>
        <li>Partnering with licensed local infrastructure providers for hosting-heavy models</li>
      </ul>`,
  ctaH2: `Planning a cloud or data business?`,
  ctaP: `Tell us the service model — we will classify the regulatory treatment.`,
}
];
