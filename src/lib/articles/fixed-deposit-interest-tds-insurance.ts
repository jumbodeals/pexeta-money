import type { Article } from "./types";

export const fixedDepositInterestTdsInsurance: Article = {
  slug: "fixed-deposit-interest-tds-insurance",
  title: "Fixed Deposits Explained: How Interest Is Calculated, Taxed and Insured",
  titleTag: "Fixed Deposit Interest, TDS (Form 121) and DICGC Insurance Explained (2026)",
  metaDescription:
    "How bank FD interest compounds, a worked ₹5 lakh example, how FD interest is taxed, the TDS thresholds of ₹50,000 and ₹1 lakh for senior citizens, Form 121 (formerly 15G/15H), and DICGC's ₹5 lakh deposit insurance.",
  excerpt:
    "How FD interest compounds, how it's taxed, when the bank deducts TDS, what Form 121 replaced, and how much of your deposit is insured.",
  topic: "cash-and-savings",
  datePublished: "2026-12-02",
  dateModified: "2026-12-02",
  readMinutes: 6,
  image: {
    src: "https://images.unsplash.com/photo-1565373679107-344d38dbf734",
    alt: "Indian rupee banknotes and coins",
    credit: "rupixen",
    creditUrl: "https://unsplash.com/photos/KzUiI7ENbws",
  },
  keywords: ["fixed deposit interest calculation", "fd tds limit 2026", "form 121 fd", "form 15g 15h replaced", "dicgc insurance 5 lakh", "fd interest taxable"],
  verifyNote:
    "Worked example computed with quarterly compounding (node, 2 Dec 2026). TDS: ₹50,000 / ₹1 lakh (senior citizens) per FY, Section 393(1) of Income-tax Act 2025 (earlier 194A), Form 121 replaces 15G/15H from 1 Apr 2026 (Section 393(6), Rule 211): AU Small Finance Bank FAQ, Ujjivan SFB. Rate of 10%: Ujjivan. DICGC ₹5 lakh per depositor per bank incl. interest, with the 4,95,000 + 4,000 example: RBI/DICGC FAQs.",
  body: [
    { kind: "quote", text: "**In short:** an FD pays a fixed rate for a fixed period, and most banks compound interest every quarter. The interest is added to your income and taxed at your slab rate. Banks deduct TDS only once your FD interest with them crosses ₹50,000 in a financial year (₹1 lakh for senior citizens). Deposits are insured by DICGC up to ₹5 lakh per depositor per bank." },

    { kind: "h2", text: "How FD interest is calculated" },
    { kind: "p", text: "For a cumulative FD, where interest is reinvested until maturity, banks typically compound quarterly:" },
    { kind: "formula", text: "Maturity amount = P × (1 + r ÷ 4)^(4 × t)", note: "P = deposit, r = annual interest rate as a decimal, t = tenure in years." },
    { kind: "table", headers: ["Example: ₹5,00,000 at 7% a year", "Amount"], rows: [
      ["After 1 year", "₹5,35,930"],
      ["After 5 years", "₹7,07,389"],
      ["Interest earned over 5 years", "₹2,07,389"],
      ["Same deposit at simple interest (no compounding)", "₹1,75,000 of interest"],
    ] },
    { kind: "p", text: "Quarterly compounding turns a 7% stated rate into an effective yield of about 7.19% a year. In a non-cumulative FD, interest is paid out monthly or quarterly instead, so there is no compounding." },
    { kind: "calc", calc: "fd-calculator", text: "Work out your own maturity amount with the FD calculator" },

    { kind: "h2", text: "How FD interest is taxed" },
    { kind: "p", text: "FD interest is not tax-free. It is added to your total income and taxed at your income-tax slab rate, year by year as it accrues, even on a cumulative FD where you receive the money only at maturity." },

    { kind: "h2", text: "When the bank deducts TDS" },
    { kind: "p", text: "Under the Income-tax Act, 2025, which came into force on 1 April 2026, TDS on bank deposit interest falls under **Section 393(1)** (earlier Section 194A of the 1961 Act). The thresholds did not change with the new Act:" },
    { kind: "table", headers: ["Depositor", "Bank deducts TDS when interest in a financial year exceeds"], rows: [
      ["Resident individual below 60", "₹50,000"],
      ["Resident senior citizen (60 and above)", "₹1,00,000"],
    ] },
    { kind: "p", text: "Above the threshold, banks deduct TDS at 10% on the interest. TDS is only an advance tax: you still pay tax at your slab rate when you file your return, and you claim credit for the TDS already deducted." },

    { kind: "h3", text: "Form 121 replaces Forms 15G and 15H" },
    { kind: "p", text: "If the tax on your estimated total income for the year will be nil, you can ask the bank not to deduct TDS by submitting a self-declaration. From **1 April 2026**, the single **Form 121** (under Section 393(6)) replaces the old Form 15G and Form 15H. Submit a fresh form each financial year, at the start of the year or when you open the FD, whichever is earlier." },

    { kind: "h2", text: "How much of your FD is insured" },
    { kind: "p", text: "The Deposit Insurance and Credit Guarantee Corporation (DICGC), an RBI subsidiary, insures bank deposits up to **₹5 lakh per depositor per bank**, covering principal and interest together. All your savings, current, fixed and recurring deposits in the same bank, across branches, are added up for this limit." },
    { kind: "p", text: "For example, a principal of ₹4,95,000 with ₹4,000 of accrued interest is insured for the full ₹4,99,000. If the principal alone is ₹5 lakh, the accrued interest above that is not covered. Depositors pay no premium for this cover." },

    { kind: "faq", items: [
      { q: "Is FD interest taxable even if TDS is not deducted?", a: "Yes. FD interest is part of your income and taxed at your slab rate whether or not the bank deducts TDS." },
      { q: "What is the TDS limit on FD interest in 2026?", a: "₹50,000 a financial year for resident individuals below 60 and ₹1 lakh for resident senior citizens, per bank, under Section 393(1) of the Income-tax Act, 2025." },
      { q: "What replaced Form 15G and 15H?", a: "Form 121, from 1 April 2026, under Section 393(6) of the Income-tax Act, 2025." },
      { q: "Is my FD safe if the bank fails?", a: "DICGC insures up to ₹5 lakh per depositor per bank, including interest. Amounts above that in the same bank are not insured." },
    ] },

    { kind: "sources", items: [
      { title: "AU Small Finance Bank: TDS on term and recurring deposits (Section 393(1), Form 121)", url: "https://www.au.bank.in/faq/tax-on-deposits", note: "Thresholds, Form 121 replacing 15G/15H, when to submit" },
      { title: "Ujjivan Small Finance Bank: Section 194A, now Section 393(1): TDS on FD and RD interest", url: "https://www.ujjivansfb.bank.in/banking-blogs/personal-finance/section-194a-tds-fd-rd-interest", note: "Income-tax Act, 2025 in force from 1 April 2026" },
      { title: "Ujjivan Small Finance Bank: Is fixed deposit interest taxable?", url: "https://www.ujjivansfb.bank.in/banking-blogs/deposits/tax-on-fixed-deposit-interest", note: "10% TDS above the threshold" },
      { title: "BankBazaar: Income tax and TDS on fixed deposit interest in India 2026", url: "https://www.bankbazaar.com/fixed-deposit/income-tax-and-tds-on-fixed-deposit-interest-income.html", note: "Interest taxed at slab rate as it is credited, not at maturity" },
      { title: "Reserve Bank of India: Deposit insurance FAQs", url: "https://rbi.org.in/commonman/English/Scripts/FAQs.aspx?Id=272", note: "₹5 lakh cover, principal and interest example" },
      { title: "DICGC: A guide to deposit insurance", url: "https://www.dicgc.org.in/node/120", note: "Deposits across branches aggregated, up to ₹5 lakh" },
    ] },
  ],
};
