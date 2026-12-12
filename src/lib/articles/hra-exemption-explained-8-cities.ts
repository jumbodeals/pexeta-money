import type { Article } from "./types";

export const hraExemptionExplained8Cities: Article = {
  slug: "hra-exemption-explained-8-cities",
  title: "HRA Exemption Explained: How It's Calculated, and the 8-City Rule from April 2026",
  titleTag: "HRA Exemption 2026-27: Calculation, 8 Metro Cities, Rules & Example",
  metaDescription:
    "How much of your house rent allowance is tax-free: the least-of-three rule, the 50% limit now covering Bengaluru, Hyderabad, Pune and Ahmedabad, what counts as salary, landlord PAN, Form 124 and why it works only in the old regime.",
  excerpt:
    "From April 2026, eight cities qualify for the 50% HRA limit instead of four. Here's how the exemption is worked out, what counts as salary, the papers you need, and a worked example for a Bengaluru employee.",
  topic: "money-basics",
  datePublished: "2026-12-12",
  dateModified: "2026-12-12",
  readMinutes: 6,
  image: {
    src: "https://images.unsplash.com/photo-1741156386380-0236c72eb6f9",
    alt: "Holding house keys in front of an entrance",
    credit: "Jakub Żerdzicki",
    creditUrl: "https://unsplash.com/photos/holding-house-keys-in-front-of-the-entrance-bqUZEAeWuok",
  },
  keywords: [
    "hra exemption calculation",
    "hra exemption 8 cities",
    "hra bengaluru 50 percent",
    "hra exemption new tax regime",
    "rule 279 hra",
    "form 124 hra",
  ],
  verifyNote:
    "Plan-sheet article (12 Dec 2026, slot 1). Provision: Schedule III Table Sl. No. 11 read with rule 279, Income-tax Rules 2026; corresponds to s.10(13A)/rule 2A; salary = basic + DA (if part of retirement benefits) + turnover commission; least of three; monthly computation when salary/HRA/rent/location changes; landlord PAN omitted if rent <= Rs 1,00,000 a year; Form No. 124 replaces Form 12BB, asks landlord name, address, PAN, Aadhaar, relationship, agreement; not in new regime (s.202): Taxmann (updated 18 Nov 2026). 8 cities, notified 20 Mar 2026, from 1 Apr 2026, first applies to returns for FY 2026-27: Moneylife 20 Mar 2026; Siasat; NewsMeter; Business Today 1 Apr 2026. Old-regime only: ClearTax. Relatives rent: Taxmann cites Bajrang Prasad Ramdharani v CIT (2013) - kept general. Worked example computed by us: salary 6L, HRA 3.6L, rent 4.2L; exempt 3.0L (8-city) vs 2.4L (40%); tax at 30% + 4% cess = Rs 18,720.",
  body: [
    { kind: "quote", text: "**In short:** if you pay rent and get house rent allowance (HRA), part of the HRA is tax-free under the old tax regime. The exempt part is the **lowest** of three amounts: the HRA you received, rent paid minus 10% of salary, and **50% of salary** in eight cities (40% elsewhere). From **1 April 2026**, Bengaluru, Hyderabad, Pune and Ahmedabad joined Mumbai, Delhi, Kolkata and Chennai in the 50% list. The exemption isn't available in the new tax regime." },

    { kind: "h2", text: "What changed in April 2026" },
    { kind: "p", text: "The Central Board of Direct Taxes notified the Income-tax Rules, 2026 on 20 March 2026, to run the new Income-tax Act, 2025 from 1 April 2026. They expanded the cities that get the 50% limit from four to eight." },
    { kind: "table", headers: ["HRA limit", "Before April 2026", "From April 2026"], rows: [
      ["50% of salary", "Mumbai, Delhi, Kolkata, Chennai", "Mumbai, Delhi, Kolkata, Chennai, **Bengaluru, Hyderabad, Pune, Ahmedabad**"],
      ["40% of salary", "All other places", "All other places"],
    ] },
    { kind: "p", text: "The change applies from tax year 2026-27, so it first shows up in returns filed in 2027. Income up to 31 March 2026 still follows the old 1961 Act and its four-city list." },

    { kind: "h2", text: "How the exemption is calculated" },
    { kind: "formula", text: "HRA exempt = the lowest of (a) HRA received, (b) rent paid − 10% of salary, (c) 50% of salary (8 cities) or 40% (elsewhere)", note: "Worked out for the period you actually lived in rented housing during the year." },
    { kind: "p", text: "**Salary here is not your total pay.** For HRA it means basic salary, dearness allowance if your terms count it for retirement benefits, and any commission fixed as a percentage of turnover. Other allowances and perks are left out." },
    { kind: "p", text: "If your salary, HRA, rent or city changes during the year, the calculation is done month by month. If nothing changes, a single annual calculation is enough." },

    { kind: "h2", text: "Worked example: a Bengaluru employee" },
    { kind: "p", text: "Salary (basic + DA) ₹6,00,000 a year, HRA received ₹3,60,000, rent paid ₹4,20,000, living in Bengaluru all year." },
    { kind: "table", headers: ["The three amounts", "Rules up to March 2026 (40%)", "Rules from April 2026 (50%)"], rows: [
      ["(a) HRA received", "₹3,60,000", "₹3,60,000"],
      ["(b) Rent − 10% of salary (₹4,20,000 − ₹60,000)", "₹3,60,000", "₹3,60,000"],
      ["(c) City limit on salary", "40% = ₹2,40,000", "50% = ₹3,00,000"],
      ["**Exempt (lowest)**", "**₹2,40,000**", "**₹3,00,000**"],
      ["Taxable HRA", "₹1,20,000", "₹60,000"],
    ] },
    { kind: "p", text: "₹60,000 more of the HRA becomes tax-free. For someone in the 30% slab of the old regime, that's ₹18,000 less tax, or ₹18,720 with the 4% cess." },
    { kind: "calc", calc: "hra-calculator", text: "Work out your own HRA exemption with the HRA calculator" },

    { kind: "h2", text: "Papers and rules to know" },
    { kind: "ul", items: [
      "**Form No. 124** replaces Form 12BB as the declaration you give your employer. It asks for the landlord's name, address, PAN and Aadhaar, the rent paid, your relationship with the landlord and the rent agreement.",
      "**Landlord's PAN** can be left out only if the total rent for the year is ₹1,00,000 or less.",
      "**Rent to a parent or spouse** can qualify if they own the house and rent is actually paid regularly. Paying by bank transfer keeps a clear record.",
      "**No rent, no exemption.** If you live in your own house, the whole HRA is taxable.",
    ] },

    { kind: "h2", text: "Old regime only" },
    { kind: "p", text: "The HRA exemption isn't available in the new tax regime, which is the default. To get it in your monthly tax deduction (TDS), tell your employer you're choosing the old regime. Whether that's worth it depends on all your deductions, not HRA alone; our guide to [the old vs new tax regime for 2026-27](/learn/old-vs-new-tax-regime-2026-27) shows how to compare." },

    { kind: "faq", items: [
      { q: "Which cities get the 50% HRA exemption from April 2026?", a: "Mumbai, Delhi, Kolkata, Chennai, Bengaluru, Hyderabad, Pune and Ahmedabad. Everywhere else, the limit is 40% of salary." },
      { q: "Can I claim HRA exemption in the new tax regime?", a: "No. The HRA exemption is available only if you choose the old tax regime." },
      { q: "What counts as salary for HRA?", a: "Basic salary, dearness allowance if it counts for retirement benefits, and commission fixed as a percentage of turnover. Other allowances aren't included." },
      { q: "Do I need my landlord's PAN?", a: "Yes, if the total rent for the year is more than ₹1,00,000." },
      { q: "When does the 8-city rule apply?", a: "From tax year 2026-27, which began on 1 April 2026. Returns for that year are filed in 2027." },
    ] },

    { kind: "sources", items: [
      { title: "Taxmann: HRA exemption calculation under the Income-tax Act 2025 (updated 18 November 2026)", url: "https://www.taxmann.com/post/blog/hra-exemption-calculation-income-tax-act-2025", note: "Rule 279, least of three, salary definition, monthly computation, landlord PAN, Form No. 124, new regime" },
      { title: "Moneylife: New income tax rules from 1 April, HRA exemption extended to 8 cities (20 March 2026)", url: "https://www.moneylife.in/article/new-income-tax-rules-from-1st-april-hra-exemption-extended-to-8-cities-fewer-forms-but-landlord-disclosure-now-mandatory/79998.html", note: "CBDT notification; eight cities" },
      { title: "Business Today: Income Tax 2026, key rule changes (1 April 2026)", url: "https://www.businesstoday.in/amp/personal-finance/tax/story/income-tax-2026-key-rule-changes-that-increase-salaried-take-home-pay-523501-2026-04-01", note: "Four cities added to the 50% list" },
      { title: "NewsMeter: Living in Hyderabad or Bengaluru? You can now claim up to 50% HRA (20 March 2026)", url: "https://newsmeter.in/top-stories/living-in-hyderabad-or-bengaluru-you-can-now-claim-up-to-50-hra-tax-exemption-764904", note: "Applies to returns for FY 2026-27" },
      { title: "ClearTax: Income Tax Rules 2026, key changes", url: "https://cleartax.in/s/draft-income-tax-rules", note: "HRA under the old regime only; FY 2025-26 under the 1961 Act" },
    ] },
  ],
};
