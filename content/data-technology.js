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
      </ul>      <h2>A working implementation sequence</h2>
      <ul>
        <li><strong>Weeks 1–2 — data inventory.</strong> List what personal data you hold (customers, staff, website users), where it sits, who can access it, and whether it crosses borders. Sensitive categories (health, location, financial, children's data) get stricter handling.</li>
        <li><strong>Weeks 3–4 — lawful basis and notices.</strong> For each processing purpose, fix the legal basis — consent is not always required, but where it is, it must be informed and withdrawable. Update privacy notices and consent capture points to match.</li>
        <li><strong>Month 2 — contracts and transfers.</strong> Data-processing agreements with every vendor handling personal data (payroll provider, SaaS tools, marketing platforms). Cross-border transfers need an impact-assessment dossier filed within the deadline after first transfer.</li>
        <li><strong>Ongoing — operations.</strong> A request-handling procedure (access, correction, deletion, objection — with response deadlines), breach-notification readiness (regulator notice within the statutory window), staff training, and a responsible person or DPO where your processing scale requires one.</li>
      </ul>
      <div class="note">The PDPL took effect in January 2026 — the window for filing transfer dossiers and correcting practices is limited. A gap review now costs far less than a violation finding later.</div>
`,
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
      </ul>      <h2>What counts as a cross-border transfer</h2>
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
      </ul>
`,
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
},

{
  slug: `7-mistakes-to-avoid-when-hiring-software-developers-in-vietnam`,
  cat: `data-technology`,
  cardT: `7 Mistakes To Avoid When Hiring Software Developers In Vietnam`,
  cardD: `Vietnam has become the primary source for software developers in Southeast Asia.`,
  title: `7 Mistakes To Avoid When Hiring Software Developers In Vietnam — TTH Business`,
  h1: `7 Mistakes To Avoid When Hiring Software Developers In Vietnam`,
  lead: `Vietnam has become the primary source for software developers in Southeast Asia.`,
  body: `
      <p>Vietnam has become the primary source for software developers in Southeast Asia.</p>
      <p>However, keep in mind that Vietnam is not India. Vietnamese developers are not as experienced in selling their skills and finding the top talents requires a different approach.</p>
      <p>Whether you are hiring developers remotely or planning to set up local operations, you can make the hiring process more efficient. Avoid these common mistakes when hiring software developers in Vietnam.</p>
      <h2>Mistake #1: Relying on Free Job Portals when Hiring Software Developers in Vietnam</h2>
      <p>You could try posting vacancies in free job portals, but it’s unlikely you will find the top candidates this way. The bigger local job portals will get you better candidates but usually require you to have a local legal entity including a local address and a phone number.</p>
      <p>Working with a local recruiter like TTH Business gives you access to our database and network of software developers in Vietnam without having to set up a local company.</p>
      <h2>Mistake #2: Interviewing candidates without pre-screening</h2>
      <p>A good recruiter can easily find 20 or even 30 profiles matching your requirements. Interviewing all of these candidates would take up a lot of time. A better way to do this is to have a recruiter pre-screening the candidates.</p>
      <p>During pre-screening, the recruiter will have an initial interview and validate the basic claims made by the candidates and how interested they are in the job. It’s also common to ask for the candidate’s salary expectations at this stage.</p>
      <p>The recruiter will send pre-screening notes for your review. This will allow you to prioritize and interview only the most promising candidates.</p>
      <p>Learn more about hiring remote developers from Asia.</p>
      <h2>Mistake #3: Hiring Software Developers Based on Their Resume Only</h2>
      <p>Some people may have great resumes and ace all your interview questions. But later on, you find out that they just packaged themselves well. Or the opposite - a skilled candidate may be terrible at presenting their skills. When hiring a software developer or any IT role, a test assignment will usually tell you much more about the candidate than the interview itself.</p>
      <p>The use of a recruiter also gives candidates the impression that your company is serious about hiring a software developer. They are more likely to invest their time in your test assignment if they can see how serious you are. As such, you will see more completed test assignments.</p>
      <h2>Mistake #4: Making an offer without understanding the local salary standards</h2>
      <p>Your objective should be to pay competitive market rates. However, you can only do that by knowing what are the local salary standards for similar positions.</p>
      <p>You need to be cautious when candidates ask for less than the market standard. Good developers know their value. If they ask for less than the market rate, they likely don’t have the qualifications you asked for or have some other issues you won’t want to deal with later on such as having another 40-hours a week side project.</p>
      <p>Asking for a rate higher than the market standard is more than a negotiation tactic. As a foreign company, some candidates will try to ask for a salary that is much higher. Based on TTH Business’s experience, these candidates are also likely to start looking for a new job right after they join your company. They usually try to find a VC-funded local startup scaling at any cost and use your company as a stepping stone to ask for more salary.</p>
      <p>Our recruiters will advise you on the reasonable salary range for your desired skills and experience level. This ensures that you will attract highly qualified developers to work for you.</p>
      <h2>Mistake #5: Not Understanding Local Employment Regulations in Vietnam</h2>
      <p>Being a foreign company does not exempt you from following local laws and regulations. For example, in Vietnam, companies tend to pay employees a TET (Vietnamese New Year) bonus. This is a 13th salary paid to employees before Lunar New Year. It's not mandatory by law but unless you agree otherwise, your employee will assume they get it.</p>
      <p>Employees expect this on top of any other bonuses you give them so consider this when discussing the job offer. When the candidate mentions their expected monthly salary, multiply the amount by 13 to get the annual salary.</p>
      <p>It's also good to know the regular working hours, annual leaves, and paid holidays when preparing an employment contract.</p>
      <p>Our consultants will be glad to further discuss employment standards in Vietnam.</p>
      <h2>Mistake #6: Signing unprofessional employment contracts</h2>
      <p>Foreign employers commonly make the following mistakes when it comes to employment contracts.</p>
      <ul>
        <li>Signing a permanent contract right away. You do not need to enter a long-term contract immediately. Have your employee sign a probationary contract. The maximum probation period in Vietnam is 2 months. This gives you time to assess the employee on the job and is much more flexible than the permanent contract.</li>
        <li>Not having the contract in Vietnamese. In Vietnam, documents submitted to authorities have to be in Vietnamese. As such, you will need a Vietnamese contract in case you run into any legal issues with your employee.</li>
        <li>Adding clauses to the employment contract. Put non-compete, confidentiality, and non-solicitation clauses in a separate, internal document. Such clauses make employment contracts difficult to uphold in court.</li>
      </ul>
      <p>If all of that seems overwhelming then remember that TTH Business will be your local HR support. We will ensure that the contract is fair for you and the employee and complies with local laws.</p>
      <h2>Mistake #7: Thinking You Need to Set Up a Company when Hiring Software Developers in Vietnam</h2>
      <p>Many employers think you need to set up a legal entity in Vietnam to hire employees, but that is not the case. With an employer of record, you don’t need a local company when hiring software developers in Vietnam.</p>
      <p>An employer of record is legally responsible for another company’s employees. Simply put, as your employer of record, TTH Business can hire employees in Vietnam on your behalf.</p>
      <p>We will source and hire software developers based on your requirements and with your approval. We will also take care of payroll management and tax compliance. If you have specific requirements for your developer’s equipment, we will make arrangements for that. We will also make space for your employee in our office should you require that.</p>
      <p>Having us as your employer of record is an easy way to hire software engineers in Vietnam. Get in touch with us by filling out the form below or sending an email to vietnam@TTH Business.com. Share thisX / TwitterLinkedInLink copiedAbout the authorGrace PatelEditorial TeamMore from Grace→Continue reading</p>
      <h2>More from our Vietnam coverage.</h2>
      <p>Pieces on adjacent topics from the rest of the archive.Vietnam</p>
      <h3>Common Mistakes To Avoid When Setting Up A Company In Vietnam</h3>
      <p>Sarah Paul→Vietnam</p>
      <h3>When to Set Up a Local Company in Vietnam Instead of a Foreign Company</h3>
      <p>Amira Jeffrey→Vietnam</p>
      <h3>Vietnam’s Tax Incentives for IT Companies: Criteria and Application Process</h3>
      <p>Sarah Paul→Local team in Vietnam</p>
      <h2>Setting up in Vietnam?</h2>
      <p>A 30-minute call with the team that does the work. We will talk through your sector, structure, and timeline.</p>
      `,
  ctaH2: `Need help with this in Vietnam?`,
  ctaP: `Send us your question — we will point you at the right path.`,
},
];
