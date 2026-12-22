// Every piece of firm information on the site, taken verbatim from
// "Oak and Themis LLP - Firm Profile.pdf". Edit content here, not in components.

export const firm = {
  name: "Oak & Themis",
  legalName: "Oak & Themis LLP",
  descriptor: "Advocates & Legal Consultants",
  tagline: "Litigation and advisory counsel before courts and tribunals across India",
  cities: ["New Delhi", "Noida", "Lucknow"],
  email: "info@oakandthemis.com",
  website: "www.oakandthemis.com",
  // The profile's closing notice, with "profile" read as "website".
  notice:
    "This website is provided for information only, at the request of the recipient. It is not an advertisement or solicitation of work within the meaning of the Bar Council of India Rules, and nothing in it constitutes legal advice.",
};

export const introduction = {
  label: "Introduction",
  title: "Litigation and advisory counsels across courts and tribunals in India",
  body: "Oak & Themis LLP is a firm of advocates and legal consultants with offices in New Delhi, Noida and Lucknow. We act for companies, institutions and individuals in disputes and in the advisory work that prevents them.",
};

export const disputes = {
  title: "Disputes and litigation",
  paragraphs: [
    "Our litigation practice runs from pre-litigation notices and interim relief to final hearing and execution. We conduct commercial suits and recovery proceedings, trade mark, copyright, patent and design infringement actions, and arbitrations under the Arbitration and Conciliation Act, including the enforcement and challenge of domestic and foreign awards. We appear in insolvency proceedings before the NCLT, in employment and labour disputes before Labour Courts, and for complainants and service providers before Consumer Commissions.",
    "Our appellate practice takes matters through every tier of review. We act for appellants and respondents in first and second appeals and intra-court appeals before the High Courts, including appeals from commercial decrees, appeals under Section 37 of the Arbitration and Conciliation Act, and IP appeals from infringement judgments and orders of the Registrar of Trade Marks and the Controller of Patents. We appear before the NCLAT and the State and National Consumer Commissions, and challenge Labour Court awards in writ jurisdiction under Articles 226 and 227.",
    "Before the Supreme Court, we draft and oppose special leave petitions, brief Senior Advocates on civil appeals, while seeking and resisting stays and interim protection so that a favourable decree is not lost, or an adverse one enforced, pending appeal.",
  ],
};

export const advisory = {
  title: "Advisory and compliance",
  paragraphs: [
    "Our advisory and compliance practice helps employers meet their labour and employment obligations before they turn into disputes. We advise on the four Labour Codes and on the central and state rules under them, including the transition from the legacy statutes.",
    "We obtain and renew licences and registrations for factories, establishments and contractors, and handle PF, ESI and state shops and establishments registrations. We design and audit compliance frameworks and advise principal employers on their liability for contractor defaults.",
    "We draft employment contracts, policies and handbooks, advise on POSH compliance. We also conduct labour-law due diligence in transactions and respond to inspection reports, show-cause notices and prosecutions, including compounding, so that advisory and contentious work stay under one roof.",
  ],
};

export type PracticeGroup = "litigation" | "advisory";

export const groupLabel: Record<PracticeGroup, string> = {
  litigation: "Disputes and litigation",
  advisory: "Advisory and compliance",
};

export type Practice = { slug: string; name: string; text: string; groups: PracticeGroup[] };

export const practices: Practice[] = [
  { slug: "commercial-litigation", name: "Commercial Litigation & Recovery", groups: ["litigation"],
    text: "Commercial suits, recovery and execution proceedings, summary judgment and interim relief before High Courts and commercial courts." },
  { slug: "arbitration", name: "Arbitration & ADR", groups: ["litigation"],
    text: "Proceedings under Sections 9, 11, 17, 34 and 36 of the A&C Act, enforcement and challenge of domestic and foreign awards, and mediation." },
  { slug: "intellectual-property", name: "Intellectual Property & Media", groups: ["litigation"],
    text: "Trade mark, copyright, patent and design suits, rectification, oppositions, copyright licensing and royalty disputes." },
  { slug: "labour-employment", name: "Labour & Employment", groups: ["litigation", "advisory"],
    text: "External counsel on labour compliances, proceedings before Labour Courts, and claims concerning terminated employees and unpaid dues. Advisory on retrenchment, POSH policies, maternity benefits, among others." },
  { slug: "insolvency", name: "Insolvency & Restructuring", groups: ["litigation"],
    text: "Sections 7, 8 and 9 IBC petitions, CIRP and personal-guarantor proceedings before the NCLT and NCLAT, and matters before DRT and DRAT representing banks and financial institutions." },
  { slug: "consumer", name: "Consumer Disputes", groups: ["litigation"],
    text: "Complaints, replies and appeals before State and National Consumer Commissions, for consumers and service providers." },
  { slug: "supreme-court", name: "Supreme Court & Constitutional", groups: ["litigation"],
    text: "Special leave petitions, interim applications, interventions and constitutional and other briefs prepared for Senior Advocates." },
  { slug: "corporate-advisory", name: "Corporate Advisory & Compliance", groups: ["advisory"],
    text: "Due diligence, SEBI and Companies Act compliance, power purchase or supply agreements, licence and assignment agreements, among various others." },
];

export const forums = [
  "Supreme Court of India", "Delhi High Court", "Allahabad High Court", "Madras High Court",
  "Gujarat High Court", "NCLT", "NCLAT", "NGT", "APTEL", "Appellate Tribunal (PMLA / FEMA)", "DRT",
  "Arbitral Tribunals", "Labour Courts", "Commercial Courts", "District Courts", "Consumer Commissions",
];

export const sectors = [
  "Automobiles", "FMCG", "General insurance", "Pharmaceuticals", "Hospitality & real estate",
  "Music, media & events", "Fashion & design", "Industrial development authorities", "Banking & financial services",
];

export type Matter = { title: string; text: string };
export type Person = {
  slug: string; name: string; fullName: string; role: string; photo: string; education: string;
  phone: string; email: string; bio: string[]; matters: Matter[];
};

export const people: Person[] = [
  {
    slug: "shashank-dwivedi", name: "Shashank S. Dwivedi", fullName: "Shashank Shekhar Dwivedi", role: "Partner",
    photo: "/img/shashank-dwivedi.jpg", phone: "+91 84491 14937", email: "shashank@oakandthemis.com",
    education: "B.A. LL.B. (Hons.), Institute of Law, Nirma University · Ahmedabad",
    bio: [
      "A disputes and advisory lawyer whose practice spans arbitration, insolvency, commercial and consumer litigation, and labour and employment law. He is external counsel on labour and employment matters to a leading multinational automobile manufacturer and a leading Indian FMCG company, and has successfully led mediation and conciliation proceedings involving multiple stakeholders.",
      "His work includes proceedings under the Arbitration and Conciliation Act, resisting the enforcement of domestic and foreign arbitral awards, CIRP and other IBC matters, and preparing special leave petitions and constitutional briefs for Senior Advocates.",
    ],
    matters: [
      { title: "Gayatri Balasamy v. ISG Novasoft (SC)", text: "For an intervenor before the Constitution Bench on the power to modify arbitral awards, where his submissions led to the dissent by Hon’ble Mr. Justice K. V. Vishwanathan." },
      { title: "Manav Bhanot v. NHAI (SC)", text: "For the Appellant on solatium and interest under the National Highways Act, leading to a successful award." },
      { title: "Sunita & Ors. v. JS Bank Ltd. (NCLAT)", text: "Notice issued on whether a compromise arbitral award can alter a director's personal guarantee." },
      { title: "Intec Capital v. Swadesh Essfil", text: "For Corporate Debtor in Section 7 IBC proceedings successfully dismissed before NCLT, Ahmedabad on ground of limitation, incorrect computation of debt as per RBI Circulars, among others." },
    ],
  },
  {
    slug: "ritvik-jha", name: "Ritvik Jha", fullName: "Ritvik Jha", role: "Partner",
    photo: "/img/ritvik-jha.jpg", phone: "+91 79872 24188", email: "ritvik@oakandthemis.com",
    education: "B.A. LL.B. (Hons.), Institute of Law, Nirma University · Ahmedabad",
    bio: [
      "A commercial and intellectual property litigator whose practice covers trade mark, copyright, patent, design and commercial disputes, along with consumer and labour matters. He has appeared before the Delhi and Madras High Courts, commercial courts, NCLT, consumer forums and labour authorities, and was previously associated with ADP Law Offices, Khurana & Khurana and Sim and San.",
      "He has various publication in the field of intellectual property and commercial disputes.",
    ],
    matters: [
      { title: "Ocean Pearl Hotels v. Prestige Estates (DHC)", text: "Ex parte ad-interim injunction granted in a trade mark dispute (2026)." },
      { title: "Helsinn Healthcare v. AET Laboratories (DHC)", text: "Ex parte ad-interim order vacated in a patent dispute (2025)." },
      { title: "Rahul Mishra v. Nishchaiy Sajdeh (DHC)", text: "Ex parte ad-interim injunction for passing off and copyright infringement (2025)." },
      { title: "Venkatesh Coke and Power (NCLT)", text: "Share-capital reduction petition dismissed on the creditor's submissions (2025)." },
    ],
  },
];

// The profile gives addresses for Noida and Lucknow only.
export const offices = [
  { city: "Noida", lines: ["D-47, Sector 47", "Noida", "Uttar Pradesh", "201301"] },
  { city: "Lucknow", lines: ["5, Kahlon Garden City", "Sector 12, Vrindavan Yojna", "Lucknow, Uttar Pradesh", "226029"] },
];

export const nav = [
  { href: "/firm", label: "The Firm" },
  { href: "/practice", label: "Practice" },
  { href: "/people", label: "People" },
  { href: "/contact", label: "Contact" },
];
