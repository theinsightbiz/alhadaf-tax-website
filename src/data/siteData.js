export const COMPANY = {
  name: 'ALHADAF ALMUTMYEZ',
  legalName: 'Alhadaf Almutmyez Tax Consultant L.L.C',
  shortTag: 'AA',
  tagline: 'Precision Tax Architecture for the United Arab Emirates',
  domain: 'alhadaftax.com',
  email: 'info@alhadaftax.com',
  phoneDisplay: '+971 4 000 0000',
  phoneHref: '+97140000000',
  whatsappNumber: '971500000000',
  address: 'Business Bay, Dubai, United Arab Emirates',
  hours: 'Mon – Fri: 9:00 AM – 6:00 PM GST | Sat: By Appointment',
  licenseBadge: 'UAE Federal Tax & Financial Advisory',
};

export const NAV_LINKS = [
  { id: 'overview', label: 'Overview' },
  { id: 'services', label: 'Practice Areas' },
  { id: 'calculator', label: 'Tax Estimator' },
  { id: 'process', label: 'Methodology' },
  { id: 'about', label: 'The Firm' },
  { id: 'insights', label: 'UAE FAQs' },
  { id: 'contact', label: 'Contact' },
];

export const HERO_METRICS = [
  { label: 'Corporate Tax Rate', value: '9%', note: 'Above AED 375K profit' },
  { label: 'Qualifying Free Zone', value: '0%', note: 'QFZP Eligible Income' },
  { label: 'Standard UAE VAT', value: '5%', note: 'FTA EmaraTax Ready' },
];

export const JURISDICTIONS = [
  'Federal Tax Authority (FTA)',
  'Dubai Mainland (DET)',
  'DIFC',
  'DMCC',
  'JAFZA',
  'IFZA Dubai',
  'ADGM Abu Dhabi',
  'RAKEZ',
  'Sharjah Publishing City',
  'DAFZA',
  'Meydan Free Zone',
  'Ajman Free Zone',
];

export const SERVICE_CATEGORIES = [
  'All Services',
  'Taxation',
  'Accounting & Audit',
  'Advisory & Compliance',
];

export const SERVICES = [
  {
    id: 'corporate-tax',
    code: '01',
    category: 'Taxation',
    icon: 'Landmark',
    title: 'UAE Corporate Tax Advisory',
    shortDesc:
      'End-to-end Federal Decree-Law No. 47 strategy, EmaraTax registration, QFZP structuring, and annual return filing.',
    highlight: '0% / 9% Optimization',
    overview:
      'Navigating the UAE Corporate Tax regime demands proactive structuring well before fiscal year-end. Alhadaf Almutmyez designs compliant tax architectures that lawfully optimize exemptions, Small Business Relief, and Qualifying Free Zone Person (QFZP) status.',
    deliverables: [
      'Corporate Tax Registration & EmaraTax profile setup',
      'Comprehensive Corporate Tax Impact Assessment',
      'Qualifying Free Zone Person (0% rate) eligibility & substance review',
      'Small Business Relief (revenue ≤ AED 3M) election & advisory',
      'Tax Group formation, restructuring & loss carry-forward planning',
      'Annual Corporate Tax computation, schedules & return filing',
    ],
    statutoryNote:
      'Registration deadlines follow trade license issuance month; late registration attracts an AED 10,000 administrative penalty.',
    documents: [
      'Valid UAE Trade License & MOA',
      'Shareholder / Authorized Signatory Emirates ID & Passport',
      'Audited or Management Financial Statements',
      'Free Zone Certificate (if applicable)',
    ],
  },
  {
    id: 'vat-consultancy',
    code: '02',
    category: 'Taxation',
    icon: 'Receipt',
    title: 'VAT Consultancy & Returns',
    shortDesc:
      'Mandatory and voluntary VAT registration, precision return filing, input tax recovery, and FTA health checks.',
    highlight: 'EmaraTax Filing',
    overview:
      'Value Added Tax touches every invoice, cross-border supply, and customs declaration. Our specialists protect your cash flow by eliminating misclassifications, preventing late penalties, and accelerating legitimate VAT refunds.',
    deliverables: [
      'Mandatory (AED 375K) & Voluntary (AED 187.5K) VAT Registration',
      'Monthly & Quarterly VAT Return preparation and submission',
      'VAT Refund claims (Standard, Business Visitors & UAE Nationals)',
      'VAT Health Check, Compliance Diagnostic & Voluntary Disclosures',
      'Tax Group registration, amendments & VAT deregistration',
      'Reverse Charge Mechanism & Designated Zone supply structuring',
    ],
    statutoryNote:
      'VAT returns and payments must be filed within 28 days following the end of each tax period.',
    documents: [
      'Sales & Purchase Tax Invoices (TRN verified)',
      'Customs Import/Export Declarations (Dubai Trade)',
      'Bank Statements & Credit/Debit Notes',
      'Existing TRN Certificate & Prior Returns',
    ],
  },
  {
    id: 'excise-tax',
    code: '03',
    category: 'Taxation',
    icon: 'Flame',
    title: 'Excise Tax Compliance',
    shortDesc:
      'Registration, Designated Zone warehouse controls, stockpiling calculations, and periodic FTA Excise filings.',
    highlight: '50% – 100% Regime',
    overview:
      'Businesses importing, producing, or stockpiling excisable goods face strict FTA supervision. We establish airtight inventory tracking, Designated Zone procedures, and accurate monthly declarations.',
    deliverables: [
      'Excise Tax Registration & Product Registration with FTA',
      'Designated Zone registration and stock movement compliance',
      'Monthly Excise Tax declaration preparation & filing',
      'Stockpiling calculations & deductible Excise Tax claims',
      'Excise Tax deregistration and audit readiness support',
    ],
    statutoryNote:
      'Excise returns are typically due by the 15th day of the month following the tax period.',
    documents: [
      'Trade License & Warehouse Tenancy (Ejari)',
      'Customs Code & Import/Production Records',
      'Product Ingredient & HS Code Specifications',
      'Inventory Movement Logs',
    ],
  },
  {
    id: 'transfer-pricing',
    code: '04',
    category: 'Taxation',
    icon: 'Globe2',
    title: 'Transfer Pricing & Cross-Border',
    shortDesc:
      'OECD-aligned arm’s-length benchmarking, Local & Master Files, Related Party disclosures, and DTT planning.',
    highlight: 'OECD Aligned',
    overview:
      'With UAE Corporate Tax adopting OECD Transfer Pricing guidelines, related-party transactions and connected-person remuneration require defensible economic documentation to withstand FTA scrutiny.',
    deliverables: [
      'Related Party & Connected Person transaction mapping',
      'Arm’s-length Benchmarking Studies & economic analysis',
      'Transfer Pricing Disclosure Form preparation',
      'Local File & Master File documentation drafting',
      'Intercompany agreement review & Double Taxation Treaty (DTT) planning',
    ],
    statutoryNote:
      'Mandatory documentation applies based on statutory revenue thresholds and related-party materiality.',
    documents: [
      'Group Organizational & Ownership Chart',
      'Intercompany Agreements & Invoices',
      'Director & Connected Person Remuneration Details',
      'Consolidated Financial Statements',
    ],
  },
  {
    id: 'accounting-bookkeeping',
    code: '05',
    category: 'Accounting & Audit',
    icon: 'BookOpenCheck',
    title: 'Accounting & Cloud Bookkeeping',
    shortDesc:
      'IFRS-compliant bookkeeping, Zoho Books & Xero architecture, backlog cleanup, and monthly MIS dashboards.',
    highlight: 'IFRS Ready',
    overview:
      'Tax accuracy is only as strong as the underlying general ledger. We transform raw transactions into audit-ready, IFRS-compliant financial statements powered by modern cloud accounting platforms.',
    deliverables: [
      'Monthly, Quarterly & Annual IFRS Bookkeeping',
      'Zoho Books, QuickBooks Online & Xero implementation and migration',
      'Backlog accounting cleanup and ledger reconciliation',
      'Accounts Payable, Receivable & Bank Reconciliation management',
      'Executive MIS reports, KPI dashboards & WPS Payroll processing',
    ],
    statutoryNote:
      'UAE tax laws require businesses to maintain accurate financial records for a minimum of 7 years.',
    documents: [
      'Chart of Accounts & Historical Trial Balance',
      'Corporate Bank & Credit Card Statements',
      'Vendor Bills, Customer Invoices & Payroll Sheets',
      'Fixed Asset Register & Loan Schedules',
    ],
  },
  {
    id: 'audit-assurance',
    code: '06',
    category: 'Accounting & Audit',
    icon: 'ShieldCheck',
    title: 'Audit, Assurance & Liquidation',
    shortDesc:
      'Internal audits, external audit coordination, Free Zone license renewal audit support, and liquidation filings.',
    highlight: 'Free Zone & Mainland',
    overview:
      'Whether renewing a Free Zone trade license, satisfying bank covenants, or preparing for an FTA audit, our assurance practice strengthens internal controls and delivers unshakeable financial credibility.',
    deliverables: [
      'Pre-Audit Readiness & IFRS Financial Statement preparation',
      'Internal Audit, Risk Assessment & SOP Control Design',
      'Free Zone Approved Auditor coordination (DMCC, JAFZA, IFZA, DIFC)',
      'Agreed-Upon Procedures (AUP) & Due Diligence reviews',
      'Company Liquidation & De-registration audit coordination',
    ],
    statutoryNote:
      'Qualifying Free Zone Persons and entities exceeding AED 50M revenue must maintain audited financial statements.',
    documents: [
      'Complete General Ledger & Trial Balance',
      'Signed Contracts, Leases & Loan Agreements',
      'Bank Confirmation Letters & Inventory Counts',
      'Prior Year Audited Financials',
    ],
  },
  {
    id: 'fta-disputes',
    code: '07',
    category: 'Advisory & Compliance',
    icon: 'Scale',
    title: 'FTA Tax Audits & Reconsideration',
    shortDesc:
      'Dedicated FTA tax audit defense, administrative penalty waivers, clarification requests, and TDRC representation.',
    highlight: 'Penalty Mitigation',
    overview:
      'Receiving an FTA audit notice or administrative penalty demands calm, technical precision. We review statutory grounds, prepare evidence-backed submissions, and represent your position clearly.',
    deliverables: [
      'FTA Tax Audit preparation, document staging & response management',
      'Administrative Penalty Waiver & Installment Plan applications',
      'Formal FTA Reconsideration Request drafting & filing',
      'Private Tax Clarification requests for complex transactions',
      'Tax Disputes Resolution Committee (TDRC) dossier support',
    ],
    statutoryNote:
      'Reconsideration requests must be submitted within 40 business days of notification of the FTA decision.',
    documents: [
      'Official FTA Decision / Penalty Notification',
      'Chronological Transaction & Filing Evidence',
      'Supporting Legal & Accounting Memoranda',
      'Power of Attorney / Authorized Signatory Docs',
    ],
  },
  {
    id: 'regulatory-compliance',
    code: '08',
    category: 'Advisory & Compliance',
    icon: 'FileCheck2',
    title: 'AML, UBO & Regulatory Compliance',
    shortDesc:
      'GoAML registration, AML/CFT policy frameworks, UBO registry updates, and Tax Residency Certificates (TRC).',
    highlight: 'Zero-Gap Governance',
    overview:
      'Regulatory scrutiny across the UAE continues to tighten for DNFBPs and corporate groups. We build pragmatic governance frameworks that keep your directors protected and your licenses spotless.',
    deliverables: [
      'GoAML Portal registration & Compliance Officer advisory',
      'Bespoke AML/CFT Policies, KYC/CDD & Risk Assessment frameworks',
      'Ultimate Beneficial Ownership (UBO) register maintenance & filings',
      'Tax Residency Certificate (TRC) applications for individuals & companies',
      'Economic Substance Regulations (ESR) historical reviews & compliance',
    ],
    statutoryNote:
      'DNFBPs (Real Estate, Precious Metals, Corporate Services) must maintain active GoAML and AML controls.',
    documents: [
      'Corporate Structure & Shareholding Registers',
      'Emirates ID, Visa & Entry/Exit Reports (for TRC)',
      'Ejari / Lease Agreement & Utility Bills',
      'Existing Compliance Policies (if any)',
    ],
  },
  {
    id: 'business-setup-cfo',
    code: '09',
    category: 'Advisory & Compliance',
    icon: 'Compass',
    title: 'UAE Setup & Virtual CFO',
    shortDesc:
      'Tax-smart Mainland & Free Zone incorporation, corporate banking readiness, budgeting, and fractional CFO advisory.',
    highlight: 'Strategic Growth',
    overview:
      'Choosing the wrong jurisdiction can lock a company into unnecessary tax exposure. We advise founders from day one—combining tax-efficient entity formation with boardroom-grade financial leadership.',
    deliverables: [
      'Mainland vs. Free Zone tax & commercial feasibility modeling',
      'Company Incorporation, Licensing & Corporate Bank Account readiness',
      'Virtual CFO: Cash-flow forecasting, budgeting & margin analysis',
      'Investor-ready Financial Models & Business Valuations',
      'Cross-border holding company & regional expansion structuring',
    ],
    statutoryNote:
      'Structuring your trade activities before license issuance can safeguard 0% Free Zone eligibility.',
    documents: [
      'Founder Passports & Activity Description',
      'Target Markets & Projected Revenue Model',
      'Existing Group Entity Details (if expanding)',
      'Banking & Cap-Table Preferences',
    ],
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Diagnostic & Tax Health Audit',
    subtitle: 'Clarity Before Commitment',
    duration: 'Days 1 – 3',
    description:
      'We inspect your trade license, corporate structure, accounting software, and prior filings to surface hidden risks, unrecovered input VAT, and 0% Free Zone opportunities.',
    outputs: [
      'Risk & Compliance Scorecard',
      'Tax Exposure Baseline Map',
      'Fixed-Fee Engagement Roadmap',
    ],
  },
  {
    step: '02',
    title: 'Architecture & EmaraTax Setup',
    subtitle: 'Built to FTA Specifications',
    duration: 'Days 4 – 10',
    description:
      'We configure your Chart of Accounts for IFRS & tax mapping, complete EmaraTax registrations, establish Transfer Pricing policies, and align invoicing templates.',
    outputs: [
      'FTA-Compliant Invoice & Ledger Mapping',
      'EmaraTax / GoAML Portal Setup',
      'Custom Compliance Calendar',
    ],
  },
  {
    step: '03',
    title: 'Precision Execution & Filing',
    subtitle: 'Zero-Surprise Deadlines',
    duration: 'Monthly / Quarterly',
    description:
      'Every VAT return, Corporate Tax computation, and MIS pack goes through a dual-layer maker-checker review before submission—never rushed at the 11th hour.',
    outputs: [
      'Reconciled IFRS Financial Pack',
      'Dual-Reviewed FTA Submissions',
      'Cash-Flow & Tax Liability Forecast',
    ],
  },
  {
    step: '04',
    title: 'Continuous FTA Shield & CFO Counsel',
    subtitle: 'Year-Round Partnership',
    duration: 'Ongoing',
    description:
      'As UAE cabinet decisions and FTA public clarifications evolve, we proactively adapt your strategy, defend your position in audits, and advise on expansion.',
    outputs: [
      'Proactive UAE Tax Law Briefings',
      'Dedicated Senior Tax Advisor',
      'Audit-Ready 7-Year Digital Archive',
    ],
  },
];

export const ABOUT_STATS = [
  { value: 100, suffix: '%', label: 'FTA & IFRS Alignment' },
  { value: 45, suffix: '+', label: 'UAE Free Zones & Mainland Covered' },
  { value: 24, suffix: 'hr', label: 'Partner-Led Response SLA' },
  { value: 7, suffix: 'yr', label: 'Digital Audit-Trail Archiving' },
];

export const FIRM_PILLARS = [
  {
    number: '01',
    title: 'Boutique Precision',
    tagline: 'Senior minds on every file.',
    description:
      'Unlike high-volume factories that hand your books to junior processors, every Alhadaf Almutmyez engagement is architected and reviewed by seasoned UAE tax specialists.',
    metric: 'Dual-Layer Review',
  },
  {
    number: '02',
    title: 'FTA-First Defense',
    tagline: 'Documentation built for scrutiny.',
    description:
      'We treat every transaction as if an FTA tax audit is scheduled tomorrow—maintaining crystal-clear working papers, TRN validations, and statutory memos.',
    metric: 'Audit-Ready Always',
  },
  {
    number: '03',
    title: 'Cross-Border Fluency',
    tagline: 'Dubai connected to the world.',
    description:
      'From GCC trading houses to UK, India, and Singapore holding structures, we align UAE Corporate Tax with international treaties and Transfer Pricing standards.',
    metric: 'Global Tax Treaties',
  },
  {
    number: '04',
    title: 'Cloud-Native Finance',
    tagline: 'Real-time visibility, zero paper trails.',
    description:
      'We pair tax mastery with modern automation—Zoho Books, Xero, and live executive dashboards—so founders make decisions on live numbers, not last year’s spreadsheets.',
    metric: 'Live MIS Clarity',
  },
];

export const LEADERSHIP_TEAM = [
  {
    id: 'sami-joseph',
    index: '01',
    initials: 'SJ',
    name: 'Sami Joseph',
    role: 'Chief Operating Officer',
    image: '/sami-joseph.jpg',
    bio: 'Sami Joseph brings professional tax experience across the UK and UAE, supported by a background in Economics and International Accounting. His work focuses on helping businesses understand complex tax matters and translate technical requirements into practical action.',
    specialties: ['UK & UAE Tax', 'International Accounting', 'Advisory Delivery'],
  },
  {
    id: 'hrithik-raj',
    index: '02',
    initials: 'HR',
    name: 'Hrithik Raj',
    role: 'Chief Executive Officer',
    image: '/hrithik-raj.jpg',
    bio: "Hrithik Raj leads Alhadaf Almutmyez Tax Consultant L.L.C. His focus is on the firm's strategic direction, institutional development, and long-term client relationships.",
    specialties: ['Strategic Direction', 'Institutional Growth', 'Client Partnerships'],
  },
];

export const FAQ_CATEGORIES = ['All', 'Corporate Tax', 'VAT', 'Free Zones', 'Audits & Penalties'];

export const FAQS = [
  {
    id: 1,
    category: 'Corporate Tax',
    question: 'Who is required to register for UAE Corporate Tax and what is the rate?',
    answer:
      'All UAE Mainland companies, Free Zone entities (including offshore/holding entities), and foreign juridical persons with a Permanent Establishment or nexus in the UAE must register for Corporate Tax on EmaraTax. Taxable net profit up to AED 375,000 is taxed at 0%, and taxable profit exceeding AED 375,000 is taxed at 9%.',
  },
  {
    id: 2,
    category: 'Free Zones',
    question: 'Do Free Zone companies still enjoy 0% Corporate Tax in the UAE?',
    answer:
      'Yes—if the entity qualifies as a Qualifying Free Zone Person (QFZP). To retain the 0% rate on Qualifying Income, the company must maintain adequate substance in the UAE, earn Qualifying Income under Cabinet & Ministerial Decisions, comply with arm’s-length Transfer Pricing rules, maintain audited financial statements, and stay within the de minimis threshold for non-qualifying revenue.',
  },
  {
    id: 3,
    category: 'Corporate Tax',
    question: 'What is Small Business Relief and can my company claim it?',
    answer:
      'Resident taxable persons whose gross revenue does not exceed AED 3,000,000 in the relevant tax period and all previous tax periods (for periods ending on or before 31 December 2026) may elect for Small Business Relief, treating their taxable income as zero. Note that QFZPs and Multinational Enterprise Group members (revenue > AED 3.15B) cannot elect this relief.',
  },
  {
    id: 4,
    category: 'VAT',
    question: 'When is UAE VAT registration mandatory vs. voluntary?',
    answer:
      'VAT registration is mandatory if your taxable supplies and imports exceed AED 375,000 over the past 12 months or are expected to exceed AED 375,000 in the next 30 days. Voluntary registration is available once taxable supplies or taxable expenses cross AED 187,500—often beneficial for startups looking to recover input VAT on setup costs.',
  },
  {
    id: 5,
    category: 'Audits & Penalties',
    question: 'Can administrative tax penalties imposed by the FTA be reduced or waived?',
    answer:
      'In qualifying circumstances, yes. Businesses can submit a formal Reconsideration Request within 40 business days if an assessment or penalty is disputed, or apply for an Administrative Penalty Waiver / Installment Plan by demonstrating valid statutory excuses and full compliance remediation.',
  },
  {
    id: 6,
    category: 'Audits & Penalties',
    question: 'How does Alhadaf Almutmyez onboard new clients with messy or backlogged accounts?',
    answer:
      'We begin with a structured 72-hour diagnostic of your bank feeds, invoices, and EmaraTax portal. From there, we execute a clean backlog reconstruction in Zoho Books or Xero, reconcile prior VAT/CT gaps, file any needed Voluntary Disclosures, and transition you onto a smooth monthly compliance cadence.',
  },
];
