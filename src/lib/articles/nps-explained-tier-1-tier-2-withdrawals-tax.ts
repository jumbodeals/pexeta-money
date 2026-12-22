import type { Article } from "./types";

export const npsExplainedTier1Tier2WithdrawalsTax: Article = {
  slug: "nps-explained-tier-1-tier-2-withdrawals-tax",
  title: "NPS Explained: Tier I and Tier II Accounts, Withdrawals and Tax",
  titleTag: "NPS Explained: Tier I vs Tier II, Withdrawal Rules and Tax (2026)",
  metaDescription:
    "How the National Pension System works: Tier I and Tier II accounts, the tax deductions in the old and new regimes, partial withdrawals, the 80% lump sum now allowed at exit for non-government subscribers, and how much of it is tax-free.",
  excerpt:
    "NPS is a market-linked pension account with two parts: a locked Tier I account that carries the tax benefits, and an optional Tier II account you can withdraw from any time. Here is how each works, what you can take out and when, and how it is taxed.",
  topic: "money-basics",
  datePublished: "2026-12-22",
  dateModified: "2026-12-22",
  readMinutes: 6,
  image: {
    src: "https://images.unsplash.com/photo-1633158829585-23ba8f7c8caf",
    alt: "A person stacking coins on a table",
    credit: "Towfiqu barbhuiya",
    creditUrl: "https://unsplash.com/photos/a-person-stacking-coins-on-top-of-a-table-jpqyfK7GB4w",
  },
  keywords: [
    "nps explained",
    "nps tier 1 vs tier 2",
    "nps withdrawal rules",
    "nps tax benefit",
    "nps 80 percent withdrawal",
    "nps partial withdrawal",
  ],
  verifyNote:
    "Plan sheet row 38 (22 Dec 2026). Tier I/II: Tier II needs Tier I; Tier II withdraw fully/partly any time (Bank of Maharashtra blog; Bajaj Finserv); min contributions Tier I Rs 500 per contribution and Rs 1,000 a year, Tier II Rs 250 at opening (TaxGuru). Tax: 80CCD(1) within 80CCE Rs 1.5 lakh and 80CCD(1B) extra Rs 50,000 old regime only; 80CCD(2) employer up to 14% of basic+DA in new regime, 10% old regime private, 14% central govt either (ClearTax; Tata Capital; Protean). Tier II no deduction except govt employees' Tier II tax saver with 3-year lock-in (ClearTax/TaxGuru/IndiaPost.org citing NPS Trust). Exit (PFRDA Exits and Withdrawals Amendment Regulations 2025, gazette 12 Dec 2025): non-govt normal exit up to 80% lump sum, min 20% annuity when corpus above Rs 12 lakh; Rs 8-12 lakh up to Rs 6 lakh lump sum, rest via SLW/SUR or annuity; up to Rs 8 lakh 100% lump sum; govt subscribers 60:40; stay invested to 85; premature exit non-govt up to 20% lump sum, 80% annuity (Business Today; Angel One; Upstox; TaxGuru; gconnect). Partial withdrawal: after 3 years, up to 25% of own contributions, up to four times before 60 (Bank of Maharashtra; Protean). Tax at exit: 60% lump sum exempt u/s 10(12A); extra 20% taxable at slab unless law amended (Business Standard 23 Dec 2025; Dezerv says Income-tax Act 2025 from April 2026 kept 60%); annuity taxed at slab; partial withdrawal up to 25% of own contribution exempt u/s 10(12B) (ClearTax; TaxGuru). Did not use small-corpus thresholds for premature exit (sources differ). No return claims.",
  body: [
    { kind: "quote", text: "**In short:** The **National Pension System (NPS)** is a pension account regulated by **PFRDA** that invests in equity, bonds and government securities. **Tier I** is the main account: it carries the tax benefits and stays locked until 60, apart from limited partial withdrawals. **Tier II** is optional and works like a savings account you can draw from any time, without the tax benefits. At 60, non-government subscribers can now take **up to 80% as a lump sum**, but only **60% of the corpus is tax-free**." },

    { kind: "h2", text: "Tier I and Tier II at a glance" },
    { kind: "table", headers: ["", "Tier I", "Tier II"], rows: [
      ["Purpose", "Retirement pension account", "Optional savings account"],
      ["Who can open", "Any eligible Indian citizen", "Only those who already have Tier I"],
      ["Minimum contribution", "₹500 per contribution, ₹1,000 a year", "₹250 at opening"],
      ["Withdrawals", "Locked until 60; limited partial withdrawals", "Any time, fully or partly"],
      ["Tax deduction on contributions", "Yes (see below)", "No, except a government employees' Tier II tax-saver account with a 3-year lock-in"],
    ] },
    { kind: "p", text: "NPS also charges fees, including the Point of Presence charges that changed on 1 December 2026. See [NPS charges from December 2026](/learn/nps-charges-december-2026)." },

    { kind: "h2", text: "Tax benefits on what you put in" },
    { kind: "table", headers: ["Deduction", "What it covers", "Old regime", "New regime"], rows: [
      ["Section 80CCD(1)", "Your own Tier I contribution", "Yes, within the ₹1.5 lakh limit shared with 80C", "No"],
      ["Section 80CCD(1B)", "Your own Tier I contribution, over and above ₹1.5 lakh", "Up to ₹50,000 more", "No"],
      ["Section 80CCD(2)", "Your employer's contribution to your Tier I", "Up to 10% of basic + DA (14% for central government employees)", "Up to 14% of basic + DA"],
    ] },
    { kind: "p", text: "In the new regime, the **employer's contribution** is the only NPS deduction left. Not sure which regime suits you? Try the [income tax calculator](/calculators/income-tax-calculator)." },

    { kind: "h2", text: "Taking money out before 60" },
    { kind: "ul", items: [
      "**Partial withdrawal from Tier I:** allowed after **3 years** in NPS, up to **25% of your own contributions** each time (not your employer's or the returns), for specified purposes. You can do this up to **four times** before 60.",
      "**Tier II:** withdraw any amount, any time, as long as the account is active.",
      "**Leaving NPS early (premature exit):** non-government subscribers can take only **up to 20%** as a lump sum; at least **80%** must buy an annuity, a regular pension from an insurer.",
    ] },

    { kind: "h2", text: "What you get at 60: the new 80% rule" },
    { kind: "p", text: "PFRDA's amended exit rules, notified on 12 December 2025, raised the lump sum for **non-government subscribers** (All Citizen and Corporate NPS) from 60% to 80%. What you can take depends on the size of the corpus:" },
    { kind: "table", headers: ["Corpus at exit", "Lump sum", "The rest"], rows: [
      ["Up to ₹8 lakh", "All of it", "Nothing has to buy an annuity"],
      ["₹8 lakh to ₹12 lakh", "Up to ₹6 lakh", "Through systematic withdrawals or an annuity"],
      ["Above ₹12 lakh", "Up to 80%", "At least 20% buys an annuity"],
    ] },
    { kind: "p", text: "**Government employees** stay on the older split: up to 60% as a lump sum and at least 40% in an annuity. All subscribers can now **stay invested until 85** and defer the lump sum or annuity until then." },

    { kind: "h2", text: "How withdrawals are taxed" },
    { kind: "table", headers: ["Money out", "Tax"], rows: [
      ["Lump sum at 60, up to 60% of the corpus", "Tax-free"],
      ["Lump sum above 60% (the extra 20% now allowed)", "Taxable at your slab rate, unless the tax law is changed"],
      ["Annuity (pension) income", "Taxable at your slab rate each year"],
      ["Partial withdrawal up to 25% of your own contributions", "Tax-free"],
    ] },
    { kind: "p", text: "**Example:** on a ₹1 crore corpus at 60, a non-government subscriber can take ₹80 lakh as a lump sum. Of that, ₹60 lakh (60% of the corpus) is tax-free and ₹20 lakh is added to income for the year. The remaining ₹20 lakh buys an annuity whose payouts are taxed as they come." },

    { kind: "h2", text: "What it means for you" },
    { kind: "ul", items: [
      "**Use Tier I for retirement** and the tax deductions; use Tier II only if you want a flexible, low-cost investment account.",
      "**In the new regime,** ask your employer about NPS contributions: that is where the deduction still works.",
      "**Plan the 80% carefully.** Taking more than 60% as cash adds tax that year; spreading withdrawals or deferring can reduce it.",
      "**Work out how big the corpus needs to be** with our guide to [how much you need to retire](/learn/how-much-do-you-need-to-retire-corpus) and the [retirement calculator](/calculators/retirement-calculator).",
    ] },

    { kind: "faq", items: [
      { q: "What is the difference between NPS Tier I and Tier II?", a: "Tier I is the main pension account with tax deductions, locked until 60 apart from limited partial withdrawals. Tier II is an optional add-on with no lock-in and, for most people, no tax deduction." },
      { q: "How much can I withdraw from NPS at 60?", a: "Non-government subscribers with a corpus above ₹12 lakh can take up to 80% as a lump sum and must use at least 20% for an annuity. Up to ₹8 lakh, the whole amount can be withdrawn. Government employees can take up to 60%." },
      { q: "Is the 80% NPS lump sum tax-free?", a: "Only 60% of the corpus is tax-free. The extra 20% is taxable at your slab rate unless the tax law is amended." },
      { q: "Can I claim NPS deduction in the new tax regime?", a: "Only for your employer's contribution, under Section 80CCD(2), up to 14% of basic pay plus DA. Your own contributions don't get a deduction in the new regime." },
      { q: "When can I make a partial withdrawal from NPS?", a: "After 3 years in NPS, up to 25% of your own contributions for specified purposes, up to four times before 60." },
    ] },

    { kind: "sources", items: [
      { title: "PFRDA: Exits and Withdrawals under NPS (Amendment) Regulations, 2025", url: "https://www.pfrda.org.in/en/web/pfrda/w/pension-fund-regulatory-and-development-authority-exits-and-withdrawals-under-the-national-pension-system-amendment-regulations-2025", note: "Notified 12 December 2025" },
      { title: "Business Today: PFRDA lowers mandatory annuity to 20% for non-government subscribers", url: "https://www.businesstoday.in/personal-finance/retirement-planning/story/pfrda-eases-nps-exit-rules-for-non-government-subscribers-lowers-mandatory-annuity-to-20-507010-2025-12-17", note: "Corpus slabs at exit" },
      { title: "Angel One: NPS rule changes 2025", url: "https://www.angelone.in/news/personal-finance/nps-rule-changes-2025-80-percent-withdrawal-allowed-exit-age-raised-to-85-annuity-cut-to-20-percent", note: "Government subscribers stay at 60%; exit age 85" },
      { title: "Business Standard: NPS withdrawal norms and tax on the extra 20%", url: "https://www.business-standard.com/finance/personal-finance/nps-withdrawal-norms-fund-access-comes-with-onus-to-manage-longevity-risk-125122300130_1.html", note: "60% exempt under Section 10(12A)" },
      { title: "Bank of Maharashtra: NPS withdrawal rules", url: "https://bankofmaharashtra.bank.in/blogs/nps-withdrawal-rules", note: "Partial withdrawals: 3 years, 25%, four times; Tier II any time" },
      { title: "ClearTax: NPS tax benefits", url: "https://cleartax.in/s/nps", note: "80CCD(1), 80CCD(1B), 80CCD(2); partial withdrawal exemption" },
      { title: "Tata Capital: NPS tax deductions under the new regime", url: "https://www.tatacapital.com/blog/?p=55171", note: "14% employer limit in the new regime for all employers" },
      { title: "TaxGuru: NPS guide", url: "https://taxguru.in/?p=1040565", note: "Minimum contributions; tax on annuity" },
    ] },
  ],
};
