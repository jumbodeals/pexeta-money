import type { Article } from "./types";

export const savingsAccountInterestCalculationSweepInFd: Article = {
  slug: "savings-account-interest-calculation-sweep-in-fd",
  title: "Savings Account Interest: How It's Calculated, and How Sweep-in FDs Work",
  titleTag: "How Savings Account Interest Is Calculated in India (Daily Balance) + Sweep-in FDs",
  metaDescription:
    "How Indian banks calculate savings account interest on your end-of-day balance and credit it at least quarterly, why the rate can change above ₹1 lakh, and how auto-sweep or sweep-in FDs move surplus money into fixed deposits, with SBI's MOD rules as an example.",
  excerpt:
    "Savings account interest is worked out on your balance at the end of every day and paid at least every quarter. Here's the RBI rule, a worked example, and how a sweep-in FD can earn FD interest on money you don't need right now.",
  topic: "cash-and-savings",
  datePublished: "2026-12-24",
  dateModified: "2026-12-24",
  readMinutes: 5,
  image: {
    src: "https://images.unsplash.com/photo-1607863680198-23d4b2565df0",
    alt: "A pink piggy bank on a wooden table",
    credit: "Andre Taissin",
    creditUrl: "https://unsplash.com/photos/pink-pig-coin-bank-on-brown-wooden-table-5OUMf1Mr5pU",
  },
  keywords: [
    "savings account interest calculation",
    "daily product basis savings interest",
    "savings account interest credited quarterly",
    "sweep in fd",
    "auto sweep facility",
    "sbi mod scheme",
  ],
  verifyNote:
    "Plan sheet row 42 (24 Dec 2026). RBI Interest Rate on Deposits Directions 2025 (page for RRBs, updated 1 Oct 2026; same wording as commercial bank directions): daily product = end-of-day balance; uniform rate up to ₹1 lakh; differential rates allowed above ₹1 lakh; credited at quarterly or shorter intervals; rates uniform across branches/customers, published, not negotiable; interest credited regardless of operational status. Daily product since 1 Apr 2010 (RBI circular). SBI MODS (sbi.bank.in): auto sweep threshold ₹50,000, min resultant SB balance ₹35,000, tenor 1–5 years; earlier ₹35,000/₹25,000 (Business Today Sep 2025); breakable in units of ₹1,000 (Angel One/Business Standard); reverse sweep (Trade Brains). Example uses an illustrative 2.5% rate, labelled as such; arithmetic checked: ₹1,00,000 × 2.5% × 91/365 = ₹623.29; ₹50,000×45 days + ₹1,50,000×46 days at 2.5% = ₹626.71 (same rate assumed for whole balance).",
  body: [
    { kind: "quote", text: "**In short:** Banks calculate savings interest on your **balance at the end of each day** and must credit it **at least once a quarter**. Up to **₹1 lakh**, a bank has to pay the same rate whatever your balance; above ₹1 lakh it may pay a different rate. A **sweep-in FD** (auto sweep) moves money above a set balance into a fixed deposit, and brings it back if you need it." },

    { kind: "h2", text: "The RBI rules" },
    { kind: "ul", items: [
      "**Daily balance:** interest is calculated on a **daily product** basis, which RBI defines as interest applied on the end-of-day balance. Banks have done this since 1 April 2010.",
      "**Same rate up to ₹1 lakh:** a bank must set one uniform rate on balances up to ₹1 lakh.",
      "**Different rates above ₹1 lakh:** a bank may offer a different rate on any end-of-day balance above ₹1 lakh.",
      "**Paid at least quarterly:** interest must be credited at quarterly or shorter intervals.",
      "**Published and fixed:** rates must be the same across branches and customers, published in advance, and not negotiated with individual depositors.",
      "**Even if the account is frozen:** interest keeps being credited whatever the account's operational status.",
    ] },

    { kind: "h2", text: "A worked example" },
    { kind: "formula", text: "Daily interest = end-of-day balance × annual rate ÷ 365", note: "Added up over the quarter and credited to the account." },
    { kind: "p", text: "Suppose your bank pays **2.5% a year** (an example rate; check your bank's published rates) and the quarter has 91 days:" },
    { kind: "table", headers: ["Balance in the quarter", "Interest for the quarter"], rows: [
      ["₹1,00,000 every day for 91 days", "₹1,00,000 × 2.5% × 91 ÷ 365 = **₹623.29**"],
      ["₹50,000 for 45 days, then ₹1,50,000 for 46 days", "(₹50,000 × 45 + ₹1,50,000 × 46) × 2.5% ÷ 365 = **₹626.71**, if the same rate applies to the whole balance"],
    ] },
    { kind: "p", text: "Because the balance is counted every day, money that comes in mid-quarter starts earning straight away. If your bank pays a different rate above ₹1 lakh, the part above ₹1 lakh is calculated at that rate." },

    { kind: "h2", text: "How a sweep-in FD works" },
    { kind: "p", text: "Many banks link a savings account to fixed deposits. When your balance goes above a set level, the extra is moved into an FD automatically (**auto sweep**). If you later need money for a payment, the bank breaks part of the FD and moves it back (**reverse sweep**)." },
    { kind: "p", text: "**Example: SBI's Multi Option Deposit (MOD)**" },
    { kind: "table", headers: ["Feature", "SBI MOD"], rows: [
      ["Sweep starts when the savings balance is above", "₹50,000"],
      ["Minimum balance left in savings after a sweep", "₹35,000"],
      ["FD tenure", "1 to 5 years"],
      ["Breaking the FD", "In units of ₹1,000; the rest keeps earning"],
    ] },
    { kind: "p", text: "SBI raised the threshold from ₹35,000 to ₹50,000 in September 2025, so check your own bank's current terms. Other banks run similar facilities with their own limits." },

    { kind: "h2", text: "Things to check" },
    { kind: "ul", items: [
      "**Your bank's published savings rates**, including any slab above ₹1 lakh.",
      "**Sweep threshold, unit size and FD tenure.**",
      "**Premature withdrawal rules** for the swept FD; see our [fixed deposit guide](/learn/fixed-deposit-interest-tds-insurance).",
      "**Tax:** savings and FD interest is taxable income, and FD interest can attract TDS. Our FD guide covers the details.",
      "**Emergency money:** keep enough in easy reach; see [how big your emergency fund should be](/learn/emergency-fund-how-much-where).",
    ] },

    { kind: "faq", items: [
      { q: "How is savings account interest calculated in India?", a: "On your balance at the end of each day (the daily product basis), and credited at least once a quarter." },
      { q: "Can a bank pay a higher rate on bigger balances?", a: "Only above ₹1 lakh. Up to ₹1 lakh, RBI requires one uniform rate; above that, banks may set different rates." },
      { q: "How often is savings interest credited?", a: "At quarterly or shorter intervals." },
      { q: "What is a sweep-in FD?", a: "A facility that moves money above a set savings balance into a fixed deposit automatically, and breaks the FD to cover payments if your savings balance runs short." },
      { q: "What is SBI's auto-sweep threshold?", a: "SBI's MOD sweeps money in when the savings balance goes above ₹50,000, leaving at least ₹35,000 in the account." },
    ] },

    { kind: "sources", items: [
      { title: "RBI: Interest Rate on Deposits Directions, 2025 (updated 1 Oct 2026)", url: "https://www.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13054", note: "Daily product, uniform rate up to ₹1 lakh, quarterly credit, published rates" },
      { title: "RBI: Payment of interest on savings bank accounts on a daily product basis", url: "https://website.rbi.org.in/documents/87730/39872377/BC128SBD24409.pdf", note: "From 1 April 2010" },
      { title: "SBI: Multi Option Deposit Scheme (MODS)", url: "https://sbi.bank.in/web/personal-banking/investments-deposits/deposits/mod", note: "₹50,000 threshold, ₹35,000 resultant balance, 1–5 years" },
      { title: "Business Today: SBI raises auto sweep deposit threshold to ₹50,000 (Sep 2025)", url: "https://www.businesstoday.in/personal-finance/investment/story/sbi-raises-auto-sweep-deposit-threshold-to-rs-50000-heres-what-it-means-for-investors-494382-2025-09-17" },
      { title: "Angel One: SBI raises minimum auto-sweep limit to ₹50,000", url: "https://www.angelone.in/news/market-updates/sbi-raises-minimum-auto-sweep-limit-in-savings-accounts-to-50-000", note: "Sweeps in multiples of ₹1,000" },
      { title: "Trade Brains: SBI Multi Option Deposit Scheme", url: "https://tradebrains.in/money/sbi-multi-option-deposit-scheme-how-1-15-lakh-surplus-in-your-savings-account-can-earn-up-to-8108-interest/", note: "Reverse sweep" },
    ] },
  ],
};
