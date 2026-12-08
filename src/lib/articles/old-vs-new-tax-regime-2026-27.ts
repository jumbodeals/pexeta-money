import type { Article } from "./types";

export const oldVsNewTaxRegime202627: Article = {
  slug: "old-vs-new-tax-regime-2026-27",
  title: "Old vs New Tax Regime for 2026-27: How to Compare with Your Own Numbers",
  titleTag: "Old vs New Tax Regime FY 2026-27: Slabs, Rebate & Break-even Deductions",
  metaDescription:
    "The slabs, standard deduction and rebate under both income tax regimes for FY 2026-27, worked examples at ₹10, 15, 20 and 25 lakh salaries, how much in deductions the old regime needs to win, and who can switch every year.",
  excerpt:
    "Budget 2026 left the slabs unchanged, so the new regime keeps income up to ₹12 lakh effectively tax-free. Here's how to work out which regime costs you less, with the deductions you'd need for the old one to win.",
  topic: "money-basics",
  datePublished: "2026-12-07",
  dateModified: "2026-12-07",
  readMinutes: 7,
  image: {
    src: "https://images.unsplash.com/photo-1772588627354-ca3617853217",
    alt: "Tax forms with a calculator and pen on a desk",
    credit: "Kelly Sikkema",
    creditUrl: "https://unsplash.com/photos/S0II1AQa9GI",
  },
  keywords: ["old vs new tax regime 2026-27", "new tax regime slabs fy 2026-27", "which tax regime is better", "87a rebate 12 lakh", "switch tax regime every year"],
  verifyNote:
    "Budget 2026 (1 Feb 2026) did not change slabs for FY 2026-27: Tata Capital, ClearTax, Business Today (1 Apr 2026). New regime slabs 0-4L nil, 4-8L 5%, 8-12L 10%, 12-16L 15%, 16-20L 20%, 20-24L 25%, >24L 30%; SD 75,000; rebate up to Rs 60,000 => zero tax up to Rs 12L taxable: Bajaj Finserv, ClearTax. Old regime 2.5L/5L/10L, 5/20/30%; SD 50,000; rebate up to 5L (Rs 12,500); seniors 3L, super seniors 5L basic limit: ClearTax. Most Chapter VI-A deductions not available in new regime: ClearTax. Switching: non-business can switch any year in ITR; business income: Form 10-IEA, switch back only once: incometaxindia.gov.in Form 10-IEA page, Business Standard. Worked examples and break-even deductions computed by us (resident individual under 60, salary only, 4% cess, no surcharge, no marginal relief cases): new taxable = gross - 75,000; old taxable = gross - 50,000 - deductions. Results: 10L: new 0; old 70,200 (1.75L ded) / 28,600 (3.75L); BE 4.5L. 15L: 97,500; 2,02,800 / 1,40,400; BE 5.44L. 20L: 1,92,400; 3,58,800 / 2,96,400; BE 7.09L. 25L: 3,19,800; 5,14,800 / 4,52,400; BE 8.0L. Section numbers of the Income-tax Act 2025 not used; deductions described by their familiar names.",
  body: [
    { kind: "quote", text: "**In short:** Budget 2026 kept both regimes' slabs unchanged for **FY 2026-27**. Under the **new regime** (the default), salary up to **₹12.75 lakh** is effectively tax-free after the ₹75,000 standard deduction and the rebate. The **old regime** only wins if your deductions (80C, 80D, home-loan interest, HRA and so on) are large: by our calculation, more than about **₹4.5 lakh at a ₹10 lakh salary** and **₹7 lakh at ₹20 lakh**. Salaried people can switch regimes every year when they file." },

    { kind: "h2", text: "The slabs for FY 2026-27" },
    { kind: "table", headers: ["New regime (default)", "Rate", "Old regime (under 60)", "Rate"], rows: [
      ["Up to ₹4 lakh", "Nil", "Up to ₹2.5 lakh", "Nil"],
      ["₹4–8 lakh", "5%", "₹2.5–5 lakh", "5%"],
      ["₹8–12 lakh", "10%", "₹5–10 lakh", "20%"],
      ["₹12–16 lakh", "15%", "Above ₹10 lakh", "30%"],
      ["₹16–20 lakh", "20%", "", ""],
      ["₹20–24 lakh", "25%", "", ""],
      ["Above ₹24 lakh", "30%", "", ""],
    ] },
    { kind: "p", text: "Under the old regime, the basic exemption is ₹3 lakh for resident senior citizens and ₹5 lakh for those aged 80 or more. A 4% health and education cess applies on top of the tax in both regimes." },

    { kind: "h2", text: "What each regime gives you" },
    { kind: "table", headers: ["", "New regime", "Old regime"], rows: [
      ["Standard deduction (salary)", "₹75,000", "₹50,000"],
      ["Rebate", "Up to ₹60,000, so zero tax on taxable income up to ₹12 lakh", "Up to ₹12,500, so zero tax on taxable income up to ₹5 lakh"],
      ["Deductions like 80C, 80D, HRA, home-loan interest", "Mostly not available", "Available"],
    ] },

    { kind: "h2", text: "Worked examples" },
    { kind: "p", text: "These are our calculations for a resident salaried individual under 60 with no other income, including the 4% cess. \"Deductions\" means everything you'd claim in the old regime beyond the standard deduction: for example ₹1.5 lakh under 80C plus ₹25,000 for health insurance makes ₹1.75 lakh." },
    { kind: "table", headers: ["Gross salary", "New regime tax", "Old regime, ₹1.75 lakh deductions", "Old regime, ₹3.75 lakh deductions", "Old regime wins above"], rows: [
      ["₹10 lakh", "₹0", "₹70,200", "₹28,600", "₹4.5 lakh of deductions"],
      ["₹15 lakh", "₹97,500", "₹2,02,800", "₹1,40,400", "₹5.44 lakh"],
      ["₹20 lakh", "₹1,92,400", "₹3,58,800", "₹2,96,400", "₹7.09 lakh"],
      ["₹25 lakh", "₹3,19,800", "₹5,14,800", "₹4,52,400", "₹8 lakh"],
    ] },
    { kind: "p", text: "The ₹3.75 lakh column adds ₹2 lakh of home-loan interest to the ₹1.75 lakh example. Even then, the new regime costs less at every level shown." },
    { kind: "calc", calc: "income-tax-calculator", text: "Put in your own salary and deductions in the income tax calculator" },

    { kind: "h2", text: "How to compare with your own numbers" },
    { kind: "ol", items: [
      "**New regime:** take your gross salary, subtract ₹75,000, and apply the new slabs. If the result is ₹12 lakh or less, your tax is nil.",
      "**Old regime:** subtract ₹50,000 and every deduction you can actually claim this year (80C, 80D, home-loan interest, HRA exemption, NPS and so on), then apply the old slabs.",
      "**Add 4% cess** to both and compare.",
      "**Count only deductions you'd make anyway.** Buying an insurance policy or an ELSS fund just to save tax only makes sense if you needed it.",
    ] },

    { kind: "h2", text: "Can you switch?" },
    { kind: "ul", items: [
      "**No business or professional income** (salaried, pensioners): you can choose either regime **every year** when you file your ITR, with no separate form.",
      "**Business or professional income** (including freelancers and F&O traders): you need **Form 10-IEA** to opt for the old regime, and you can switch back to the new regime **only once**.",
      "Tell your employer your choice at the start of the year so the right TDS is deducted; you can still change it when filing.",
    ] },

    { kind: "faq", items: [
      { q: "Did Budget 2026 change the tax slabs?", a: "No. The slabs under both regimes for FY 2026-27 are the same as for FY 2025-26." },
      { q: "Is income up to ₹12 lakh tax-free in 2026-27?", a: "Under the new regime, taxable income up to ₹12 lakh carries no tax because of the rebate of up to ₹60,000. For a salaried person, that means a salary of up to ₹12.75 lakh after the ₹75,000 standard deduction." },
      { q: "When is the old regime better?", a: "When your deductions are large. By our calculation, you need more than about ₹4.5 lakh of deductions beyond the standard deduction at a ₹10 lakh salary, about ₹5.4 lakh at ₹15 lakh, about ₹7.1 lakh at ₹20 lakh and about ₹8 lakh at ₹25 lakh." },
      { q: "Can I change my tax regime every year?", a: "Yes, if you have no business or professional income. If you do, you need Form 10-IEA to opt for the old regime and can switch back only once." },
    ] },

    { kind: "sources", items: [
      { title: "Tata Capital: Income tax slabs and rates for FY 2026-27", url: "https://www.tatacapital.com/blog/wealth-services/personal-income-tax-slabs/", note: "Budget 2026 left slabs unchanged; ₹75,000 standard deduction; ₹12 lakh rebate limit; 4% cess in worked examples" },
      { title: "Business Today: Income tax slabs FY 2026-27 (1 April 2026)", url: "https://www.businesstoday.in/amp/personal-finance/tax/story/income-tax-slabs-fy-2026-27-will-rates-change-from-april-1-under-new-tax-rules-details-523303-2026-04-01", note: "Both regimes' slab structures retained" },
      { title: "Bajaj Finserv: Income tax slabs, old vs new regime", url: "https://www.bajajfinserv.in/about-new-tax-slab", note: "New regime slab table" },
      { title: "ClearTax: Income tax slabs FY 2025-26 and FY 2026-27", url: "https://cleartax.in/Guide/taxes", note: "Old regime slabs, standard deductions, rebate limits, senior citizen limits" },
      { title: "Income Tax Department: Form 10-IEA", url: "https://www.incometaxindia.gov.in/w/form_10-iea", note: "Who can switch regimes and how often" },
      { title: "Business Standard: Can you switch tax regimes? Rules for salaried and business taxpayers", url: "https://www.business-standard.com/finance/personal-finance/can-you-switch-tax-regimes-rules-for-salaried-and-business-taxpayers-125053000661_1.html" },
    ] },
  ],
};
