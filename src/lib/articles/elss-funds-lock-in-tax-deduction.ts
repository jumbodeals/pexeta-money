import type { Article } from "./types";

export const elssFundsLockInTaxDeduction: Article = {
  slug: "elss-funds-lock-in-tax-deduction",
  title: "ELSS Funds Explained: The 3-Year Lock-In, the ₹1.5 Lakh Deduction and How Gains Are Taxed",
  titleTag: "ELSS Funds 2026-27: Lock-In, Section 123 (80C) Deduction & Tax",
  metaDescription:
    "How ELSS tax-saving mutual funds work in 2026-27: the ₹1.5 lakh deduction under section 123 (old section 80C) in the old regime only, how the 3-year lock-in applies to each SIP instalment, and 12.5% tax on gains above ₹1.25 lakh.",
  excerpt:
    "ELSS is the only mutual fund that qualifies for the ₹1.5 lakh deduction, and only in the old tax regime. Here's how the lock-in works for SIPs, what the deduction saves, and how gains are taxed when you redeem.",
  topic: "mutual-funds",
  datePublished: "2026-12-12",
  dateModified: "2026-12-12",
  readMinutes: 6,
  image: {
    src: "https://images.unsplash.com/photo-1565373679580-fc0cb538f49c",
    alt: "Indian rupee notes and coins",
    credit: "rupixen",
    creditUrl: "https://unsplash.com/photos/assorted-denomination-banknote-and-coin-lot-EsH_VBiZhVA",
  },
  keywords: [
    "elss lock in period sip",
    "elss tax benefit 2026-27",
    "section 123 elss",
    "elss new tax regime",
    "elss ltcg tax",
    "tax saving mutual fund",
  ],
  verifyNote:
    "Plan-sheet article (12 Dec 2026, slot 2). Section 123 + Schedule XV (old 80C), Rs 1.50 lakh, individuals and HUFs, old regime only, 3-year lock-in per SIP instalment, shared limit, IDCW reinvestment fresh lock-in, first holder gets benefit: Taxmann (updated 16 Nov 2026). At least 80% equity: Tata Capital. LTCG 12.5% above Rs 1.25 lakh per tax year, combined across equity funds, no STCG in normal ELSS redemption: TaxGuru; Upstox; Bajaj Finserv (Budget 2026 no change). Tax saving example computed: 1.5L x 30% = 45,000 + 4% cess = 46,800; at 20% slab = 30,000 + cess = 31,200. SIP example dates computed. No return figures or fund recommendations.",
  body: [
    { kind: "quote", text: "**In short:** an Equity Linked Savings Scheme (ELSS) is an equity mutual fund that lets you deduct up to **₹1.5 lakh** a year from your taxable income under **section 123** (the old section 80C), but **only in the old tax regime**. Every investment is locked in for **3 years** from its own date, so each SIP instalment unlocks separately. When you redeem, gains above ₹1.25 lakh a year are taxed at **12.5%**." },

    { kind: "h2", text: "What an ELSS fund is" },
    { kind: "p", text: "ELSS is a category of mutual fund that invests at least 80% of its money in shares. It's the only mutual fund category that qualifies for the tax deduction long known as section 80C. From 1 April 2026, that deduction sits in **section 123, read with Schedule XV,** of the Income-tax Act, 2025. The limit is still ₹1.5 lakh." },

    { kind: "h2", text: "The deduction, and who gets it" },
    { kind: "table", headers: ["Feature", "Rule"], rows: [
      ["Deduction limit", "₹1,50,000 a year"],
      ["Who can claim", "Individuals and HUFs"],
      ["Tax regime", "Old regime only; no deduction in the new (default) regime"],
      ["Lock-in", "3 years from the date of each investment"],
      ["Joint holding", "The deduction goes to the first holder"],
    ] },
    { kind: "p", text: "**The ₹1.5 lakh limit is shared** with every other investment that qualifies under the same section, such as PPF. If other investments already use up the limit, an ELSS investment adds no deduction, but the money is still locked in for three years." },
    { kind: "p", text: "What the deduction saves depends on your slab. A full ₹1.5 lakh at the 30% slab saves ₹45,000 (₹46,800 with the 4% cess); at the 20% slab it saves ₹30,000 (₹31,200 with cess)." },
    { kind: "calc", calc: "income-tax-calculator", text: "Compare your tax under the old and new regimes with the income tax calculator" },

    { kind: "h2", text: "How the lock-in works for a SIP" },
    { kind: "p", text: "Each SIP instalment is locked in for three years from the date of that instalment, not from the date of your first one." },
    { kind: "table", headers: ["Instalment", "Invested on", "Can be redeemed from"], rows: [
      ["1st", "5 April 2026", "5 April 2029"],
      ["6th", "5 September 2026", "5 September 2029"],
      ["12th", "5 March 2027", "5 March 2030"],
    ] },
    { kind: "p", text: "So a year-long SIP takes four years to unlock fully. If you choose the dividend reinvestment option, each reinvested amount starts a fresh three-year lock-in; most fund houses now offer ELSS only with growth or dividend payout options." },

    { kind: "h2", text: "How gains are taxed when you redeem" },
    { kind: "p", text: "Because of the lock-in, ELSS units are always held for more than 12 months, so gains are long-term capital gains. These are taxed at **12.5%** on gains above **₹1.25 lakh** in a tax year. The ₹1.25 lakh exemption covers your gains from all equity funds and shares together, not each fund separately. ELSS gains are not tax-free." },
    { kind: "calc", calc: "capital-gains-calculator", text: "Work out the tax on your equity fund gains with the capital gains calculator" },

    { kind: "h2", text: "Who ELSS suits, and who it doesn't" },
    { kind: "ul", items: [
      "**Suits:** taxpayers in the old regime who still have room in the ₹1.5 lakh limit and can leave the money invested for at least three years.",
      "**Doesn't suit:** anyone in the new regime (no deduction), anyone who may need the money within three years, and anyone uncomfortable with the ups and downs of a fund that is mostly in shares.",
    ] },
    { kind: "p", text: "Not sure which regime you're in or should be in? Read [old vs new tax regime for 2026-27](/learn/old-vs-new-tax-regime-2026-27). For the costs inside any fund, see [direct vs regular mutual fund plans](/learn/direct-vs-regular-mutual-fund-plans)." },
    { kind: "p", text: "*This article explains tax rules and how ELSS works. It is not investment advice. Mutual fund investments are subject to market risks.*" },

    { kind: "faq", items: [
      { q: "Is ELSS tax deduction available in the new tax regime?", a: "No. The ₹1.5 lakh deduction under section 123 (old section 80C) is available only in the old tax regime." },
      { q: "What is the ELSS lock-in for SIPs?", a: "Each SIP instalment is locked in for three years from the date of that instalment." },
      { q: "Is the ₹1.5 lakh limit only for ELSS?", a: "No. It is shared with every other investment that qualifies under the same section, such as PPF." },
      { q: "Are ELSS returns tax-free?", a: "No. Gains are long-term capital gains, taxed at 12.5% on the amount above ₹1.25 lakh a year across all your equity funds and shares." },
      { q: "What is section 123?", a: "It is the section of the Income-tax Act, 2025 that replaced section 80C from 1 April 2026." },
    ] },

    { kind: "sources", items: [
      { title: "Taxmann: ELSS and section 123 (old section 80C) (updated 16 November 2026)", url: "https://www.taxmann.com/post/blog/elss-and-section-80c", note: "Limit, old regime only, SIP lock-in, shared limit, reinvestment, first holder" },
      { title: "Tata Capital: What is an ELSS fund", url: "https://www.tatacapital.com/blog/wealth-services/what-is-elss-fund/", note: "At least 80% in equities; section 123 read with Schedule XV" },
      { title: "TaxGuru: ELSS gains are not tax-free", url: "https://taxguru.in/?p=1052369", note: "LTCG at 12.5% above ₹1.25 lakh for tax year 2026-27" },
      { title: "Upstox: Tax saving and LTCG on ELSS", url: "https://upstox.com/learning-center/mutual-funds/how-to-calculate-ltcg-tax-on-elss-mutual-funds/", note: "Exemption applies across all equity gains, not per fund" },
      { title: "Bajaj Finserv: Long-term capital gains tax rate (31 July 2026)", url: "https://www.bajajfinserv.in/investments/understanding-long-term-capital-gains-tax.html", note: "Budget 2026 made no change to the 12.5% rate or ₹1.25 lakh exemption" },
    ] },
  ],
};
