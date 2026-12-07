/* Additional insights articles for TTH Business.
 * Each entry: { slug, cat, cardT, cardD, title, h1, lead, body, ctaH2?, ctaP? }
 * body = raw inner HTML placed inside .prose (h2/p/ul/li/.note).
 * cat must match a key in CATS in generate.js.
 * All copy is original; regulatory references are stated generally —
 * readers are directed to confirm current rules for their case.
 */

module.exports.EXTRA_ARTICLES = [

{ slug: 'fdi-market-entry-checklist-2026', cat: 'fdi-market-entry',
  cardT: 'Vietnam FDI Entry Checklist for 2026',
  cardD: 'The decisions, documents and approvals a foreign investor should have in place before filing an investment project in 2026.',
  title: 'Vietnam FDI Entry Checklist 2026 — TTH Business',
  h1: 'Vietnam FDI Entry Checklist for 2026',
  lead: 'Everything that should be settled before your investment application goes in.',
  body: `
      <p><em>Orientation guide for the 2026 regulatory environment.</em></p>
      <h2>Decide before you file</h2>
      <ul>
        <li><strong>Business lines</strong> — confirm each activity you will register and whether it is conditional or capped for foreign ownership</li>
        <li><strong>Entity type</strong> — LLC, JSC, representative office or branch; the choice fixes your governance and tax profile</li>
        <li><strong>Capital plan</strong> — charter capital that credibly funds the plan plus how it will be contributed and through which account</li>
        <li><strong>Location</strong> — registered address secured; province choice affects incentives and authority familiarity with your sector</li>
        <li><strong>Legal representative</strong> — at least one must reside in Vietnam</li>
      </ul>
      <h2>Documents to prepare early</h2>
      <ul>
        <li>Investor corporate documents — notarised and legalised (or apostilled where the convention now applies)</li>
        <li>Financial capacity evidence for the declared capital</li>
        <li>Passport and personal details for legal representatives</li>
        <li>Lease or address documentation for the registered office</li>
      </ul>
      <h2>2026 watch points</h2>
      <ul>
        <li>The updated Law on Investment regime now governs project approvals — milestone discipline matters because prolonged inactivity can put a project at risk of termination</li>
        <li>Beneficial-owner declarations accompany registration — have your ownership chain mapped to individuals before filing</li>
        <li>Guiding decrees and circulars continue to roll out through 2026; check the latest implementing rules at filing time</li>
      </ul>`,
  ctaH2: 'Starting an FDI entry in 2026?', ctaP: 'Send us your activity list — we will flag conditions and map the sequence.' },

{ slug: 'conditional-business-lines-vietnam', cat: 'fdi-market-entry',
  cardT: 'Conditional Business Lines and Foreign Ownership Caps in Vietnam',
  cardD: 'Which activities are conditional for foreign investors, how ownership caps work, and how to check your line before filing.',
  title: 'Conditional Business Lines & Ownership Caps in Vietnam — TTH Business',
  h1: 'Conditional Business Lines and Foreign Ownership Caps',
  lead: 'Your registered activities decide the approvals, the caps — and sometimes whether 100% foreign ownership is possible at all.',
  body: `
      <p><em>General framework — the restricted-activity lists are updated periodically; verify the current schedule.</em></p>
      <h2>Three classes of activity</h2>
      <ul>
        <li><strong>Unconditional</strong> — open to 100% foreign ownership with standard registration</li>
        <li><strong>Conditional</strong> — permitted but requiring specific licences, capital, qualifications or approvals</li>
        <li><strong>Restricted or capped</strong> — foreign ownership limited by percentage, requiring a joint venture or local partner</li>
      </ul>
      <h2>Where caps commonly appear</h2>
      <ul>
        <li>Logistics sub-sectors, advertising, telecommunications-adjacent services</li>
        <li>Education and healthcare institutions</li>
        <li>Certain distribution and retail activities</li>
        <li>Sectors under WTO-plus or treaty-specific commitments — FTAs can open lines that the default schedule keeps conditional</li>
      </ul>
      <h2>How to check your activity</h2>
      <ul>
        <li>Map your activities to Vietnam's business-line taxonomy first — the registered wording matters</li>
        <li>Check international commitments (WTO schedule, FTAs) plus domestic conditional-business lists</li>
        <li>Where a cap applies, the JV structure must be designed before filing — retrofitting is painful</li>
      </ul>
      <div class="note">
        Tell us what you plan to do in Vietnam — we will classify each activity and identify caps or licence conditions before you commit to a structure.
      </div>`,
  ctaH2: 'Is your activity conditional?', ctaP: 'Send us a description — we will check the ownership position and licence stack.' },

{ slug: 'investment-law-2025-fdi-changes', cat: 'fdi-market-entry',
  cardT: 'What the New Law on Investment Changes for FDI Projects',
  cardD: 'The updated investment regime: stricter milestone discipline, project termination triggers and what investors should do differently.',
  title: 'New Law on Investment: What Changes for FDI Projects — TTH Business',
  h1: 'What the New Law on Investment Changes for FDI Projects',
  lead: 'The updated investment framework raises the cost of sitting still — timelines and milestones now carry real consequences.',
  body: `
      <p><em>Overview of the reformed investment regime taking effect into 2026 — implementing decrees continue to clarify details.</em></p>
      <h2>The direction of the reform</h2>
      <p>Vietnam's updated Law on Investment tightens the discipline around registered projects. The headline message for investors: an IRC is no longer something you can hold passively — authorities now have clearer grounds to terminate projects that stall.</p>
      <h2>Key themes for investors</h2>
      <ul>
        <li><strong>Implementation milestones matter.</strong> Schedules declared at registration are monitored; long delays can expose the project to termination procedures</li>
        <li><strong>Capital contribution discipline.</strong> Failure to deploy capital or meet committed progress is a termination risk factor</li>
        <li><strong>Nominee and hidden-ownership arrangements</strong> face explicit scrutiny — structures designed to conceal the real investor are a named risk area</li>
        <li><strong>Extensions are possible but formal</strong> — extensions must be sought through the proper channel before deadlines lapse</li>
      </ul>
      <h2>What investors should do now</h2>
      <ul>
        <li>Audit dormant or slow-moving registered projects before the authority does</li>
        <li>Document progress evidence: capital contributions, leases, contracts, filings</li>
        <li>If a project cannot proceed on schedule, apply for adjustment or extension rather than letting deadlines pass silently</li>
      </ul>`,
  ctaH2: 'Holding a stalled project?', ctaP: 'Tell us the project status — we will assess the exposure and the options.' },

{ slug: 'vietnam-project-termination-article-36', cat: 'fdi-market-entry',
  cardT: 'Investment Project Termination Risks Under the New Regime',
  cardD: 'When Vietnamese authorities can terminate an investment project — delay, inactivity and nominee triggers foreign investors should know.',
  title: 'Investment Project Termination Risks in Vietnam — TTH Business',
  h1: 'Investment Project Termination Risks Under the New Regime',
  lead: 'A registered project can now be terminated for inactivity — here is what triggers it and how to protect yours.',
  body: `
      <p><em>Compliance alert — relevant to investors holding registered projects that are delayed or dormant.</em></p>
      <h2>The core risk</h2>
      <p>Under the reformed investment framework, an investment project that fails to implement for a prolonged period may be terminated by the registration authority. Delay alone — past the thresholds the law and its guidance set — can be enough; no misconduct is required.</p>
      <h2>Typical termination triggers</h2>
      <ul>
        <li>Exceeding the permitted implementation delay without an approved extension</li>
        <li>Failure to contribute or deploy committed capital within required periods</li>
        <li>Project suspension beyond allowed duration</li>
        <li>Arrangements where the registered investor is not the real investor — nominee structures</li>
      </ul>
      <h2>What termination means in practice</h2>
      <ul>
        <li>The IRC is revoked; the project cannot lawfully continue</li>
        <li>Associated licences and entity status may follow</li>
        <li>Land and site arrangements tied to the project can unravel</li>
      </ul>
      <h2>How to protect an active project</h2>
      <ul>
        <li>Track every declared milestone against actual progress</li>
        <li>File adjustment or extension applications before lapsing — authorities respond better to foresight than to explanation after the fact</li>
        <li>Keep evidence of implementation on file: remittances, contracts, site works, authority correspondence</li>
      </ul>`,
  ctaH2: 'Is your project at risk?', ctaP: 'Describe the project and its timeline — we will tell you what to file and when.' },

{ slug: 'nominee-arrangements-vietnam-risks', cat: 'fdi-market-entry',
  cardT: 'Nominee Arrangements in Vietnam: The Legal Risk',
  cardD: 'Why nominee shareholder structures are a named enforcement target under the updated investment regime — and the lawful alternatives.',
  title: 'Nominee Arrangements in Vietnam: The Legal Risk — TTH Business',
  h1: 'Nominee Arrangements in Vietnam: The Legal Risk',
  lead: 'Using a local name to hold shares for a foreign investor is not a grey area anymore — it is a named ground for project termination.',
  body: `
      <p><em>Risk advisory — for investors using, or being offered, nominee structures.</em></p>
      <h2>What a nominee arrangement is</h2>
      <p>A structure where a Vietnamese national or entity holds shares on paper while a foreign party funds and controls the company through side agreements. Historically used to enter capped sectors, it has always sat outside the law — the updated framework now makes enforcement explicit.</p>
      <h2>Why the risk is higher now</h2>
      <ul>
        <li>The updated investment regime lists hidden-ownership arrangements among grounds for terminating a project</li>
        <li>Beneficial-owner reporting forces the real control chain to be declared — inconsistencies surface</li>
        <li>Courts do not protect side agreements designed to circumvent ownership rules: the "beneficial investor" has no reliable enforcement if the nominee turns</li>
      </ul>
      <h2>Lawful alternatives</h2>
      <ul>
        <li>A compliant joint venture with real negotiated protections</li>
        <li>Restructuring into a line where 100% foreign ownership is permitted</li>
        <li>Contract-based distribution or agency arrangements that do not fake ownership</li>
      </ul>
      <div class="note">
        If your structure involves a nominee, address it before the reporting regime forces it to the surface — restructuring is far easier before a termination proceeding than after.
      </div>`,
  ctaH2: 'Worried about an existing structure?', ctaP: 'Describe it confidentially — we will outline lawful restructuring options.' },

{ slug: 'company-dissolution-vietnam-process', cat: 'company-setup',
  cardT: 'Dissolving a Company in Vietnam: The Process',
  cardD: 'How to close a Vietnamese entity properly — tax clearance, employee settlement, authority sequence and realistic timeline.',
  title: 'Dissolving a Company in Vietnam: The Process — TTH Business',
  h1: 'Dissolving a Company in Vietnam: The Process',
  lead: 'Closing properly takes months, not weeks — and the tax clearance is the step that decides the timeline.',
  body: `
      <h2>The dissolution sequence</h2>
      <ul>
        <li><strong>Resolution</strong> — owners approve dissolution and appoint the person handling it</li>
        <li><strong>Notice to authorities</strong> — business registration authority, tax office, customs (if registered), social insurance</li>
        <li><strong>Creditor and employee settlement</strong> — contracts terminated, salaries and severance paid, debts settled</li>
        <li><strong>Tax finalisation</strong> — final returns, invoice destruction, tax clearance certificate from the tax authority</li>
        <li><strong>Deregistration</strong> — ERC cancellation; capital account closure; repatriation of remaining capital abroad</li>
      </ul>
      <h2>Where dissolutions stall</h2>
      <ul>
        <li><strong>Tax clearance.</strong> The tax authority reviews the full history — open filings, e-invoice issues or unexplained transactions extend it significantly</li>
        <li><strong>Customs.</strong> Companies that imported under preferences must prove conditions were met or settle duties</li>
        <li><strong>Undischarged obligations.</strong> Insurance arrears, employee claims or contracts still running</li>
      </ul>
      <h2>Timeline and practical notes</h2>
      <ul>
        <li>A clean, simple LLC can close in roughly 4–9 months; history-heavy companies take longer</li>
        <li>Alternative: transferring the company by selling shares is often faster than dissolving — the entity simply changes hands</li>
        <li>Until deregistration completes, reporting obligations continue — keep filing or the file dirties itself</li>
      </ul>`,
  ctaH2: 'Closing or exiting a Vietnam entity?', ctaP: 'Tell us the entity status — we will map the fastest lawful exit.' },

{ slug: 'charter-capital-increase-vietnam', cat: 'company-setup',
  cardT: 'Increasing or Reducing Charter Capital in Vietnam',
  cardD: 'The procedure for changing charter capital in a Vietnamese company — resolutions, filings, timelines and the traps.',
  title: 'Changing Charter Capital in Vietnam — TTH Business',
  h1: 'Increasing or Reducing Charter Capital in Vietnam',
  lead: 'Capital changes are routine filings — with a few traps around contribution proof and timing.',
  body: `
      <h2>Increasing charter capital</h2>
      <ul>
        <li>Member/owner resolution approving the increase and the new amount</li>
        <li>For FDI companies: adjustment to the investment registration first where required, then the enterprise registration amendment</li>
        <li>Contribution must be made through the capital account within the statutory window after the change is registered</li>
        <li>Evidence of contribution is filed/kept — bank statements through the DICA</li>
      </ul>
      <h2>Reducing charter capital</h2>
      <ul>
        <li>Permitted only in defined cases — e.g., capital not fully contributed in time, or return of capital under statutory conditions</li>
        <li>Creditor protection rules apply — reductions must not prejudice outstanding debts</li>
        <li>Reflection on financial statements matters: the reduction must reconcile with contributed capital actually on the books</li>
      </ul>
      <h2>Common mistakes</h2>
      <ul>
        <li>Registering the increase but missing the contribution deadline — the company then carries a deficit between declared and actual capital</li>
        <li>Contributing through the wrong bank account, breaking the paper trail</li>
        <li>Forgetting that capital changes may cascade into licence, tax and bank updates</li>
      </ul>`,
  ctaH2: 'Planning a capital change?', ctaP: 'Tell us current and target capital — we will sequence the filings.' },

{ slug: 'legal-representative-rules-vietnam', cat: 'company-setup',
  cardT: 'Legal Representative Requirements in Vietnam',
  cardD: 'What a legal representative is, the residency rule, how many you need, and what happens if yours leaves Vietnam.',
  title: 'Legal Representative Requirements in Vietnam — TTH Business',
  h1: 'Legal Representative Requirements in Vietnam',
  lead: 'Every company needs at least one legal representative residing in Vietnam — plan for travel and succession before it becomes urgent.',
  body: `
      <h2>Who the legal representative is</h2>
      <p>The legal representative is the individual who exercises the company's rights and obligations — the person whose signature binds the entity toward authorities and counterparties. Companies may appoint more than one and divide authority by charter.</p>
      <h2>The residency rule</h2>
      <ul>
        <li>At least one legal representative must reside in Vietnam</li>
        <li>If the sole legal representative leaves Vietnam, they must authorise another resident individual in writing — and the authority should be genuine, not cosmetic</li>
        <li>A company with no resident legal representative faces practical and compliance problems: filings, bank operations and authority correspondence all assume someone is reachable locally</li>
      </ul>
      <h2>Risk points for foreign owners</h2>
      <ul>
        <li>An absent legal representative with informal delegation creates signature and authority disputes</li>
        <li>Changing legal representative is an ERC amendment — plan it before departure, not during a crisis</li>
        <li>Division-of-authority charters for multiple legal representatives should match how the company actually signs</li>
      </ul>`,
  ctaH2: 'Legal rep questions?', ctaP: 'Tell us your structure — we will confirm the compliant setup.' },

{ slug: 'registered-address-rules-fdi-vietnam', cat: 'company-setup',
  cardT: 'Registered Address Rules for FDI Companies in Vietnam',
  cardD: 'What counts as a valid registered address, why virtual offices are restricted, and what happens when you move.',
  title: 'Registered Address Rules for FDI Companies in Vietnam — TTH Business',
  h1: 'Registered Address Rules for FDI Companies in Vietnam',
  lead: 'Your registered address is not a formality — it decides your tax office, your licensing authority and your filing obligations.',
  body: `
      <h2>What the address must be</h2>
      <ul>
        <li>A real, locatable address with documentation — lease or property right evidence</li>
        <li>Not a residential apartment (apartment addresses are restricted for company registration)</li>
        <li>Virtual office addresses are restricted for foreign-invested enterprises in practice — authorities increasingly require demonstrable premises</li>
      </ul>
      <h2>Why the choice matters</h2>
      <ul>
        <li><strong>Tax office assignment.</strong> The managing tax authority follows the registered district — moving districts means transferring your tax file</li>
        <li><strong>Licensing authority.</strong> Sector licences are processed by authorities where you are registered</li>
        <li><strong>Inspection reality.</strong> Authorities may verify the address — a registered office nobody occupies invites questions</li>
      </ul>
      <h2>Moving address</h2>
      <ul>
        <li>Within the same district: straightforward ERC amendment</li>
        <li>Across districts: triggers tax office transfer — your file, liabilities and invoice status move; expect scrutiny of the tax history</li>
        <li>Update the change everywhere: bank, customs, insurance, licences, contracts</li>
      </ul>`,
  ctaH2: 'Moving or choosing an address?', ctaP: 'Tell us the districts involved — we will flag the transfer implications.' },

{ slug: 'ubo-declaration-procedure-vietnam', cat: 'company-setup',
  cardT: 'How to File the Beneficial Owner Declaration',
  cardD: 'The mechanics of UBO reporting under the 2025 enterprise rules — what information, where it goes, when it must be updated.',
  title: 'How to File the Beneficial Owner Declaration — TTH Business',
  h1: 'How to File the Beneficial Owner Declaration',
  lead: 'The mechanics of UBO compliance — what to declare, when, and how layered structures are handled.',
  body: `
      <p><em>Under the amended Law on Enterprises effective 2025 — declaration duties apply to new and existing companies.</em></p>
      <h2>What must be declared</h2>
      <ul>
        <li>Identity details of each beneficial owner: name, nationality, contact and identifying document</li>
        <li>The nature of control — ownership percentage or other control mechanism</li>
        <li>Where no individual meets the criteria, the person exercising control over the enterprise (senior managing official fallback)</li>
      </ul>
      <h2>When it is filed</h2>
      <ul>
        <li>At company registration for new entities</li>
        <li>By a transition deadline for existing companies under the implementing rules</li>
        <li>On every change — ownership and control changes must be notified within the prescribed period</li>
        <li>The company must also keep its own beneficial-owner register at the office</li>
      </ul>
      <h2>Practical steps for foreign-owned entities</h2>
      <ul>
        <li>Map the chain from the Vietnamese entity up to natural persons — through holding companies, funds and nominees</li>
        <li>Standardise the collected data per owner so future updates are mechanical</li>
        <li>Align the declaration with shareholder registers — discrepancies are visible to the authority</li>
      </ul>`,
  ctaH2: 'Need a UBO filing prepared?', ctaP: 'Send your ownership chart — we will produce the declaration.' },

{ slug: 'erc-amendment-deadlines-vietnam', cat: 'company-setup',
  cardT: 'Registration Changes: The Notification Deadlines',
  cardD: 'Which company changes must be notified or approved, the short filing windows, and what penalties apply for late updates.',
  title: 'Company Registration Changes: Notification Deadlines — TTH Business',
  h1: 'Registration Changes: The Notification Deadlines',
  lead: 'Most changes to registered particulars carry short notification windows — miss them and the company is technically non-compliant.',
  body: `
      <h2>Changes that must be notified or approved</h2>
      <ul>
        <li>Company name, registered address, legal representative</li>
        <li>Charter capital, members/shareholders and their details</li>
        <li>Business lines added, removed or amended</li>
        <li>Changes to foreign-investor particulars on the investment registration</li>
      </ul>
      <h2>The timeline</h2>
      <ul>
        <li>The general rule: changes are notified to the business registration authority within a short statutory window — commonly around ten days from the change</li>
        <li>FDI companies may need the investment registration adjusted first — sequence matters</li>
        <li>Some changes are approvals, not notifications — they take effect only when registered</li>
      </ul>
      <h2>Why small misses become real problems</h2>
      <ul>
        <li>Banks and counterparties verify registration particulars — mismatches block transactions</li>
        <li>Penalties for late notification are modest but create a compliance record</li>
        <li>Cascade effect: a representative change unfiled means the new person's signatures have no registered basis</li>
      </ul>`,
  ctaH2: 'A change pending?', ctaP: 'Tell us what changed — we will file it within the window.' },

{ slug: 'new-cit-law-2025-vietnam', cat: 'tax-accounting',
  cardT: "Vietnam's New Corporate Income Tax Law: 2025 Changes",
  cardD: 'The new CIT law effective late 2025 — preferential rates for smaller enterprises, refined incentives and what to recheck.',
  title: 'New Corporate Income Tax Law 2025 in Vietnam — TTH Business',
  h1: "Vietnam's New Corporate Income Tax Law: What Changed in 2025",
  lead: 'The standard 20% rate stays — but new preferential bands for smaller enterprises and reworked incentives are worth checking.',
  body: `
      <p><em>Overview — the new CIT law took effect in late 2025; confirm how the transitional rules apply to your fiscal year.</em></p>
      <h2>What changed</h2>
      <ul>
        <li><strong>Preferential rates for smaller enterprises.</strong> The new law introduces reduced CIT rates for companies below defined revenue and scale thresholds — framed as reduced bands for small and medium enterprises</li>
        <li><strong>Incentive framework refreshed.</strong> Preferential treatment continues to target encouraged sectors, locations and large or high-tech projects, but the catalogue and conditions have been reworked</li>
        <li><strong>Tightened anti-avoidance context.</strong> The law sits alongside continued emphasis on transfer pricing and substance</li>
      </ul>
      <h2>What to check for your entity</h2>
      <ul>
        <li>Whether your revenue level qualifies you for a reduced rate band — many SMEs will fall inside one</li>
        <li>Whether existing incentives continue under transitional provisions or need re-validation</li>
        <li>Group structures: how preferential treatment interacts with related-party arrangements</li>
      </ul>
      <h2>Practical actions</h2>
      <ul>
        <li>Recalculate your effective rate under the new bands before next quarterly advances</li>
        <li>Document the basis for any preferential rate claimed — self-assessment means self-proof</li>
        <li>Review incentive conditions annually rather than assuming continuity</li>
      </ul>`,
  ctaH2: 'Which CIT band does your company fall in?', ctaP: 'Share your revenue level — we will estimate the rate impact.' },

{ slug: 'global-minimum-tax-vietnam-qdmtt', cat: 'tax-accounting',
  cardT: 'Global Minimum Tax (QDMTT) in Vietnam',
  cardD: "Vietnam's 15% qualified domestic minimum top-up tax — which groups it catches, filing duties and timeline.",
  title: 'Global Minimum Tax (QDMTT) in Vietnam — TTH Business',
  h1: 'Global Minimum Tax (QDMTT) in Vietnam',
  lead: 'Large multinational groups face a 15% floor on Vietnam earnings — the filing and modelling duties are already live.',
  body: `
      <p><em>For groups with consolidated revenue of €750 million or more — the regime has applied since fiscal year 2024.</em></p>
      <h2>What QDMTT is</h2>
      <p>Vietnam adopted a qualified domestic minimum top-up tax so that large multinational groups pay at least a 15% effective rate on their Vietnam income. Where incentives drop the effective rate below 15%, a top-up is charged in Vietnam — keeping the revenue in-country rather than ceding it to parent jurisdictions.</p>
      <h2>Who is in scope</h2>
      <ul>
        <li>Constituent entities of groups meeting the €750m consolidated revenue threshold</li>
        <li>Both foreign parent groups with Vietnam entities and Vietnamese parent groups operating abroad</li>
      </ul>
      <h2>Compliance duties</h2>
      <ul>
        <li>QDMTT return and payment — filed on a longer timeline than ordinary CIT but with defined deadlines</li>
        <li>GloBE information reporting and effective-rate computations per Vietnam entity</li>
        <li>Data demands are heavier than ordinary CIT filings — safe harbours can reduce the burden where applicable</li>
      </ul>
      <h2>Practical implications</h2>
      <ul>
        <li>Incentives do not disappear, but their net benefit can shrink for in-scope groups</li>
        <li>Investment decisions increasingly model the post-QDMTT effective rate, not headline incentives</li>
      </ul>`,
  ctaH2: 'Is your group in QDMTT scope?', ctaP: 'Tell us the group revenue level — we will outline the Vietnam-side duties.' },

{ slug: 'vat-law-2025-changes-vietnam', cat: 'tax-accounting',
  cardT: 'VAT Changes From 2025: What Businesses Should Adjust',
  cardD: 'VAT law updates effective 2025 — e-commerce withholding, narrowed exemptions and refund mechanics for exporters.',
  title: 'VAT Law Changes 2025 in Vietnam — TTH Business',
  h1: 'VAT Changes From 2025: What Businesses Should Adjust',
  lead: 'The amended VAT rules tighten collection on the digital economy and narrow several exemptions.',
  body: `
      <p><em>Effective mid-2025 — transitional details depend on your supplies and filing method.</em></p>
      <h2>Main changes affecting businesses</h2>
      <ul>
        <li><strong>E-commerce and digital supplies.</strong> Foreign platforms and suppliers without a Vietnam presence are drawn into VAT collection through registration and withholding mechanics — Vietnamese buyers should expect VAT on cross-border digital spend</li>
        <li><strong>Exemption adjustments.</strong> Several previously exempt or non-declared categories moved into the 5% band or clarified scope</li>
        <li><strong>Refund mechanics.</strong> Export-related VAT refunds keep strict documentation conditions — invoice, customs and payment trails must reconcile</li>
      </ul>
      <h2>What to review</h2>
      <ul>
        <li>Whether your purchases of foreign software, advertising or platform services now carry VAT</li>
        <li>Whether any supplies you treated as exempt now fall into a taxed band</li>
        <li>Refund-readiness for exporters: contract, customs declaration and payment evidence alignment</li>
      </ul>`,
  ctaH2: 'Unsure how the VAT changes touch you?', ctaP: 'Describe your supplies — we will flag the impacted flows.' },

{ slug: 'foreign-contractor-tax-vietnam-guide', cat: 'tax-accounting',
  cardT: 'Foreign Contractor Tax (FCT): A Practical Guide',
  cardD: 'When FCT applies to payments to overseas suppliers, how the VAT and CIT components work, and the mistakes companies make.',
  title: 'Foreign Contractor Tax in Vietnam: A Practical Guide — TTH Business',
  h1: 'Foreign Contractor Tax (FCT): A Practical Guide',
  lead: 'Paying an overseas supplier for services used in Vietnam usually triggers FCT — the most commonly missed tax in cross-border operations.',
  body: `
      <h2>When FCT applies</h2>
      <p>FCT applies to payments from Vietnamese entities to foreign contractors for goods or services supplied or consumed in Vietnam — consulting, software, licences, intercompany service fees, online advertising and platform charges are typical triggers.</p>
      <h2>The two components</h2>
      <ul>
        <li><strong>VAT component</strong> — a deemed percentage on the payment, varying by supply type</li>
        <li><strong>CIT component</strong> — a deemed profit rate on revenue, also varying by activity</li>
        <li>Different methods exist (declaration, deduction-at-source, hybrid) — most Vietnamese payers withhold at source under deemed rates</li>
      </ul>
      <h2>Frequent mistakes</h2>
      <ul>
        <li>Assuming pure goods imports escape FCT while bundled services or installation pull them in</li>
        <li>Ignoring FCT on intercompany charges — management fees and shared-service invoices are standard targets in audits</li>
        <li>Paying gross-up without documenting who bears the tax in the contract</li>
        <li>Missing treaty relief that could reduce the CIT component — relief exists but must be claimed properly</li>
      </ul>`,
  ctaH2: 'Paying overseas suppliers?', ctaP: 'List the payment types — we will flag which carry FCT.' },

{ slug: 'transfer-pricing-vietnam-2026', cat: 'tax-accounting',
  cardT: 'Transfer Pricing in Vietnam: 2026 Requirements',
  cardD: 'TP declaration forms, the three-tier documentation files, thresholds and what tax authorities focus on in inspections.',
  title: 'Transfer Pricing in Vietnam: Requirements for 2026 — TTH Business',
  h1: 'Transfer Pricing in Vietnam: Requirements for 2026',
  lead: 'If you transact with related parties, Vietnam expects disclosure and documentation — built before an inspection asks.',
  body: `
      <h2>The core obligations</h2>
      <ul>
        <li><strong>Annual TP declaration</strong> — related-party relationships and transactions disclosed with the CIT finalisation</li>
        <li><strong>Three-tier documentation</strong> — Master file, Local file and Country-by-Country report where thresholds are met</li>
        <li><strong>Arm's-length evidence</strong> — benchmarking support for material related-party pricing</li>
      </ul>
      <h2>Who is pulled in</h2>
      <ul>
        <li>Any company transacting with related parties — the volume decides which files are required</li>
        <li>Dev centres, cost-plus arrangements and shared-service charges are classic TP cases even at small scale</li>
        <li>Exemptions exist below defined transaction thresholds — check whether your volumes qualify</li>
      </ul>
      <h2>Inspection focus points</h2>
      <ul>
        <li>Persistent losses at the Vietnam entity while the group profits</li>
        <li>Royalties, service fees and interest without supporting analysis</li>
        <li>Missing or inconsistent files discovered after an audit opens — contemporaneous documentation is the defence</li>
      </ul>`,
  ctaH2: 'Related-party flows in place?', ctaP: 'Outline the transactions — we will assess your documentation duty.' },

{ slug: 'e-invoice-decree-70-2025-vietnam', cat: 'tax-accounting',
  cardT: 'E-Invoicing in Vietnam: The 2025 Rules',
  cardD: 'What Decree 70/2025 changed for e-invoices — data transmission, invoices from cash registers and timing duties.',
  title: 'E-Invoicing in Vietnam: The 2025 Rules — TTH Business',
  h1: 'E-Invoicing in Vietnam: The 2025 Rules',
  lead: 'Electronic invoicing is now the default for essentially all businesses — the updated decree tightens data and timing duties.',
  body: `
      <h2>What the updated regime expects</h2>
      <ul>
        <li><strong>E-invoices generated and transmitted to the tax authority</strong> — code-based or non-code invoices per your category, transmitted within required timeframes</li>
        <li><strong>Invoices from cash registers</strong> for retail-style sales — transaction-level data feeds the tax authority</li>
        <li><strong>Standardised data</strong> — line-item and buyer details in the prescribed electronic format</li>
      </ul>
      <h2>Practical duties</h2>
      <ul>
        <li>Register for e-invoice use and select a compliant software provider</li>
        <li>Issue invoices at the correct point of the transaction — late invoicing is a common penalty item</li>
        <li>Maintain the data trail that links invoice, contract, customs (where exporting) and payment</li>
      </ul>
      <h2>For foreign-invested companies</h2>
      <ul>
        <li>Integration with overseas ERP and accounting systems needs local configuration — the invoice format is prescribed</li>
        <li>Cross-border service sales can carry invoicing duties even to foreign buyers — check your category</li>
      </ul>`,
  ctaH2: 'Invoicing setup questions?', ctaP: 'Tell us your sales flow — we will confirm the invoice category and process.' },

{ slug: 'tax-inspection-readiness-vietnam', cat: 'tax-accounting',
  cardT: 'Tax Inspection Readiness in Vietnam',
  cardD: 'How Vietnamese tax inspections work, what triggers them, and the file a company should keep ready.',
  title: 'Tax Inspection Readiness in Vietnam — TTH Business',
  h1: 'Tax Inspection Readiness in Vietnam',
  lead: 'Inspections are routine for FDI companies — the companies that fare best treat readiness as a standing file, not a scramble.',
  body: `
      <h2>What triggers inspection</h2>
      <ul>
        <li>Refund claims — VAT refunds invite verification almost by default</li>
        <li>Persistent losses or margins inconsistent with the sector</li>
        <li>Related-party transactions and intercompany charges</li>
        <li>Sector campaigns — authorities periodically sweep particular industries</li>
        <li>Random selection within the inspection plan cycle</li>
      </ul>
      <h2>The file to keep ready</h2>
      <ul>
        <li>Contracts, invoices and payment evidence reconciling to the books</li>
        <li>Transfer pricing documentation where applicable</li>
        <li>Payroll, insurance and PIT records aligned with declared headcount</li>
        <li>Customs declarations tied to import/export entries in the accounts</li>
        <li>Corporate approvals for material transactions</li>
      </ul>
      <h2>During an inspection</h2>
      <ul>
        <li>Respond within stated deadlines — extensions must be requested, not assumed</li>
        <li>Provide documents in the requested format; partial answers prolong the visit</li>
        <li>Review the draft minutes before signing — it is the record the assessment builds on</li>
      </ul>`,
  ctaH2: 'Inspection notice received?', ctaP: 'Send us the scope — we will help organise the response file.' },

{ slug: 'personal-income-tax-expats-vietnam', cat: 'tax-accounting',
  cardT: 'Personal Income Tax for Expats in Vietnam',
  cardD: 'Tax residency, the 183-day rule, progressive rates and what employers withhold for foreign staff.',
  title: 'Personal Income Tax for Expats in Vietnam — TTH Business',
  h1: 'Personal Income Tax for Expats in Vietnam',
  lead: 'Residency decides whether Vietnam taxes your worldwide income or only local income — and employers carry the withholding duty.',
  body: `
      <h2>Resident or non-resident</h2>
      <ul>
        <li><strong>Resident</strong> — present in Vietnam 183 days or more in a year (or with a registered permanent home): taxed at progressive rates up to 35% on worldwide income</li>
        <li><strong>Non-resident</strong> — flat 20% on Vietnam-source employment income</li>
        <li>Residency interacts with your contract, accommodation registration and treaty tie-breakers — days alone do not always settle it</li>
      </ul>
      <h2>Employer duties</h2>
      <ul>
        <li>Withhold and declare PIT monthly or quarterly for all staff, foreign included</li>
        <li>Annual PIT finalisation — employees may finalise through the employer or directly depending on circumstances</li>
        <li>Track residency status per expat — mid-year status changes alter the computation</li>
      </ul>
      <h2>Frequent expat points</h2>
      <ul>
        <li>Benefits in kind — housing, school fees, flights home — are generally taxable unless specifically excluded</li>
        <li>Double tax treaty relief can prevent dual taxation but must be claimed with documentation</li>
        <li>PIT finalisation deadlines are fixed; late finalisation produces penalties and refund delays</li>
      </ul>`,
  ctaH2: 'Expat payroll questions?', ctaP: 'Tell us the team profile — we will outline residency and withholding duties.' },

{ slug: 'watch-vietnam-regulatory-changes-2027', cat: 'tax-accounting',
  cardT: 'Vietnam Regulatory Watch: What to Expect Into 2027',
  cardD: 'The reforms already signed versus the legislation still moving through — PIT revision, e-commerce law and investment guidance.',
  title: 'Vietnam Regulatory Watch 2026–2027 — TTH Business',
  h1: 'Vietnam Regulatory Watch: What to Expect Into 2027',
  lead: 'What is already law, what is implementing guidance still landing, and what is on the drafting table for 2027.',
  body: `
      <p><em>Forward-looking summary — draft laws change before passage; we flag direction, not certainty.</em></p>
      <h2>Already landed</h2>
      <ul>
        <li>New Law on Investment regime — stricter project milestone and termination discipline</li>
        <li>New Corporate Income Tax Law — preferential bands for smaller enterprises, refreshed incentives</li>
        <li>VAT amendments — digital economy collection and exemption adjustments</li>
        <li>Beneficial-owner declaration under the amended Law on Enterprises</li>
        <li>Personal Data Protection Law — in force from January 2026</li>
        <li>Expanded social insurance coverage — in force since mid-2025</li>
      </ul>
      <h2>In the pipeline toward 2027</h2>
      <ul>
        <li><strong>Personal income tax revision</strong> — brackets, family deductions and expat treatment are under long-running review; expect movement</li>
        <li><strong>E-commerce legislation</strong> — a dedicated framework for platforms, sellers and cross-border digital trade has been in drafting; monitor passage</li>
        <li><strong>Implementing decrees</strong> — the 2025–26 laws keep generating guiding decrees and circulars; the operative details land here first</li>
        <li><strong>Employment law updates</strong> — the employment framework reform phases in changes to unemployment insurance and related administration</li>
      </ul>
      <div class="note">
        We monitor implementing guidance for clients. If your planning horizon reaches 2027, build reviews around decree issuance — that is where obligations actually change.
      </div>`,
  ctaH2: 'Want changes flagged for your sector?', ctaP: 'Tell us your industry — we will watch the relevant rules for you.' },

{ slug: 'social-insurance-law-2024-vietnam', cat: 'labour-immigration',
  cardT: 'Social Insurance Law 2024: Expanded Coverage',
  cardD: 'The social insurance reform effective mid-2025 — who is newly covered, contribution mechanics and employer duties.',
  title: 'Social Insurance Law 2024: Expanded Coverage — TTH Business',
  h1: 'Social Insurance Law 2024: Expanded Coverage',
  lead: 'Coverage widened significantly from mid-2025 — categories of workers that used to sit outside are now inside.',
  body: `
      <p><em>The reformed social insurance law has applied since July 2025 — check your workforce categories against the new scope.</em></p>
      <h2>What expanded</h2>
      <ul>
        <li><strong>Broader mandatory coverage</strong> — categories previously exempt or voluntary are pulled into compulsory insurance, including more flexible and part-time arrangements</li>
        <li><strong>Business-household employers</strong> — individual business households employing staff are drawn into the mandatory regime</li>
        <li><strong>Foreign employees</strong> — long covered for Vietnamese-contracted staff; the framing and enforcement have tightened</li>
      </ul>
      <h2>Employer duties</h2>
      <ul>
        <li>Register and contribute social, health and unemployment insurance for all in-scope employees</li>
        <li>Declare on the correct insurance salary — the declared base must include the components the law counts, not just base salary</li>
        <li>Adjust payroll systems where categories changed — legacy treatment of part-timers is a common gap</li>
      </ul>
      <h2>Employee-side changes</h2>
      <ul>
        <li>Pension and benefit calculations reworked, including earlier access routes to certain benefits</li>
        <li>Stricter anti-avoidance on one-time withdrawals — the reform aims at keeping workers inside the system</li>
      </ul>`,
  ctaH2: 'Is your workforce fully covered?', ctaP: 'Tell us your headcount profile — we will flag the coverage gaps.' },

{ slug: 'work-permit-decree-219-2025-vietnam', cat: 'labour-immigration',
  cardT: 'Work Permits Under Decree 219/2025: What Changed',
  cardD: 'The 2025 work permit decree — broader exemptions, adjusted procedures and what employers should re-check.',
  title: 'Work Permits Under Decree 219/2025 — TTH Business',
  h1: 'Work Permits Under Decree 219/2025: What Changed',
  lead: 'The 2025 decree reshaped work permit procedures — broader exemption routes and adjusted steps worth re-checking before you file.',
  body: `
      <p><em>Decree 219/2025 replaced the earlier work permit framework — procedures and exemption cases were materially adjusted.</em></p>
      <h2>What changed</h2>
      <ul>
        <li><strong>Broader exemptions.</strong> More situations now qualify for work-permit exemption — but exemption still requires written confirmation in the relevant cases</li>
        <li><strong>Procedure adjustments.</strong> Document and authority steps were reworked, including how positions are approved before the permit application itself</li>
        <li><strong>Demand approval first.</strong> The employer-side approval for using foreign workers remains a gating step — it precedes the permit filing</li>
      </ul>
      <h2>What employers should re-check</h2>
      <ul>
        <li>Whether staff you treated as needing permits now fall under an exemption route</li>
        <li>Whether existing permits remain valid through their term and how renewals now work</li>
        <li>Document chains — foreign documents still need authentication and translation; the decree did not remove that</li>
      </ul>
      <h2>Unchanged fundamentals</h2>
      <ul>
        <li>No lawful work on a business visa alone</li>
        <li>Positions must fit permitted categories for foreign employment</li>
        <li>Renewal timing still matters — lapses interrupt legal employment</li>
      </ul>`,
  ctaH2: 'Which route applies to your hire?', ctaP: 'Send the role and nationality — we will map the correct path under the new decree.' },

{ slug: 'labour-contract-termination-vietnam', cat: 'labour-immigration',
  cardT: 'Labour Contracts and Termination Rules in Vietnam',
  cardD: 'Contract types, lawful termination grounds, notice periods and severance — where employers most often breach.',
  title: 'Labour Contracts and Termination Rules in Vietnam — TTH Business',
  h1: 'Labour Contracts and Termination Rules in Vietnam',
  lead: 'Vietnamese termination law is employee-protective — the procedure matters as much as the reason.',
  body: `
      <h2>Contract types</h2>
      <ul>
        <li><strong>Definite-term</strong> — up to 36 months, renewable once before converting</li>
        <li><strong>Indefinite-term</strong> — open-ended; after two definite terms the relationship generally becomes indefinite</li>
        <li>Probation, seasonal and sub-12-month forms exist with their own limits</li>
      </ul>
      <h2>Lawful termination grounds</h2>
      <ul>
        <li>Expiry, mutual agreement, retirement, employee resignation</li>
        <li>Employer unilateral termination — permitted only on defined grounds: repeated poor performance, restructuring, prolonged absence, expiry with non-renewal under conditions</li>
        <li>Each ground carries its own notice period and, for employer termination, notice requirements that must be followed to the letter</li>
      </ul>
      <h2>Payments on exit</h2>
      <ul>
        <li><strong>Severance allowance</strong> — for employees with qualifying service, calculated on working time and average salary</li>
        <li><strong>Job-loss allowance</strong> — where restructuring is the ground</li>
        <li>Unlawful termination remedies — reinstatement or compensation, and they are real: procedural defects are enough to lose</li>
      </ul>
      <h2>Common employer errors</h2>
      <ul>
        <li>Ending a contract for performance without a documented evaluation basis</li>
        <li>Skipping statutory notice or sending it late</li>
        <li>Treating probation failure as self-executing without evaluation records</li>
      </ul>`,
  ctaH2: 'Planning a termination?', ctaP: 'Describe the situation — we will flag the lawful route and the payments due.' },

{ slug: 'minimum-wage-vietnam-2026', cat: 'labour-immigration',
  cardT: 'Regional Minimum Wage in Vietnam: 2026 Update',
  cardD: 'How the region-based minimum wage works, what it feeds into, and what employers should update when rates move.',
  title: 'Regional Minimum Wage in Vietnam: 2026 Update — TTH Business',
  h1: 'Regional Minimum Wage in Vietnam: 2026 Update',
  lead: 'Vietnam\u2019s four-region minimum wage updates periodically — your payroll, insurance base and contracts should move with it.',
  body: `
      <p><em>Rates are set by region (I–IV) and adjusted periodically by decree — verify the current schedule before each payroll year.</em></p>
      <h2>How the system works</h2>
      <ul>
        <li>Four regional minimum rates apply — highest in major urban centres, lower in rural provinces</li>
        <li>Your applicable rate follows the location where the employee works — remote and site-based workers can sit in different regions</li>
        <li>Contracts cannot state wages below the applicable regional minimum for standard work</li>
      </ul>
      <h2>What the rate feeds into</h2>
      <ul>
        <li>Base pay floors for unskilled and standard roles</li>
        <li>Insurance salary floors — the declared base cannot sit below minimum wage where applicable</li>
        <li>Some administrative penalty and benefit calculations reference minimum rates</li>
      </ul>
      <h2>Employer actions on adjustment</h2>
      <ul>
        <li>Update pay scales before the effective date — arrears discovered later attract back-payment and penalties</li>
        <li>Re-check insurance declared salary bases at the same time</li>
        <li>Refresh contract templates and annexes with the new floor</li>
      </ul>`,
  ctaH2: 'Need your pay structure checked?', ctaP: 'Share locations and headcount — we will confirm the applicable floors.' },

{ slug: 'internal-labour-regulations-vietnam', cat: 'labour-immigration',
  cardT: 'Internal Labour Regulations: When Required and What Goes In',
  cardD: 'The 10-employee threshold, mandatory contents, registration and how ILR discipline cases hold up.',
  title: 'Internal Labour Regulations in Vietnam — TTH Business',
  h1: 'Internal Labour Regulations: When Required and What Goes In',
  lead: 'At ten employees the ILR becomes mandatory — and discipline imposed without a registered ILR tends to fail when challenged.',
  body: `
      <h2>When you need one</h2>
      <p>Employers with ten or more employees must issue written internal labour regulations. Below that threshold an ILR is optional — but without one, dismissal for misconduct is difficult to sustain legally.</p>
      <h2>Mandatory contents</h2>
      <ul>
        <li>Working time, breaks, overtime rules and rest periods</li>
        <li>Order and conduct at the workplace; anti-harassment framework</li>
        <li>Asset and information protection; IP assignment basics</li>
        <li>Violations, disciplinary measures and material-responsibility rules</li>
      </ul>
      <h2>Procedure</h2>
      <ul>
        <li>Draft, consult the employee-representative organisation where one exists, issue, and register with the labour authority</li>
        <li>Communicate to all staff — acknowledgment evidence matters when a case is contested</li>
      </ul>
      <h2>Why it decides disputes</h2>
      <ul>
        <li>A disciplinary measure must rely on conduct the ILR actually defines</li>
        <li>Courts look for the registered ILR and proof the employee knew it</li>
        <li>An outdated ILR (pre-reform template, missing mandatory content) fails the same way as no ILR</li>
      </ul>`,
  ctaH2: 'Need an ILR drafted or updated?', ctaP: 'Tell us your headcount and sector — we will build the compliant version.' },

{ slug: 'foreign-teacher-work-permit-vietnam', cat: 'labour-immigration',
  cardT: 'Work Permits for Foreign Teachers in Vietnam',
  cardD: 'Qualification documents, the education-sector position rules and the paperwork chain for foreign teachers.',
  title: 'Work Permits for Foreign Teachers in Vietnam — TTH Business',
  h1: 'Work Permits for Foreign Teachers in Vietnam',
  lead: 'Teaching is a permit-eligible position — but the qualification evidence decides the outcome more than in most sectors.',
  body: `
      <h2>What a foreign teacher needs</h2>
      <ul>
        <li>A sponsoring school, centre or institution licensed to employ foreigners</li>
        <li>Degree-level qualification — the field expected to relate to teaching duties</li>
        <li>A teaching certificate or experience evidence as the position rules require</li>
        <li>Criminal record, health check and authenticated documents — the standard chain applies</li>
      </ul>
      <h2>Sector-specific points</h2>
      <ul>
        <li>Language centres, schools and universities face different authority handling — the institution type changes the file</li>
        <li>Documents must be consular-legalised and translated; degree authentication is the most common failure</li>
        <li>Short-term guest teaching has its own treatment — not a loophole for regular employment</li>
      </ul>
      <h2>Timing reality</h2>
      <ul>
        <li>Document legalisation abroad is the slow step — start before the semester, not in it</li>
        <li>Renewals follow permit validity; keep them ahead of expiry to avoid illegal-employment gaps</li>
      </ul>`,
  ctaH2: 'Hiring foreign teachers?', ctaP: 'Tell us the institution type and candidate profile — we will check the file.' },

{ slug: 'environmental-approval-factory-vietnam', cat: 'manufacturing',
  cardT: 'Environmental Approval for Factories in Vietnam',
  cardD: 'EIA vs environmental registration — which your project needs, when it is due, and what it costs to skip.',
  title: 'Environmental Approval for Factories in Vietnam — TTH Business',
  h1: 'Environmental Approval for Factories in Vietnam',
  lead: 'Every factory faces an environmental procedure before construction or operation — the scale and sector decide which.',
  body: `
      <h2>Which procedure applies</h2>
      <ul>
        <li><strong>Environmental Impact Assessment (EIA)</strong> — for projects with material impact: larger scale, polluting categories or sensitive locations. Approved by the ministry or provincial authority depending on classification</li>
        <li><strong>Environmental registration</strong> — lighter track for smaller, lower-impact facilities</li>
        <li>The production category and capacity decide the track — the same factory can fall either side on a detail</li>
      </ul>
      <h2>Where it sits in the sequence</h2>
      <ul>
        <li>Runs in parallel with investment approval for larger projects — the EIA informs the decision</li>
        <li>Must be resolved before construction or operation depending on the procedure</li>
        <li>Later expansions can re-trigger assessment if scale or lines change materially</li>
      </ul>
      <h2>What skipping costs</h2>
      <ul>
        <li>Stop-work orders and penalties</li>
        <li>Retroactive assessment — slower and more expensive than doing it on time</li>
        <li>Problems at inspection and at exit (diligence surfaces missing environmental approvals)</li>
      </ul>`,
  ctaH2: 'Which environmental track is yours?', ctaP: 'Send product and capacity — we will classify the required procedure.' },

{ slug: 'industrial-zone-selection-vietnam', cat: 'manufacturing',
  cardT: 'Choosing an Industrial Zone in Vietnam',
  cardD: 'Industrial zones vs standalone land — incentives, infrastructure, tenant conditions and the checklist for picking a site.',
  title: 'Choosing an Industrial Zone in Vietnam — TTH Business',
  h1: 'Choosing an Industrial Zone in Vietnam',
  lead: 'The zone decision shapes incentives, logistics, approvals and your neighbour scrutiny — pick deliberately.',
  body: `
      <h2>Industrial zones vs standalone sites</h2>
      <ul>
        <li><strong>Zones/parks</strong> — prepared land, utilities, wastewater infrastructure and a developer that knows the approval process; lease terms and tenant conditions apply</li>
        <li><strong>Standalone sites</strong> — flexibility and sometimes cheaper land; but you carry utilities, access and a heavier approval burden</li>
      </ul>
      <h2>What to compare across zones</h2>
      <ul>
        <li>Incentive treatment of the location (encouraged areas carry better CIT and land preferences)</li>
        <li>Utility reliability — power, water, wastewater capacity for your process</li>
        <li>Logistics: port/highway distance, customs clearance practicality</li>
        <li>Labour catchment and dormitory availability</li>
        <li>Zone eligibility for your production category — not every zone accepts every product</li>
      </ul>
      <h2>Commercial checks</h2>
      <ul>
        <li>Sublease term and renewal mechanics — and what happens if the zone developer exits</li>
        <li>Build-ready standards: what the plot price does and does not include</li>
        <li>Land-use-right certificate status — verify title before committing</li>
      </ul>`,
  ctaH2: 'Comparing zones now?', ctaP: 'Send your shortlist — we will compare the approval and incentive positions.' },

{ slug: 'epe-status-vietnam-export-processing', cat: 'manufacturing',
  cardT: 'Export Processing Enterprises (EPE): Rules and Trade-Offs',
  cardD: 'What EPE status means — duty-free imports for export production, customs supervision, and the domestic-sales wall.',
  title: 'Export Processing Enterprises (EPE) in Vietnam — TTH Business',
  h1: 'Export Processing Enterprises (EPE): Rules and Trade-Offs',
  lead: 'Duty-free input imports for export production — in exchange for hard walls around the domestic market.',
  body: `
      <h2>What EPE status gives</h2>
      <ul>
        <li>Non-tariff treatment on imported inputs destined for export production — machinery, materials and components enter under EPE mechanisms</li>
        <li>Simplified import/export procedures for the export production chain</li>
      </ul>
      <h2>What it costs</h2>
      <ul>
        <li><strong>Domestic sales are restricted.</strong> EPE output sold into Vietnam is treated as an import into Vietnam — duties and procedures apply as if foreign-made</li>
        <li><strong>Customs supervision.</strong> EPE inventories, scrap and waste movements are supervised — mismatches between declared inputs and outputs attract attention</li>
        <li><strong>Physical separation expectations</strong> — fencing, warehouse control and accounting separation requirements apply to the operation</li>
      </ul>
      <h2>Who it suits</h2>
      <ul>
        <li>Manufacturers exporting essentially all production</li>
        <li>Contract manufacturers serving overseas principals</li>
      </ul>
      <p>If meaningful domestic sales are planned, a normal (non-EPE) FDI manufacturer usually fits better — the domestic wall is expensive to climb later.</p>`,
  ctaH2: 'Weighing EPE status?', ctaP: 'Tell us your sales split — we will compare the structures.' },

{ slug: 'machinery-import-tax-exemption-vietnam', cat: 'manufacturing',
  cardT: 'Machinery and Equipment Import Relief in Vietnam',
  cardD: 'Import duty exemption for fixed assets, what qualifies, the declaration mechanics and common refusals.',
  title: 'Machinery and Equipment Import Relief in Vietnam — TTH Business',
  h1: 'Machinery and Equipment Import Relief in Vietnam',
  lead: 'Fixed-asset imports for your project can enter duty-free — if they are declared correctly before the shipment lands.',
  body: `
      <h2>The relief</h2>
      <p>Goods imported to form the fixed assets of an investment project can qualify for import duty exemption — production machinery, equipment lines and certain transport and tooling included in the project\u2019s asset list.</p>
      <h2>What qualifies</h2>
      <ul>
        <li>Items on the registered fixed-asset list of the investment project — the declaration must match the project file</li>
        <li>Production-line equipment and specialised transport; ordinary office and consumer goods are excluded</li>
        <li>Used machinery is restricted by age and condition rules — older equipment faces refusal</li>
      </ul>
      <h2>Mechanics</h2>
      <ul>
        <li>Notify/declare the tax-exempt list to customs before or at import — retro-claiming after clearance is painful</li>
        <li>Keep import declarations tied to project documentation — audits reconcile them years later</li>
        <li>Change of use or resale of exempted assets triggers duty clawback</li>
      </ul>`,
  ctaH2: 'Importing equipment soon?', ctaP: 'Send the asset list — we will confirm exempt eligibility before shipment.' },

{ slug: 'fire-safety-approval-factory-vietnam', cat: 'manufacturing',
  cardT: 'Fire Prevention Approval for Factories and Buildings',
  cardD: 'The fire-safety design approval and acceptance steps — why they gate construction and operation in Vietnam.',
  title: 'Fire Prevention Approval in Vietnam — TTH Business',
  h1: 'Fire Prevention Approval for Factories and Buildings',
  lead: 'Fire-safety approval is a gate, not a formality — projects cannot lawfully complete or operate without it where required.',
  body: `
      <h2>The two approvals</h2>
      <ul>
        <li><strong>Design approval (thẩm duyệt PCCC)</strong> — the fire-prevention design is reviewed and approved before construction proceeds for covered facilities</li>
        <li><strong>Acceptance (nghiệm thu)</strong> — after build-out, the fire police inspect and certify the works before commissioning</li>
      </ul>
      <h2>Which facilities need it</h2>
      <ul>
        <li>Factories, warehouses and buildings above threshold scale — most production facilities fall in scope</li>
        <li>Specific high-risk categories (flammable storage, chemicals, certain processes) get stricter treatment</li>
        <li>Fit-outs and renovations can trigger re-approval where design changes affect the fire system</li>
      </ul>
      <h2>Practical notes</h2>
      <ul>
        <li>Design approval takes weeks — build it into the construction schedule, not after groundbreaking</li>
        <li>Acceptance involves physical testing — systems must actually work, not just exist on paper</li>
        <li>Operating without acceptance exposes the company to closure orders on inspection</li>
      </ul>`,
  ctaH2: 'Building or fitting out a facility?', ctaP: 'Send the project details — we will slot fire-safety approvals into the plan.' },

{ slug: 'customs-clearance-basics-fdi-vietnam', cat: 'trade-customs',
  cardT: 'Customs Clearance Basics for FDI Importers',
  cardD: 'How goods clear Vietnamese customs — importer of record, HS classification, declared value and inspection lanes.',
  title: 'Customs Clearance Basics for FDI Importers — TTH Business',
  h1: 'Customs Clearance Basics for FDI Importers',
  lead: 'Clearance runs on three pillars: who imports, what the goods are classified as, and what value is declared.',
  body: `
      <h2>Importer of record</h2>
      <ul>
        <li>Your registered entity imports under its name — with import rights in its business lines for the goods concerned</li>
        <li>Customs registration and e-declaration accounts must be set up before first shipment</li>
      </ul>
      <h2>HS classification</h2>
      <ul>
        <li>The HS code decides duty rates and whether the goods are conditional — misclassification is the most common customs problem</li>
        <li>Advance classification rulings exist for uncertain goods — worth using on recurring imports</li>
      </ul>
      <h2>Declared value</h2>
      <ul>
        <li>Customs values are scrutinised against reference prices — under-declaration leads to assessment and penalties</li>
        <li>Related-party pricing on imports interacts with transfer pricing — customs and tax share data</li>
      </ul>
      <h2>The lanes</h2>
      <ul>
        <li><strong>Green</strong> — document review only, goods release quickly</li>
        <li><strong>Yellow</strong> — document check, more scrutiny</li>
        <li><strong>Red</strong> — physical inspection; history and category decide the lane you land in</li>
      </ul>`,
  ctaH2: 'First imports coming?', ctaP: 'Tell us the goods — we will confirm classification, duties and lane exposure.' },

{ slug: 'export-vat-refund-vietnam', cat: 'trade-customs',
  cardT: 'VAT Refunds for Exporters in Vietnam',
  cardD: 'When exporters can claim input VAT refunds, the documentation that must reconcile, and realistic processing times.',
  title: 'VAT Refunds for Exporters in Vietnam — TTH Business',
  h1: 'VAT Refunds for Exporters in Vietnam',
  lead: 'Exporters can reclaim input VAT — the refund succeeds or fails on documentation, not entitlement.',
  body: `
      <h2>How it works</h2>
      <p>Exported goods and services are zero-rated for VAT — no output VAT charged, but input VAT on purchases accumulates. Where the threshold conditions are met, the accumulated input VAT is refunded rather than carried forward forever.</p>
      <h2>The reconciliation that decides the refund</h2>
      <ul>
        <li>Export contracts matching customs declarations</li>
        <li>Customs declarations matching e-invoices</li>
        <li>Payments through banking channels matching declared values</li>
        <li>Inventory and input records tying purchases to export production</li>
      </ul>
      <h2>Realistic expectations</h2>
      <ul>
        <li>Refunds take months, not weeks — large claims attract verification or inspection as routine</li>
        <li>Any mismatch in the four-document chain (contract, declaration, invoice, payment) stalls the claim</li>
        <li>Clean monthly bookkeeping is refund insurance — reconstructing it for a claim is far slower</li>
      </ul>`,
  ctaH2: 'Sitting on unrefunded VAT?', ctaP: 'Tell us the export volume — we will assess the claim readiness.' },

{ slug: 'trading-license-distribution-vietnam', cat: 'trade-customs',
  cardT: 'Trading Licences: Distribution and Retail Rights',
  cardD: 'The licence layers for import, wholesale, retail and distribution rights for foreign companies in Vietnam.',
  title: 'Trading Licences: Distribution and Retail Rights — TTH Business',
  h1: 'Trading Licences: Distribution and Retail Rights',
  lead: 'Foreign companies need explicit trading rights — each channel (import, wholesale, retail) is its own permission.',
  body: `
      <h2>The rights stack</h2>
      <ul>
        <li><strong>Import/export rights</strong> — registered with business lines; the baseline for moving goods across the border</li>
        <li><strong>Distribution rights</strong> — wholesale and commission-agency rights are separately registered</li>
        <li><strong>Retail licence</strong> — retail outlets need their own licence; additional outlets can face an economic-needs assessment</li>
      </ul>
      <h2>Conditional goods overlay</h2>
      <ul>
        <li>Certain product categories carry sector conditions on top of trading rights — food, medical products, chemicals and telecom equipment are common examples</li>
        <li>The goods list is updated — check your product lines against the current conditional schedule</li>
      </ul>
      <h2>Typical setups</h2>
      <ul>
        <li>Import + wholesale subsidiary feeding Vietnamese retailers</li>
        <li>Retail licence for brand-owned outlets (per-outlet licensing applies)</li>
        <li>Trading-plus-e-commerce structures — online sales channels have their own notification duties</li>
      </ul>`,
  ctaH2: 'Which rights does your model need?', ctaP: 'Describe your channels — we will map the licence stack.' },

{ slug: 'conditional-goods-import-vietnam', cat: 'trade-customs',
  cardT: 'Importing Conditional Goods into Vietnam',
  cardD: 'Which goods need licences or specialised inspection, how to check your product, and the timeline impact.',
  title: 'Importing Conditional Goods into Vietnam — TTH Business',
  h1: 'Importing Conditional Goods into Vietnam',
  lead: 'Some goods cannot clear on a standard declaration — licences, conformity checks or specialised inspection sit in front of them.',
  body: `
      <h2>What makes goods conditional</h2>
      <ul>
        <li><strong>Licensing.</strong> Permits from a sector ministry before import — chemicals, precursors, medical items, certain equipment</li>
        <li><strong>Quality/conformity inspection.</strong> State quality checks on arrival — food, cosmetics, electronics, toys and more</li>
        <li><strong>Specialised inspection.</strong> Food-safety, quarantine, energy-efficiency or standards testing depending on product</li>
      </ul>
      <h2>How to check your product</h2>
      <ul>
        <li>Classify the HS code first — conditions attach by code and by product description</li>
        <li>Cross-check the ministry-specific lists for your goods category</li>
        <li>Confirm whether foreign test reports are accepted or Vietnamese re-testing is required</li>
      </ul>
      <h2>Timeline impact</h2>
      <ul>
        <li>Licences add weeks before shipment — apply before goods leave origin</li>
        <li>Specialised inspection adds days to clearance and cannot be skipped on arrival</li>
        <li>First shipments of a category often face testing; recurring shipments smooth out</li>
      </ul>`,
  ctaH2: 'Shipping conditional goods?', ctaP: 'Send the product and HS code — we will confirm the pre-shipment requirements.' },

{ slug: 'rules-of-origin-fta-vietnam', cat: 'trade-customs',
  cardT: 'Rules of Origin for FTA Tariff Benefits',
  cardD: 'How CPTPP, EVFTA and RCEP origin rules work — getting preferential tariffs on exports from Vietnam.',
  title: 'Rules of Origin for FTA Tariff Benefits — TTH Business',
  h1: 'Rules of Origin for FTA Tariff Benefits',
  lead: 'Made in Vietnam is not automatically "Vietnamese origin" — the FTA rules decide whether your goods get the lower tariff.',
  body: `
      <h2>Why origin matters</h2>
      <p>Vietnam sits in major FTAs — CPTPP, EVFTA, RCEP among them. Goods exported to member markets can enter at preferential tariffs only if they satisfy that agreement\u2019s origin rules. Assembly alone is rarely enough.</p>
      <h2>How origin is decided</h2>
      <ul>
        <li><strong>Wholly obtained</strong> — raw materials genuinely from Vietnam</li>
        <li><strong>Regional value content</strong> — a minimum share of value created in-country</li>
        <li><strong>Tariff shift / processing rules</strong> — transformation changing the HS classification or defined processing steps</li>
        <li>Each FTA has its own rule per product — the same good can qualify under one agreement and fail under another</li>
      </ul>
      <h2>The C/O process</h2>
      <ul>
        <li>Apply for a certificate of origin (form per agreement) for each shipment or consignment</li>
        <li>Support documentation — bill of materials, production records, input C/Os — must back the claim</li>
        <li>Customs verification on both sides is routine; unsubstantiated origin claims risk clawback plus penalties</li>
      </ul>`,
  ctaH2: 'Exporting under an FTA?', ctaP: 'Tell us the product and destination — we will check the applicable origin rule.' },

{ slug: 'pdpl-compliance-checklist-2026', cat: 'data-technology',
  cardT: 'Personal Data Protection Law 2026: Compliance Checklist',
  cardD: 'The PDPL in force from January 2026 — what businesses must do about consent, impact assessment, transfers and breach duties.',
  title: 'Personal Data Protection Law 2026: Compliance Checklist — TTH Business',
  h1: 'Personal Data Protection Law 2026: Compliance Checklist',
  lead: 'Vietnam\u2019s first comprehensive data protection law is in force from January 2026 — this is the checklist of what businesses must actually do.',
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
  ctaH2: 'Need a PDPL readiness check?', ctaP: 'Tell us what data you process — we will flag your must-do items.' },

{ slug: 'data-cross-border-transfer-vietnam', cat: 'data-technology',
  cardT: 'Cross-Border Data Transfers From Vietnam',
  cardD: 'Moving personal data of people in Vietnam abroad — assessment duties, documentation and the structures that complicate it.',
  title: 'Cross-Border Data Transfers From Vietnam — TTH Business',
  h1: 'Cross-Border Data Transfers From Vietnam',
  lead: 'Sending personal data of people in Vietnam to overseas servers or group companies now carries formal duties.',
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
  ctaH2: 'Moving data offshore?', ctaP: 'Describe the flows — we will outline the assessment duties.' },

{ slug: 'saas-software-business-vietnam', cat: 'data-technology',
  cardT: 'Running a Software/SaaS Business in Vietnam',
  cardD: 'Entity options, business lines, taxes and data points for foreign software companies selling into or building in Vietnam.',
  title: 'Running a Software/SaaS Business in Vietnam — TTH Business',
  h1: 'Running a Software/SaaS Business in Vietnam',
  lead: 'Selling software into Vietnam and building software in Vietnam are different setups — here is what each involves.',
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
  ctaH2: 'Launching a software operation?', ctaP: 'Tell us the model — we will map entity, tax and data obligations.' },

{ slug: 'share-purchase-approval-vietnam', cat: 'ma-transactions',
  cardT: 'Share Purchase Approval: Foreign Investors Buying into Vietnam',
  cardD: 'When a foreign share purchase needs prior approval — conditional sectors, charter capital registration and the filing sequence.',
  title: 'Share Purchase Approval for Foreign Investors — TTH Business',
  h1: 'Share Purchase Approval: Foreign Investors Buying into Vietnam',
  lead: 'Buying shares in a Vietnamese company can need advance approval — the trigger is the sector and the resulting foreign stake, not deal size.',
  body: `
      <h2>When prior approval applies</h2>
      <ul>
        <li>The target operates conditional business lines where foreign ownership is restricted</li>
        <li>The purchase pushes foreign ownership past a cap or above 50% in a capped sector</li>
        <li>The target holds land-use rights in contexts the rules treat as sensitive</li>
      </ul>
      <h2>The filing sequence</h2>
      <ul>
        <li>Where required: registration of the capital contribution/share purchase with the investment registration authority before the transfer completes</li>
        <li>Then enterprise-registration updates for the new ownership structure</li>
        <li>Beneficial-owner declaration updates follow the ownership change</li>
      </ul>
      <h2>Also check</h2>
      <ul>
        <li><strong>Competition filing</strong> — deals above size thresholds may need merger clearance before closing</li>
        <li><strong>Sector regulators</strong> — banking, insurance, securities and telecoms carry their own approval layers</li>
        <li><strong>Tax</strong> — seller-side capital assignment income tax on the transaction</li>
      </ul>`,
  ctaH2: 'Buying into a Vietnamese company?', ctaP: 'Send the target sector and stake — we will confirm the approval path.' },

{ slug: 'merger-filing-competition-vietnam', cat: 'ma-transactions',
  cardT: 'Merger Filing: Vietnam Competition Notification',
  cardD: 'When deals must be notified to the competition authority — the thresholds, the process and the gun-jumping risk.',
  title: 'Merger Filing: Vietnam Competition Notification — TTH Business',
  h1: 'Merger Filing: Vietnam Competition Notification',
  lead: 'Larger transactions need competition clearance before closing — filing is measured on Vietnam-side metrics, not global deal value.',
  body: `
      <h2>When notification is required</h2>
      <p>Transactions meeting size thresholds — measured on Vietnam turnover, assets, transaction value or market share — must be notified to the Vietnam Competition Commission before implementation. The thresholds capture deals that would look small in global terms.</p>
      <h2>The process</h2>
      <ul>
        <li><strong>Preliminary review</strong> — the initial assessment period where most filings clear</li>
        <li><strong>Full investigation</strong> — for deals raising competition concerns; substantially longer</li>
        <li>Clearance (or conditional clearance/prohibition) is required before implementation</li>
      </ul>
      <h2>Gun-jumping risk</h2>
      <ul>
        <li>Closing before required clearance is itself a violation — fines are significant</li>
        <li>Early integration steps can count as implementation — deal teams should hold separation until clearance</li>
      </ul>
      <h2>Planning notes</h2>
      <ul>
        <li>Assess Vietnam turnover of target and buyer early in deal structuring</li>
        <li>Build the filing window into the deal timetable — preliminary review still consumes weeks</li>
        <li>Coordinate with sector approvals where the industry is separately regulated</li>
      </ul>`,
  ctaH2: 'Planning a transaction touching Vietnam?', ctaP: 'Share the deal profile — we will assess the filing duty.' },

{ slug: 'trademark-registration-vietnam-foreign-company', cat: 'company-setup',
  cardT: 'Trademark Registration in Vietnam for Foreign Companies',
  cardD: 'First-to-file rules, the NOIP application route, Madrid Protocol options and realistic timelines for brand protection.',
  title: 'Trademark Registration in Vietnam for Foreign Companies — TTH Business',
  h1: 'Trademark Registration in Vietnam for Foreign Companies',
  lead: 'Vietnam is strictly first-to-file — whoever registers the mark first owns it here, regardless of who used it elsewhere.',
  body: `
      <h2>Why filing early matters</h2>
      <p>Vietnam gives the trademark to the first applicant, not the first user. A distributor, agent or squatter who files your brand before you do can hold it hostage — and recovering a squatted mark is slow and uncertain. Filing before market entry, not after, is the standard advice.</p>
      <h2>The filing routes</h2>
      <ul>
        <li><strong>Direct national filing</strong> — application to the Intellectual Property Office of Vietnam (NOIP). Foreign applicants normally file through a local IP agent</li>
        <li><strong>Madrid Protocol</strong> — Vietnam is a member, so an international registration can designate Vietnam through your home IP office</li>
        <li>Multi-class applications are possible; class selection should match actual and planned business lines</li>
      </ul>
      <h2>What the process looks like</h2>
      <ul>
        <li>Search first — a clearance search surfaces conflicting marks before you commit</li>
        <li>Formality examination, then publication, then substantive examination — total lead time commonly runs well past a year in practice</li>
        <li>Registration lasts ten years, renewable indefinitely</li>
      </ul>
      <h2>Practical notes</h2>
      <ul>
        <li>Register the Vietnamese/English versions separately if both will be used</li>
        <li>Cover key goods and services broadly — narrow registrations leave gaps competitors exploit</li>
        <li>A registered mark strengthens customs and enforcement actions against counterfeits</li>
      </ul>`,
  ctaH2: 'Protecting a brand in Vietnam?', ctaP: 'Tell us the mark and the products — we will check availability and file the application.' },

{ slug: 'importer-of-record-vietnam-guide', cat: 'trade-customs',
  cardT: 'Importer of Record in Vietnam: How It Works',
  cardD: 'Selling into Vietnam without a local entity — how an importer-of-record arrangement moves your goods through customs lawfully.',
  title: 'Importer of Record in Vietnam — TTH Business',
  h1: 'Importer of Record in Vietnam: How It Works',
  lead: 'You can sell into Vietnam before you have a Vietnamese entity — an importer of record carries the customs responsibility for you.',
  body: `
      <h2>What an importer of record does</h2>
      <ul>
        <li>Imports goods under its own Vietnamese entity and import rights</li>
        <li>Acts as the responsible party for customs declarations, HS classification, duties and taxes</li>
        <li>Holds the compliance exposure — misclassification and undervaluation land on the importer of record, not on you</li>
      </ul>
      <h2>When it makes sense</h2>
      <ul>
        <li>Testing the market before committing to a Vietnamese entity</li>
        <li>Selling equipment or goods to Vietnamese customers who cannot or will not act as importer</li>
        <li>Delivering project equipment where the installation contractor has no import rights</li>
        <li>Channels where your distributor should not control the import relationship</li>
      </ul>
      <h2>What it does not solve</h2>
      <ul>
        <li>Selling to end users still needs the right downstream structure — IOR gets goods in, it does not confer retail or distribution rights on you</li>
        <li>Conditional goods still need their sector licences — the IOR's licences must cover your product</li>
        <li>It is a service, not a tax dodge — duties, VAT and fees are still paid in full</li>
      </ul>
      <h2>Choosing a provider</h2>
      <ul>
        <li>Confirm their entity actually holds import rights for your goods category</li>
        <li>Check who bears the cost and the risk if a declaration is challenged later</li>
        <li>Clarify title transfer — when ownership passes to your customer</li>
      </ul>`,
  ctaH2: 'Need goods into Vietnam without an entity?', ctaP: 'Describe the product and buyer — we will confirm the workable route.' },

{ slug: 'product-registration-vietnam-regulated-goods', cat: 'trade-customs',
  cardT: 'Product Registration for Regulated Goods in Vietnam',
  cardD: 'Which products need registration before sale — cosmetics, health products, food, medical devices — and how the approvals work.',
  title: 'Product Registration for Regulated Goods in Vietnam — TTH Business',
  h1: 'Product Registration for Regulated Goods in Vietnam',
  lead: 'Many consumer and technical products cannot be sold until they are registered with the right Vietnamese authority — plan for it before launch.',
  body: `
      <h2>Categories that commonly need registration</h2>
      <ul>
        <li><strong>Cosmetics</strong> — product notification filing before sale</li>
        <li><strong>Food and health supplements</strong> — registration or self-declaration depending on category</li>
        <li><strong>Medical devices</strong> — classification-based registration with the health authority</li>
        <li><strong>Pharmaceuticals</strong> — the heaviest track: marketing authorisation with dossier review</li>
        <li><strong>Telecoms and wireless equipment</strong> — conformity certification for radio devices</li>
      </ul>
      <h2>How the process runs</h2>
      <ul>
        <li>A Vietnamese entity must hold the registration — the manufacturer, an appointed distributor or a registration holder service</li>
        <li>Dossiers typically require product specs, test reports, free-sale certificates and labels — many documents need legalisation</li>
        <li>Timelines range from weeks (cosmetic notification) to a year or more (drug marketing authorisation)</li>
      </ul>
      <h2>Common failure points</h2>
      <ul>
        <li>Registering under a distributor you later part with — the registration goes with the holder, not the brand</li>
        <li>Labels missing mandatory Vietnamese content</li>
        <li>Assuming an approval from another market carries over — Vietnam wants its own dossier</li>
      </ul>`,
  ctaH2: 'Launching a regulated product?', ctaP: 'Tell us the product type — we will map the registration track and holder options.' },

{ slug: 'virtual-office-fdi-rules-vietnam', cat: 'company-setup',
  cardT: 'Virtual Offices and FDI Companies: What Is Allowed',
  cardD: 'When a virtual office works as a registered address for a foreign-invested company, and where the restrictions bite.',
  title: 'Virtual Offices and FDI Companies in Vietnam — TTH Business',
  h1: 'Virtual Offices and FDI Companies: What Is Allowed',
  lead: 'A virtual office can work as a registered address — but not for every business line, and not in every building.',
  body: `
      <h2>The baseline rule</h2>
      <p>A foreign-invested company needs a real registered address — somewhere authorities can physically verify. The question is not "virtual or not" but whether the address and its landlord documentation qualify for your business lines.</p>
      <h2>Where virtual offices work</h2>
      <ul>
        <li>Consulting, IT, trading and service companies in many cases can register at serviced-office addresses</li>
        <li>The building must be legally allowed to host business registration — residential apartments and private homes are generally excluded</li>
        <li>The landlord must supply the documents the registration authority wants: ownership proof, lease, the right to sublease office space</li>
      </ul>
      <h2>Where they fail</h2>
      <ul>
        <li>Manufacturing, warehousing and retail activities need premises that match the activity</li>
        <li>Some conditional sectors want dedicated premises, not shared desks</li>
        <li>A registered address where inspections find nobody and nothing invites scrutiny — at minimum keep mail handling and a presence credible</li>
      </ul>
      <h2>Practical checklist</h2>
      <ul>
        <li>Confirm the provider can produce the landlord document set before signing</li>
        <li>Match the address type to your business lines — upgrading later means an ERC amendment</li>
        <li>Budget the address as a recurring cost — cheap addresses with missing papers cost more at filing</li>
      </ul>`,
  ctaH2: 'Need a compliant registered address?', ctaP: 'Tell us your business lines — we will confirm which address types qualify.' },

{ slug: 'business-visa-vs-work-permit-vietnam', cat: 'labour-immigration',
  cardT: 'Business Visa vs Work Permit in Vietnam',
  cardD: 'What each allows — meetings and market research versus actual employment — and where the line is drawn.',
  title: 'Business Visa vs Work Permit in Vietnam — TTH Business',
  h1: 'Business Visa vs Work Permit in Vietnam',
  lead: 'A business visa lets you visit and explore — it does not let you work. The line between them is enforced.',
  body: `
      <h2>What a business visa covers</h2>
      <ul>
        <li>Meetings, negotiations, conferences and market research</li>
        <li>Short exploratory trips before establishing a presence</li>
        <li>Duration and entries depend on the visa class — single or multiple entry, typically up to 90 days per entry</li>
      </ul>
      <h2>What needs a work permit</h2>
      <ul>
        <li>Any actual employment by a Vietnamese entity — managing, working, being paid for work performed in Vietnam</li>
        <li>Long-term assignment to a Vietnamese subsidiary or project</li>
        <li>Repeated "business trips" that look like continuous work — this is the pattern inspectors look for</li>
      </ul>
      <h2>The grey zone people get wrong</h2>
      <ul>
        <li>"I'm paid overseas" does not legalise working in Vietnam — the place of work matters, not the place of payment</li>
        <li>Founders running their own Vietnamese company need permits too — ownership does not exempt work</li>
        <li>Serial 90-day business visas with laptop work at a local office is a classic enforcement trigger</li>
      </ul>
      <h2>The practical sequence</h2>
      <ul>
        <li>Explore on a business visa; incorporate; then apply for work permits (or exemption) for the people who will actually operate</li>
        <li>Pair the permit with the right residence document for long stays — a TRC follows the permit</li>
      </ul>`,
  ctaH2: 'Unsure which route you need?', ctaP: 'Describe the role and stay pattern — we will confirm the correct documentation.' },

{ slug: 'business-license-fee-abolished-2026-vietnam', cat: 'tax-accounting',
  cardT: 'Business License Fee Abolished From January 2026',
  cardD: 'The annual business license tax ends for companies from 2026 — what it was, what changes, and what remains payable.',
  title: 'Business License Fee Abolished From 2026 — TTH Business',
  h1: 'Business License Fee Abolished From January 2026',
  lead: 'From 1 January 2026 the annual business license fee no longer applies to companies — a small but real cost removal for every entity.',
  body: `
      <p><em>Effective 1 January 2026 — applies to the 2026 fee year onward.</em></p>
      <h2>What the fee was</h2>
      <ul>
        <li>An annual levy every registered business paid, tiered by charter capital or revenue</li>
        <li>Newly established companies historically got a first-year exemption, then paid annually</li>
        <li>Amounts were modest — but missing the deadline still produced penalties</li>
      </ul>
      <h2>What changes now</h2>
      <ul>
        <li>Companies stop paying the annual license fee from 2026</li>
        <li>Related registration obligations should still be handled on time — abolishing the fee does not abolish other filings</li>
        <li>Business households and certain categories may have different treatment — check which side of the change you sit on</li>
      </ul>
      <h2>What remains payable</h2>
      <ul>
        <li>All substantive taxes — CIT, VAT, PIT, FCT — are untouched by this change</li>
        <li>Filing calendars continue as before; only the license-fee line drops off</li>
      </ul>`,
  ctaH2: 'Want your annual filing list checked?', ctaP: 'Send your entity type — we will confirm what 2026 still requires.' },

{ slug: 'fintech-company-vietnam-foreign-ownership', cat: 'data-technology',
  cardT: 'Fintech Companies in Vietnam: Ownership and Licences',
  cardD: 'Payment services, lending platforms and financial-adjacent tech — what foreign fintech founders can and cannot own.',
  title: 'Fintech Companies in Vietnam — TTH Business',
  h1: 'Fintech Companies in Vietnam: Ownership and Licences',
  lead: 'Fintech sits in regulated territory — the tech layer is open, but the financial activity underneath often needs a State Bank licence.',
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
  ctaH2: 'Building fintech for Vietnam?', ctaP: 'Describe the product flow — we will map which licence layer applies.' },

{ slug: 'cloud-computing-business-vietnam-setup', cat: 'data-technology',
  cardT: 'Cloud Computing Business in Vietnam: Setup Rules',
  cardD: 'Foreign ownership structures for cloud and data services — WTO commitments, telecoms overlay and the data-localisation angle.',
  title: 'Cloud Computing Business in Vietnam — TTH Business',
  h1: 'Cloud Computing Business in Vietnam: Setup Rules',
  lead: 'Selling cloud services into Vietnam touches telecoms regulation — the entity structure depends on whether you host, resell, or just write software.',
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
  ctaH2: 'Planning a cloud or data business?', ctaP: 'Tell us the service model — we will classify the regulatory treatment.' },

{ slug: 'pharmaceutical-registration-vietnam-guide', cat: 'fdi-market-entry',
  cardT: 'Pharmaceutical Product Registration in Vietnam',
  cardD: 'Drug registration with the Drug Administration — dossier requirements, timelines and the structures foreign pharma uses.',
  title: 'Pharmaceutical Product Registration in Vietnam — TTH Business',
  h1: 'Pharmaceutical Product Registration in Vietnam',
  lead: 'Drugs need marketing authorisation before sale — one of Vietnam\u2019s heaviest registration tracks, run by the Drug Administration.',
  body: `
      <h2>The approval</h2>
      <p>Every pharmaceutical product sold in Vietnam needs a marketing authorisation (registration number) issued by the Drug Administration of Vietnam. The dossier is substantial — CTD-format documentation covering quality, safety and efficacy, plus Certificates of Pharmaceutical Product from competent authorities.</p>
      <h2>Who holds the registration</h2>
      <ul>
        <li>A Vietnamese entity holds the marketing authorisation — manufacturers abroad cannot hold it directly</li>
        <li>Options: your own licensed Vietnamese subsidiary, an appointed MA-holder, or a distributor partner</li>
        <li>Who holds it matters commercially — a registration held by an ex-distributor does not move with the product</li>
      </ul>
      <h2>Timeline reality</h2>
      <ul>
        <li>Registration review commonly runs well beyond a year — new drugs and biologics longer still</li>
        <li>GMP compliance of the manufacturing site is checked — site status issues stall dossiers</li>
        <li>Renewals, variations and supplements each carry their own filing</li>
      </ul>
      <h2>Around the registration</h2>
      <ul>
        <li>Importing the product needs import licences tied to the MA</li>
        <li>Pricing declarations and tender rules govern how products reach hospitals</li>
        <li>Pharmacovigilance and recall duties attach to the MA holder</li>
      </ul>`,
  ctaH2: 'Registering pharma products in Vietnam?', ctaP: 'Tell us the product and current approvals — we will map the realistic path.' },

{ slug: 'e-visa-vietnam-business-travel-2026', cat: 'labour-immigration',
  cardT: 'Vietnam E-Visa for Business Travel in 2026',
  cardD: 'How the 90-day e-visa works for business visitors — eligibility, entries, limits and when you need more.',
  title: 'Vietnam E-Visa for Business Travel in 2026 — TTH Business',
  h1: 'Vietnam E-Visa for Business Travel in 2026',
  lead: 'The e-visa covers most short business trips — up to 90 days, single or multiple entry, applied for entirely online.',
  body: `
      <h2>What the e-visa gives you</h2>
      <ul>
        <li>Up to 90 days per entry, available as single or multiple entry</li>
        <li>Online application — no consulate visit needed for eligible nationalities</li>
        <li>Entry through approved international gates — airports, land borders and seaports on the published list</li>
      </ul>
      <h2>What it is for — and not for</h2>
      <ul>
        <li>Meetings, market research, contract talks, conferences — legitimate short business activity</li>
        <li><strong>Not work.</strong> An e-visa does not authorise employment or hands-on work for a Vietnamese entity</li>
        <li>Not residency — repeated consecutive stays are not a substitute for a work permit and TRC</li>
      </ul>
      <h2>Applying</h2>
      <ul>
        <li>Apply through the official immigration portal — third-party agents charge a markup on top</li>
        <li>Processing is a few working days in normal cases; apply before booking tight itineraries</li>
        <li>Print or carry the e-visa PDF — check the name, passport number and entry gate match your documents exactly</li>
      </ul>
      <h2>When you need more than an e-visa</h2>
      <ul>
        <li>Working in-country → work permit or exemption + appropriate visa/TRC</li>
        <li>Long assignments → employer-sponsored documentation, not visa runs</li>
      </ul>`,
  ctaH2: 'Planning business trips to Vietnam?', ctaP: 'Tell us the trip pattern — we will confirm the right visa class.' },

];
