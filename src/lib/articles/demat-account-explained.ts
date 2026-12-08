import type { Article } from "./types";

export const dematAccountExplained: Article = {
  slug: "demat-account-explained",
  title: "Demat Account Explained: How It Works, What It Costs and the Nomination Rules",
  titleTag: "Demat Account Explained: Trading vs Demat, BSDA Charges, Nominees (2026)",
  metaDescription:
    "What a demat account is, how it differs from a trading account, who NSDL, CDSL and depository participants are, the Basic Services Demat Account with nil AMC up to ₹4 lakh, and SEBI's nomination rules from September 2026.",
  excerpt:
    "A demat account holds your shares and bonds electronically; a trading account is what you buy and sell through. Here's how they fit together, what they cost and how to set nominees.",
  topic: "equity",
  datePublished: "2026-12-05",
  dateModified: "2026-12-05",
  readMinutes: 6,
  image: {
    src: "https://images.unsplash.com/photo-1768055105681-7d2096c5165f",
    alt: "Stock market charts on a tablet and screens",
    credit: "Jakub Żerdzicki",
    creditUrl: "https://unsplash.com/photos/j_hho1mE47s",
  },
  keywords: ["what is demat account", "demat vs trading account", "basic services demat account", "bsda amc", "demat nomination rules 2026", "nsdl cdsl"],
  verifyNote:
    "BSDA: SEBI circular SEBI/HO/MIRSD/POD-1/P/CIR/2024/91 dated 28 Jun 2024, effective 1 Sep 2024; holdings up to Rs 4 lakh nil AMC, Rs 4-10 lakh max Rs 100, above Rs 10 lakh not BSDA (TaxGuru copy, Business Standard). Earlier BSDA cap Rs 2 lakh: Business Standard, Tribune. Nomination: SEBI circular SEBI/HO/OIAE/OIAE_IAD-3/P/CIR/2026/12676 dated 29 May 2026, effective 1 Sep 2026: up to 3 nominees; single-holder accounts opened from then must nominate or opt out; optional for joint accounts (NSDL copy). Jan 2025 circular had allowed 10 nominees: Moneylife, Upstox. Online nomination via NSDL/CDSL portals: NSDL page, Alice Blue. NSDL and CDSL as depositories: SEBI/NSDL documents. Brokerage and account-opening charges deliberately not quoted (vary by DP).",
  body: [
    { kind: "quote", text: "**In short:** a **demat account** holds your shares, bonds, ETFs and other securities in electronic form, at a depository (NSDL or CDSL) through a **depository participant (DP)**, usually your broker or bank. A **trading account** is what you use to buy and sell on the exchange. If your holdings are worth ₹10 lakh or less, you can ask for a **Basic Services Demat Account**, with no annual charge up to ₹4 lakh. From 1 September 2026, you can name up to **3 nominees**." },

    { kind: "h2", text: "Demat account vs trading account" },
    { kind: "table", headers: ["", "Demat account", "Trading account"], rows: [
      ["What it does", "Holds securities you own, electronically", "Places buy and sell orders on the stock exchange"],
      ["Who runs it", "A depository participant (DP), linked to NSDL or CDSL", "A stockbroker registered with the exchange"],
      ["When you buy", "Shares are credited after settlement", "The order is placed and money is debited"],
      ["When you sell", "Shares are debited and delivered", "The sale proceeds are credited"],
    ] },
    { kind: "p", text: "Most brokers open both together, so they feel like one account. You need a demat account to hold shares, ETFs, bonds and sovereign gold bonds in electronic form. Mutual fund units can be held either in a demat account or directly with the fund house." },

    { kind: "h2", text: "Who's who: NSDL, CDSL and your DP" },
    { kind: "p", text: "India has two depositories, **NSDL** and **CDSL**, which keep the electronic records of who owns which securities. You don't deal with them directly to open an account. You open it through a **depository participant**, such as a broker or bank, which is registered with one of them. Your holdings statement shows which depository your account is with." },

    { kind: "h2", text: "What a demat account costs" },
    { kind: "p", text: "Charges are set by each DP, so compare them before you open an account. The common ones:" },
    { kind: "ul", items: [
      "**Annual maintenance charge (AMC):** a yearly fee for keeping the account.",
      "**Transaction charges:** a fee when shares are debited from your account, usually when you sell.",
      "**Account opening:** check whether your DP charges a fee.",
    ] },

    { kind: "h3", text: "Basic Services Demat Account (BSDA)" },
    { kind: "p", text: "SEBI requires DPs to offer a low-cost **BSDA** to eligible individuals. From 1 September 2024 the holding limit rose to ₹10 lakh (from ₹2 lakh), with these maximum annual charges:" },
    { kind: "table", headers: ["Value of holdings (debt and other securities combined)", "Maximum annual maintenance charge"], rows: [
      ["Up to ₹4 lakh", "Nil"],
      ["Above ₹4 lakh, up to ₹10 lakh", "₹100"],
      ["Above ₹10 lakh", "Not a BSDA; regular charges apply"],
    ] },
    { kind: "p", text: "Other charges on a BSDA are the same as on a regular account. If your holdings cross ₹10 lakh, the account moves to regular charges." },

    { kind: "h2", text: "Nomination: the 2026 rules" },
    { kind: "p", text: "A nominee receives the securities in your account if you die. SEBI's circular of 29 May 2026, effective **1 September 2026**, sets these rules:" },
    { kind: "ul", items: [
      "You can name **up to 3 nominees** for a demat account. (A January 2025 circular had allowed up to 10; SEBI has since brought the limit back to 3.)",
      "For **single-holder accounts** opened from 1 September 2026, you must either **name a nominee or file an opt-out declaration**.",
      "For **joint accounts**, nomination is optional.",
    ] },
    { kind: "p", text: "You can add or change nominees through your DP, or online through the NSDL or CDSL investor portals, depending on where your account is held." },

    { kind: "h2", text: "Before you open one" },
    { kind: "ol", items: [
      "Keep your **PAN, Aadhaar and bank account** details ready for KYC.",
      "Compare **AMC and transaction charges** across DPs, and ask for a **BSDA** if your holdings will be ₹10 lakh or less.",
      "**Name your nominees** when you open the account.",
      "Check that you receive the depository's **consolidated account statement** and transaction alerts.",
    ] },

    { kind: "faq", items: [
      { q: "Is a demat account the same as a trading account?", a: "No. A demat account holds your securities electronically, at NSDL or CDSL through a depository participant. A trading account places buy and sell orders on the exchange. Brokers usually open both together." },
      { q: "What is a Basic Services Demat Account?", a: "A low-cost demat account SEBI requires DPs to offer to eligible individuals with holdings of up to ₹10 lakh. There is no annual maintenance charge up to ₹4 lakh, and at most ₹100 a year between ₹4 lakh and ₹10 lakh." },
      { q: "How many nominees can I add to my demat account?", a: "Up to three, under SEBI's circular of 29 May 2026 that applies from 1 September 2026. Single-holder accounts opened from that date must name a nominee or opt out formally." },
      { q: "Do I need a demat account for mutual funds?", a: "No. Mutual fund units can be held in a demat account or directly in a folio with the fund house." },
    ] },

    { kind: "sources", items: [
      { title: "SEBI circular SEBI/HO/MIRSD/POD-1/P/CIR/2024/91, Facility for Basic Services Demat Account (28 June 2024), as reproduced by TaxGuru", url: "https://taxguru.in/sebi/sebi-circular-bsda-facility-financial-inclusion-ease-investing.html", note: "BSDA limits and maximum AMC" },
      { title: "SEBI: Circular listing, Facility for BSDA (28 June 2024)", url: "https://www.sebi.gov.in/legal/circulars/jun-2024/facility-for-basic-services-demat-account-bsda-for-financial-inclusion-and-ease-of-investing_84470.html" },
      { title: "Business Standard: What is a Basic Demat Account (July 2024)", url: "https://www.business-standard.com/markets/news/what-is-basic-demat-account-know-the-difference-charges-and-regulations-124070100425_1.html", note: "Limit raised from ₹2 lakh; automatic move to regular account above ₹10 lakh" },
      { title: "SEBI circular SEBI/HO/OIAE/OIAE_IAD-3/P/CIR/2026/12676 on nomination in demat accounts and MF folios (29 May 2026), via NSDL", url: "https://nsdl.com/nsdl/2026-08/32%20SEBI%20Circular%20dated%2029%20May%202026.pdf", note: "Up to 3 nominees; nominate or opt out; effective 1 September 2026" },
      { title: "Moneylife: SEBI allows up to 10 nominees in mutual funds and demat accounts (January 2025)", url: "https://moneylife.in/article/sebi-allows-up-to-10-nominees-in-mutual-funds-demat-accounts/76086.html" },
      { title: "NSDL: Nominee updation for demat accounts", url: "https://www.nsdl.com/investor-services-nominee-updation", note: "Online nomination through the NSDL portal" },
    ] },
  ],
};
