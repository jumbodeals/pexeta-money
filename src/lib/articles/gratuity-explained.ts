import type { Article } from "./types";

export const gratuityExplained: Article = {
  slug: "gratuity-explained",
  title: "Gratuity Explained: Who Qualifies, the 15/26 Formula and the ₹20 Lakh Tax-Free Limit",
  titleTag: "Gratuity Rules 2026: Eligibility, 15/26 Formula, ₹20 Lakh Limit, Tax",
  metaDescription:
    "How gratuity works in India under the Code on Social Security, 2020: who qualifies (5 years, or 1 year for fixed-term staff), the 15/26 formula with examples, the new wage definition, the ₹20 lakh ceiling, the 30-day payment rule and how gratuity is taxed under the Income-tax Act, 2025.",
  excerpt:
    "Gratuity is a lump sum your employer pays when you leave after years of service. Since 21 November 2025 it is governed by the Code on Social Security, 2020. Here's who qualifies, how it's worked out and how much is tax-free.",
  topic: "money-basics",
  datePublished: "2026-12-18",
  dateModified: "2026-12-18",
  readMinutes: 7,
  image: {
    src: "https://images.unsplash.com/photo-1758691738691-557c09410bf7",
    alt: "A woman carrying a box of her belongings as she leaves the office",
    credit: "Vitaly Gariev",
    creditUrl: "https://unsplash.com/photos/woman-carrying-box-of-belongings-leaving-office-u6pzdg6fWLI",
  },
  keywords: [
    "gratuity rules 2026",
    "gratuity formula 15/26",
    "gratuity eligibility 5 years",
    "gratuity fixed term employee 1 year",
    "gratuity tax exemption 20 lakh",
    "gratuity code on social security",
  ],
  verifyNote:
    "Plan-sheet article 18 Dec 2026 (row 30). Code on Social Security 2020 in force 21 Nov 2025, replaces Payment of Gratuity Act 1972 (TaxGuru p=1108057; Bajaj Finserv; Angel One). Eligibility s.53: five years continuous service for superannuation, retirement, resignation; exceptions death, disablement, expiry of fixed-term employment; working journalists 3 years; fixed-term 1 year (Rule 33, Social Security (Central) Rules 2026) (TaxGuru p=1103132; Business Today 10 Apr 2026). One-year rule only for fixed-term/contract staff, not permanent (Business Today 28 Nov 2025). Formula last-drawn wages x 15/26 x completed years; fraction over six months counts as a year (TaxGuru p=1103132). Wages s.2(88): basic, DA, retaining allowance; exclusions above 50% added back (TaxGuru; Business Today 28 Nov 2025). Ceiling Rs 20 lakh (TaxGuru: working basis, S.O. 1420(E) 2018, S.O. 1213(E) 2019). Central govt Rs 25 lakh (Tribune). Payment within 30 days, s.56 (TaxGuru; People Matters). Tax: Income-tax Act 2025 s.19 Table 3-6; govt and defence fully deductible; others least of actual, notified ceiling, half average monthly salary (10 months) per completed year; available in both regimes (TaxGuru p=1103132). Tax exemption still on basic + DA basis, mismatch with code wage definition (Business Today 16 Apr 2026). Calculator uses 15/26 and Rs 20 lakh. Examples computed: 50,000 x 15/26 x 10 = 2,88,462; x 7 = 2,01,923. No predictions.",
  body: [
    { kind: "quote", text: "**In short:** gratuity is a lump sum your employer pays when you leave. Regular employees usually qualify after **5 years** of continuous service; **fixed-term employees** qualify after **1 year**. It is worked out as **last-drawn monthly wages × 15/26 × years of service**, up to **₹20 lakh**. Since **21 November 2025** the rules sit in the **Code on Social Security, 2020**, which replaced the Payment of Gratuity Act, 1972." },

    { kind: "h2", text: "What gratuity is" },
    { kind: "p", text: "Gratuity is a payment your employer makes when your service ends, as a reward for the years you worked. It is paid on retirement, resignation, death or disablement. You don't contribute to it; the employer pays the whole amount." },
    { kind: "p", text: "India's four Labour Codes came into force on **21 November 2025**. For anyone whose employment ends on or after that date, gratuity is governed by the **Code on Social Security, 2020**, which replaced the Payment of Gratuity Act, 1972." },

    { kind: "h2", text: "Who qualifies" },
    { kind: "table", headers: ["Situation", "Service needed"], rows: [
      ["Retirement, superannuation or resignation", "5 years of continuous service"],
      ["Fixed-term employee (hired for a set period)", "1 year"],
      ["Working journalist", "3 years"],
      ["Death or disablement", "No minimum"],
    ] },
    { kind: "p", text: "The one-year rule applies to fixed-term and contract staff, not to permanent employees, who still need five years." },

    { kind: "h2", text: "How gratuity is worked out" },
    { kind: "formula", text: "Gratuity = Last-drawn monthly wages × 15 ÷ 26 × Completed years of service", note: "15 days' wages for each year, with a month counted as 26 working days. A part year of more than six months counts as a full year." },
    { kind: "table", headers: ["Monthly wages", "Service", "Years counted", "Gratuity"], rows: [
      ["₹50,000", "10 years", "10", "₹2,88,462"],
      ["₹50,000", "6 years 7 months", "7", "₹2,01,923"],
      ["₹50,000", "6 years 5 months", "6", "₹1,73,077"],
    ] },
    { kind: "calc", calc: "gratuity-calculator", text: "Work out your own gratuity with the gratuity calculator" },

    { kind: "h2", text: "Which wages count" },
    { kind: "p", text: "Under the Code, **wages** for gratuity mean basic pay, dearness allowance and retaining allowance. If the allowances left out of wages add up to more than **50%** of your total pay, the excess is added back into wages. For people whose basic pay is a small part of their salary, this raises the base on which gratuity is worked out." },

    { kind: "h2", text: "The ₹20 lakh ceiling" },
    { kind: "p", text: "Gratuity under the statutory formula is capped at **₹20 lakh**. Central government employees have a ceiling of **₹25 lakh**. An employer can pay more than the formula under its own policy, but the ceiling and the tax exemption are separate questions." },

    { kind: "h2", text: "When it must be paid" },
    { kind: "p", text: "The employer must work out the gratuity and pay it within **30 days** of it becoming payable. A delay attracts interest at a notified rate, subject to exceptions in the law." },

    { kind: "h2", text: "How gratuity is taxed" },
    { kind: "p", text: "From **1 April 2026**, gratuity is taxed under the **Income-tax Act, 2025**. It is treated as salary, and Section 19 allows a deduction for it:" },
    { kind: "table", headers: ["Employee", "Tax-free amount"], rows: [
      ["Central or state government, and defence", "The whole gratuity"],
      ["Others (private sector)", "The least of: the gratuity actually received; the notified ceiling of ₹20 lakh; and half a month's average salary for each completed year (average of the 10 months before leaving)"],
    ] },
    { kind: "ul", items: [
      "The gratuity deduction is available under both the **new** and the **old** tax regime.",
      "Any amount above the tax-free limit is taxed as salary at your slab rate.",
      "For tax, salary is still counted as basic pay plus dearness allowance. So a higher gratuity under the Code's wider wage definition doesn't raise the tax-free limit.",
      "Gratuity exemptions you claimed from earlier employers count towards the limit.",
    ] },

    { kind: "h2", text: "What it means for you" },
    { kind: "ul", items: [
      "**Count your service carefully.** Six years and seven months counts as seven years; six years and five months counts as six.",
      "**Fixed-term or contract job?** You may now qualify after one year.",
      "**Check your nomination.** Make sure your employer has your nominee on record, so gratuity reaches your family if needed.",
      "**Leaving a job?** Your employer has 30 days to pay once gratuity is due.",
    ] },

    { kind: "faq", items: [
      { q: "How many years of service do I need for gratuity?", a: "Five years of continuous service for regular employees. Fixed-term employees qualify after one year, and there's no minimum in case of death or disablement." },
      { q: "What is the gratuity formula?", a: "Last-drawn monthly wages × 15/26 × completed years of service. A part year of more than six months counts as a full year." },
      { q: "Is gratuity tax-free?", a: "For government employees it is fully tax-free. For others, the tax-free part is the least of the amount received, ₹20 lakh, and half a month's average salary for each completed year." },
      { q: "Can I claim the gratuity exemption in the new tax regime?", a: "Yes, the gratuity deduction is available under both regimes." },
      { q: "What is the maximum gratuity I can get?", a: "The statutory ceiling is ₹20 lakh (₹25 lakh for central government employees). An employer may pay more under its own policy, but the extra isn't covered by the statutory limit." },
    ] },

    { kind: "p", text: "*This article explains the law on gratuity in general terms. Your employer's policy and your own tax position may differ.*" },

    { kind: "sources", items: [
      { title: "TaxGuru: Gratuity under the Code on Social Security, 2020", url: "https://taxguru.in/?p=1108057", note: "Code in force for exits from 21 November 2025; ₹20 lakh ceiling; forms and deadlines" },
      { title: "TaxGuru: Gratuity taxation for tax year 2026-27 under the Income-tax Act, 2025", url: "https://taxguru.in/?p=1103132", note: "Eligibility, 15/26 formula, wage definition, Section 19, 30-day payment rule" },
      { title: "Business Today: Who will now qualify for gratuity after one year of service (28 November 2025)", url: "https://www.businesstoday.in/personal-finance/news/story/labour-codes-how-updated-gratuity-framework-would-change-things-for-fixed-term-contract-staff-504180-2025-11-28", note: "Wages definition and 50% add-back; one-year rule for fixed-term staff only" },
      { title: "Business Today: New labour code could boost your gratuity but raise your tax bill (16 April 2026)", url: "https://www.businesstoday.in/personal-finance/tax/story/new-labour-code-could-boost-your-gratuity-but-raise-your-tax-bill-heres-how-525962-2026-04-16", note: "Tax still on basic + DA" },
      { title: "The Tribune: New gratuity rules, who benefits and how much", url: "https://www.tribuneindia.com/news/india/new-gratuity-rules-who-benefits-and-how-much/", note: "₹25 lakh for central government, ₹20 lakh for private employees" },
      { title: "People Matters: India's new gratuity rules", url: "https://www.peoplematters.in/news/economy-policy/indias-new-gratuity-rules-2025-what-employers-and-employees-should-know-47753", note: "30-day payment timeline" },
      { title: "Bajaj Finserv: New gratuity rules 2026", url: "https://www.bajajfinserv.in/investments/gratuity-rules", note: "Labour Codes effective 21 November 2025" },
    ] },
  ],
};
