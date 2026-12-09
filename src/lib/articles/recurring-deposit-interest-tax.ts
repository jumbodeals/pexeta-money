import type { Article } from "./types";

export const recurringDepositInterestTax: Article = {
  slug: "recurring-deposit-interest-tax",
  title: "Recurring Deposits: How RD Interest Is Calculated and Taxed",
  titleTag: "Recurring Deposit (RD) Interest Calculation, TDS & Tax Explained (2026)",
  metaDescription:
    "How a recurring deposit works: tenure and minimums at banks and the post office, how quarterly compounding builds the maturity amount, a worked ₹5,000-a-month example, TDS, tax and penalties.",
  excerpt:
    "An RD lets you save a fixed amount every month and earn fixed-deposit-style interest on it. Here's how the maturity amount is worked out, what banks and the post office allow, what happens if you miss an instalment, and how the interest is taxed.",
  topic: "cash-and-savings",
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  readMinutes: 6,
  image: {
    src: "https://images.unsplash.com/photo-1721831143856-81ad5de04de4",
    alt: "A glass jar filled with coins on a wooden table",
    credit: "Nika Benedictova",
    creditUrl: "https://unsplash.com/photos/a-wooden-table-topped-with-a-glass-jar-filled-with-coins-XrgB6EKyQNc",
  },
  keywords: ["recurring deposit interest calculation", "rd interest taxable", "tds on rd", "post office rd interest rate", "rd premature withdrawal penalty", "rd vs fd"],
  verifyNote:
    "Worked examples computed with the site's rdMaturity function (each instalment compounded quarterly for the months it stays invested), node, 9 Dec 2026: 5,000 x 60 at 6.7% = 3,56,829; 10,000 x 24 at 7% = 2,58,198. Banks' own calculators may round differently. SBI: 12-120 months, min Rs 100 then multiples of 10, penalty on delayed instalments, loan/OD up to 90%, TDS applicable, premature withdrawal per TDR rules (sbi.bank.in, sbi.co.in). SBI missed-instalment penalty Rs 1.50/Rs 2 per Rs 100 per month (sbi.co.in); 90% loan per BankBazaar only. HDFC: min Rs 500 then multiples of 100, no penal on premature withdrawal, no interest within a month (hdfc.bank.in, 9 Dec search). ICICI: min Rs 500, 6m-10y in multiples of 3 months, Rs 12 per 1,000 per month late (icici.bank.in). Kotak: 0.5% (6-<12m) / 1% (12m+) penal, no OD on RDs, no interest within a month, min Rs 100 (kotak.com). Post Office minimum not sourced, so not stated. Post Office RD 5 years, 6.7% compounded quarterly, Oct-Dec 2026 unchanged (Angel One 1 Oct 2026; Business Today 30 Sep 2026). TDS thresholds and Form 121 reused from the FD article sources (AU SFB, Ujjivan SFB). DICGC Rs 5 lakh incl. RDs: FD article (RBI/DICGC).",
  body: [
    { kind: "quote", text: "**In short:** in a **recurring deposit (RD)** you deposit the same amount every month for a fixed term, and the bank pays a fixed rate on it, usually compounded **every quarter**. Saving ₹5,000 a month for 5 years at 6.7% grows to about **₹3.57 lakh**, of which about ₹57,000 is interest. RD interest is **taxed at your slab rate**, and banks deduct TDS on it in the same way as on fixed deposits." },

    { kind: "h2", text: "How a recurring deposit works" },
    { kind: "p", text: "You choose a monthly instalment and a tenure when you open the RD. The interest rate is fixed for the whole term on the day you open it. Each instalment earns interest from the month it is paid until maturity, so the first instalment earns the most and the last one the least. At maturity you get all your instalments back with the interest." },
    { kind: "table", headers: ["Provider", "Tenure", "Minimum instalment"], rows: [
      ["SBI", "12 to 120 months", "₹100 a month, then multiples of ₹10"],
      ["HDFC Bank", "6 months to 10 years", "₹500 a month, then multiples of ₹100"],
      ["ICICI Bank", "6 months to 10 years, in multiples of 3 months", "₹500 a month, then multiples of ₹100"],
      ["Kotak Mahindra Bank", "6 to 120 months, in multiples of 3 months", "₹100 a month"],
      ["Post Office RD", "5 years", "See India Post terms"],
    ] },
    { kind: "p", text: "Bank RD rates usually follow the bank's fixed-deposit rate for the same tenure. The **Post Office RD** pays **6.7% a year, compounded quarterly**, for accounts opened between 1 October and 31 December 2026; the government reviews small-savings rates every quarter." },

    { kind: "h2", text: "How RD interest is calculated" },
    { kind: "p", text: "Banks typically compound RD interest quarterly. Each monthly instalment is treated like a small fixed deposit that runs from the month it is paid until maturity:" },
    { kind: "formula", text: "Maturity = Σ R × (1 + r ÷ 4)^(4 × m ÷ 12)", note: "R = monthly instalment, r = annual rate as a decimal, m = months that instalment stays invested (n for the first, n − 1 for the second, and so on down to 1)." },
    { kind: "table", headers: ["Example", "You deposit", "Maturity amount", "Interest earned"], rows: [
      ["₹5,000 a month for 5 years at 6.7%", "₹3,00,000", "₹3,56,829", "₹56,829"],
      ["₹10,000 a month for 2 years at 7%", "₹2,40,000", "₹2,58,198", "₹18,198"],
    ] },
    { kind: "p", text: "Because later instalments are invested for less time, an RD earns less interest than putting the full amount into an FD on day one at the same rate. The two do different jobs: an RD builds a sum from monthly income, while an FD needs the money up front." },
    { kind: "calc", calc: "rd-calculator", text: "Work out your own maturity amount with the RD calculator" },

    { kind: "h2", text: "Missed instalments and early closure" },
    { kind: "ul", items: [
      "**Missed or late instalments:** banks charge a penalty. SBI charges **₹1.50 per ₹100 a month** for RDs of up to 5 years and **₹2 per ₹100** for longer ones; ICICI Bank charges **₹12 per ₹1,000 a month**, counting part of a month as a full month. Missed instalments also lower the maturity amount, because less money is invested.",
      "**Premature closure:** most banks allow it, but pay interest at the rate for the period the deposit actually ran, minus a penalty. Kotak Mahindra Bank deducts **0.5%** on RDs booked for 6 to under 12 months and **1%** for 12 months and above; HDFC Bank says it charges no penalty on premature withdrawal.",
      "**Closing within the first month:** HDFC Bank and Kotak Mahindra Bank pay no interest and return only the principal.",
      "**Loan against the RD:** BankBazaar reports that SBI lends up to **90%** of the RD balance. Kotak Mahindra Bank says it has no overdraft facility on RDs, so check your bank's terms.",
    ] },

    { kind: "h2", text: "How RD interest is taxed" },
    { kind: "p", text: "RD interest is not tax-free. It is added to your income and taxed at your **income-tax slab rate**, year by year as it accrues, even though you receive the money only at maturity." },
    { kind: "p", text: "Banks deduct **TDS** on RD interest under the same rules as fixed deposits. Under **Section 393(1) of the Income-tax Act, 2025**, in force from 1 April 2026, TDS applies once your deposit interest with a bank crosses **₹50,000 in a financial year (₹1 lakh for resident senior citizens)**. If the tax on your total income will be nil, you can submit **Form 121**, which replaced Forms 15G and 15H from 1 April 2026. See our [fixed deposit guide](/learn/fixed-deposit-interest-tds-insurance) for the details." },
    { kind: "p", text: "Your RD balances count towards the **DICGC deposit insurance** limit of **₹5 lakh per depositor per bank**, together with your savings, current and fixed deposits in the same bank." },

    { kind: "faq", items: [
      { q: "Is RD interest compounded monthly or quarterly?", a: "Most banks and the Post Office compound RD interest quarterly, even though you pay instalments monthly." },
      { q: "What is the Post Office RD interest rate now?", a: "6.7% a year, compounded quarterly, for accounts opened from 1 October to 31 December 2026. The rate is reviewed every quarter and stays fixed for the life of an account once opened." },
      { q: "Is TDS deducted on recurring deposits?", a: "Yes. TDS applies to RD interest in the same way as FD interest, once your total deposit interest with the bank crosses ₹50,000 a year (₹1 lakh for senior citizens)." },
      { q: "What happens if I miss an RD instalment?", a: "The bank charges a penalty and the maturity amount falls. Some banks may close the RD if several instalments are missed, so check your bank's terms." },
      { q: "Can I close an RD early?", a: "Usually yes, with interest at the lower rate for the period held, minus a penalty set by the bank. A loan against the RD is an alternative if you need money for a short time." },
    ] },

    { kind: "sources", items: [
      { title: "SBI: Recurring deposit", url: "https://sbi.bank.in/web/personal-banking/investments-deposits/deposits/recurring-deposit", note: "Tenure 12–120 months, ₹100 minimum, penalty on delayed instalments" },
      { title: "SBI: Recurring deposit (penalty rates)", url: "https://sbi.co.in/portal/web/personal-banking/recurring-deposit", note: "₹1.50 / ₹2 per ₹100 per month for missed instalments" },
      { title: "BankBazaar: Opening an SBI RD online", url: "https://bb.bankbazaar.com/recurring-deposit/how-to-open-rd-account-in-sbi-online.html", note: "Loan up to 90% of the RD balance" },
      { title: "HDFC Bank: Recurring deposit", url: "https://www.hdfc.bank.in/recurring-deposit.html", note: "₹500 minimum; no interest if closed within a month; no premature withdrawal penalty" },
      { title: "ICICI Bank: Recurring deposit FAQs", url: "https://www.icici.bank.in/personal-banking/faq/accounts/recurring-deposit-faqs", note: "₹500 minimum; tenure 6 months to 10 years in multiples of 3 months" },
      { title: "ICICI Bank: RD interest rates and late-instalment penalty", url: "https://www.icici.bank.in/personal-banking/deposits/recurring-deposits/rd-interest-rate", note: "₹12 per ₹1,000 per month" },
      { title: "Kotak Mahindra Bank: Premature withdrawal penalty on RDs", url: "https://www.kotak.com/en/help-center/fixed-deposit-and-recurring-deposit/redemption-and-premature-withdrawal/q1.html", note: "0.5% (6 to under 12 months) or 1% (12 months and above)" },
      { title: "Kotak Mahindra Bank: Recurring deposit FAQs", url: "https://kotak.com/en/personal-banking/deposits/recurring-deposits/recurring-deposits-faqs.html", note: "Tenure 6–120 months; no overdraft on RDs" },
      { title: "Kotak Mahindra Bank: RD interest and premature closure", url: "https://kotak.com/en/personal-banking/deposits/recurring-deposits/interest.html", note: "₹100 minimum; no interest if closed within a month" },
      { title: "Angel One: Small savings rates for October–December 2026 (1 October 2026)", url: "https://www.angelone.in/news/personal-finance/finance-minister-announces-small-savings-interest-rates-for-october-december-2026-quarter", note: "5-year Post Office RD at 6.7%" },
      { title: "AU Small Finance Bank: TDS on term and recurring deposits (Section 393(1), Form 121)", url: "https://www.au.bank.in/faq/tax-on-deposits", note: "TDS thresholds; Form 121 replaces 15G/15H" },
      { title: "Ujjivan Small Finance Bank: Section 194A, now Section 393(1): TDS on FD and RD interest", url: "https://www.ujjivansfb.bank.in/banking-blogs/personal-finance/section-194a-tds-fd-rd-interest", note: "Income-tax Act, 2025 in force from 1 April 2026" },
    ] },
  ],
};
