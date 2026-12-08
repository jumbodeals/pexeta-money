import type { Article } from "./types";

export const ppfExplained: Article = {
  slug: "ppf-explained",
  title: "PPF Explained: Interest Rate, Deposit Limits, Lock-in, Loans and Withdrawals",
  titleTag: "PPF Explained (2026): 7.1% Rate, ₹1.5 Lakh Limit, Loans & Withdrawals",
  metaDescription:
    "How the Public Provident Fund works: the 7.1% rate for October–December 2026, the ₹500 to ₹1.5 lakh yearly deposit, how interest is calculated, the 15-year term and extensions, loans from the third year, withdrawals from the seventh year, and premature closure.",
  excerpt:
    "PPF is a 15-year government savings scheme with a quarterly-set interest rate and tax-free interest. Here's how deposits, interest, loans, withdrawals and extensions work.",
  topic: "cash-and-savings",
  datePublished: "2026-12-06",
  dateModified: "2026-12-06",
  readMinutes: 6,
  image: {
    src: "https://images.unsplash.com/photo-1777805866020-e56953302a08",
    alt: "Hands putting coins into a yellow piggy bank",
    credit: "Sasun Bughdaryan",
    creditUrl: "https://unsplash.com/photos/z3TnzxotdPc",
  },
  keywords: ["ppf explained", "ppf interest rate", "ppf withdrawal rules", "loan against ppf", "ppf premature closure", "ppf extension 5 years"],
  verifyNote:
    "Rate 7.1% for Oct-Dec 2026 (Q3 FY27), unchanged; last revised April 2020 from 7.9%: Business Today 30 Sep 2026, Outlook Money, Free Press Journal. Deposits Rs 500-1.5 lakh per FY incl. minor's account, instalments in multiples of Rs 50, excess earns no interest, revival Rs 50 fee + Rs 500 per year: Central Bank of India page, housing.com, IndiaFilings (PPF Scheme 2019). Interest on lowest balance between 5th and end of month, credited at year end; loans after 2 yrs before 5 yrs, 25% of balance at end of second preceding year, repay principal within 36 months, no new loan until repaid; withdrawals after 5 yrs from end of opening year, 50% of lower of balance end of 4th preceding yr / preceding yr; premature closure after 5 yrs on grounds (life-threatening disease, higher education, change in residency); extension blocks of 5 yrs, Form-4 within one year, withdrawals up to 60% of balance at start of block if extended without deposits: IndiaFilings summary of PPF Scheme 2019 (notified 12 Dec 2019). One account, no joint: IndiaFilings, Goodreturns. Loan interest 1% above PPF rate (earlier 2%): Navi. 1% interest reduction on premature closure: Axis Bank. Tax: 80C old regime, interest tax-free: Ujjivan SFB (EEE). Next rate review for Jan-Mar 2027 not predicted.",
  body: [
    { kind: "quote", text: "**In short:** the **Public Provident Fund (PPF)** is a government-backed savings scheme with a **15-year** term. You deposit **₹500 to ₹1.5 lakh** each financial year. The rate is **7.1% a year for October–December 2026**, set by the government every quarter, and the interest is tax-free. You can take a **loan** from the third year and make **partial withdrawals** from the seventh, and extend the account in blocks of 5 years after maturity." },

    { kind: "h2", text: "The interest rate" },
    { kind: "p", text: "The Finance Ministry reviews small savings rates every quarter. For **October–December 2026**, it kept the PPF rate at **7.1%**. The rate was last changed in April 2020, when it was cut from 7.9%." },
    { kind: "p", text: "Interest is worked out each month on the **lowest balance between the 5th day and the end of the month**, and credited to the account once a year. So a deposit made on or before the 5th earns interest for that month; a deposit on the 6th does not." },

    { kind: "h2", text: "Deposits: limits and rules" },
    { kind: "table", headers: ["Rule", "What it means"], rows: [
      ["Minimum", "₹500 in each financial year to keep the account active"],
      ["Maximum", "₹1.5 lakh a financial year, including deposits in a PPF account you hold for a minor"],
      ["How", "Lump sum or instalments, in multiples of ₹50"],
      ["Above the limit", "Extra deposits earn no interest"],
      ["Missed years", "The account is discontinued; revive it by paying ₹500 for each missed year plus a ₹50 fee per year"],
      ["Accounts", "One PPF account per person; joint accounts are not allowed"],
    ] },
    { kind: "calc", calc: "ppf-calculator", text: "See what yearly deposits grow to at the current rate with the PPF calculator" },

    { kind: "h2", text: "Maturity and extension" },
    { kind: "p", text: "The account matures **15 years from the end of the financial year** in which you opened it. You can then close it and take the full balance, or extend it in **blocks of 5 years** by applying within one year of maturity. You can extend it with or without fresh deposits. If you extend without deposits, the balance keeps earning interest." },

    { kind: "h2", text: "Loans against PPF" },
    { kind: "ul", items: [
      "**When:** after 2 years from the end of the year you opened the account, and before the end of the fifth year.",
      "**How much:** up to **25%** of the balance at the end of the second year before the year you apply.",
      "**Repayment:** the principal within **36 months**, in a lump sum or instalments, followed by the interest.",
      "**Interest:** under the 2019 scheme, 1% a year above the PPF rate (it was 2% earlier).",
      "You can't take a new loan until the earlier one is fully repaid.",
    ] },

    { kind: "h2", text: "Partial withdrawals" },
    { kind: "p", text: "From the seventh financial year (after 5 full years from the end of the opening year), you can withdraw **once a year** up to 50% of the **lower** of these two balances:" },
    { kind: "ul", items: [
      "the balance at the end of the **fourth year before** the year of withdrawal, or",
      "the balance at the end of the **previous year**.",
    ] },
    { kind: "p", text: "If you have extended the account without deposits, you can withdraw up to 60% of the balance at the start of each 5-year block over that block." },

    { kind: "h2", text: "Closing early" },
    { kind: "p", text: "Premature closure is allowed only after 5 years from the end of the opening year, and only for these reasons:" },
    { kind: "ul", items: [
      "Treatment of a **life-threatening disease** of the account holder, spouse, dependent children or parents.",
      "**Higher education** of the account holder or dependent children.",
      "A **change in residency status**, such as moving abroad.",
    ] },
    { kind: "p", text: "When an account is closed early, the interest is recalculated at **1% less** than the rates that applied." },

    { kind: "h2", text: "Tax" },
    { kind: "p", text: "Deposits qualify for the **Section 80C** deduction under the old tax regime, within its overall ₹1.5 lakh limit. The interest and the maturity amount are **tax-free**. This is why PPF is called **EEE** (exempt, exempt, exempt)." },

    { kind: "faq", items: [
      { q: "What is the PPF interest rate now?", a: "7.1% a year for October–December 2026. The government sets the rate each quarter; it has not changed since April 2020." },
      { q: "How much can I deposit in PPF in a year?", a: "At least ₹500 and at most ₹1.5 lakh in a financial year, including any deposits in a PPF account you run for a minor. Amounts above the limit earn no interest." },
      { q: "When can I withdraw money from PPF?", a: "Partial withdrawals are allowed once a year from the seventh financial year, up to 50% of the lower of two specified balances. Full withdrawal is at maturity after 15 years, or earlier only for medical treatment, higher education or a change in residency." },
      { q: "Can I take a loan against PPF?", a: "Yes, from the third to the sixth financial year, up to 25% of the balance at the end of the second year before you apply. The principal must be repaid within 36 months." },
      { q: "What happens after 15 years?", a: "You can close the account and take the money, or extend it in blocks of 5 years, with or without further deposits, by applying within a year of maturity." },
    ] },

    { kind: "sources", items: [
      { title: "Business Today: Small savings rates unchanged for Q3 FY27 (30 September 2026)", url: "https://www.businesstoday.in/personal-finance/story/small-savings-scheme-interest-rates-unchanged-for-q3-fy27-check-ppf-scss-ssy-rates-558892-2026-09-30", note: "PPF 7.1% for October–December 2026" },
      { title: "Outlook Money: Small savings rates unchanged, PPF at 7.10% (October–December 2026)", url: "https://www.outlookmoney.com/retirement/pension/small-savings-rates-unchanged-ppf-at-710-per-cent-nsc-at-770-per-cent" },
      { title: "Business Today: PPF, SSY and SCSS rates face September 30 review (30 September 2026)", url: "https://www.businesstoday.in/personal-finance/story/small-savings-interest-rates-today-ppf-ssy-and-scss-rates-face-september-30-review-what-investors-should-know-558796-2026-09-30", note: "Last revision April 2020, from 7.9% to 7.1%" },
      { title: "IndiaFilings: Public Provident Fund Scheme, 2019", url: "https://www.indiafilings.com/learn/public-provident-fund-scheme-2019", note: "Interest calculation, loans, withdrawals, premature closure, extension, one account, minors" },
      { title: "Central Bank of India: Public Provident Fund", url: "https://centralbank.bank.in/en/node/223409", note: "Deposit limits, instalments in multiples of ₹50, revival of discontinued accounts" },
      { title: "Paytm: How to make a partial withdrawal from a PPF account", url: "https://paytm.com/blog/ppf/how-to-make-partial-withdrawal-from-ppf-account-2/", note: "One partial withdrawal per financial year, from the seventh year" },
      { title: "Navi: PPF withdrawal rules", url: "https://navi.com/blog/?p=17419", note: "Loan interest changed from 2% to 1% above the PPF rate" },
      { title: "Axis Bank: PPF withdrawal rules", url: "https://www.axis.bank.in/blogs/ppf/public-provident-fund-ppf-withdrawal-rules", note: "1% interest reduction on premature closure; extension every 5 years with or without contributions" },
      { title: "Ujjivan Small Finance Bank: What is PPF", url: "https://www.ujjivansfb.bank.in/banking-blogs/personal-finance/what-is-ppf-interest-rate-rules-withdrawal", note: "EEE tax status" },
    ] },
  ],
};
