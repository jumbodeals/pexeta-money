import type { Article } from "./types";

export const termInsuranceExplained: Article = {
  slug: "term-insurance-explained",
  title: "Term Insurance Explained: How It Works, What It Costs You in Tax, and How Claims Are Paid",
  titleTag: "Term Insurance Explained: Cover, Riders, Tax (Section 123), GST and Claim Rules (2026)",
  metaDescription:
    "What term insurance is, how to work out a cover amount, riders, return-of-premium plans, the 30-day free-look period, grace periods, nil GST since September 2025, tax under the Income-tax Act 2025, and IRDAI's claim-settlement timelines.",
  excerpt:
    "Term insurance pays your family a fixed sum if you die during the policy term. Here's how it works, the rules that protect you, and how premiums and payouts are taxed.",
  topic: "insurance",
  datePublished: "2026-12-03",
  dateModified: "2026-12-03",
  readMinutes: 7,
  image: {
    src: "https://images.unsplash.com/photo-1529180979161-06b8b6d6f2be",
    alt: "A family holding hands in silhouette against an orange sky by the sea",
    credit: "Mike Scheid",
    creditUrl: "https://unsplash.com/photos/0iqkntLw93A",
  },
  keywords: ["term insurance", "what is term insurance", "term insurance tax benefit section 123", "term insurance gst", "free look period 30 days", "death claim settlement 15 days", "section 45 insurance act"],
  verifyNote:
    "Free-look 30 days (from 15): IRDAI Master Circular on Life Insurance Products 12 Jun 2024 (IRDAI/ACTL/MSTCIR/MISC/89/6/2024), Business Standard. Grace period 15 days monthly / 30 days other modes: Business Insider summary of same circular. Claims 15 days (no investigation) / 45 days (with investigation): PNB MetLife citing IRDAI PPHI Regulations 2024; Bharti AXA TAT page. Section 45: Insurance Act 1938 as amended 2015, three years: Business Standard, MZM Legal (Mondaq). GST nil on individual life from 22 Sep 2025; group still 18%: Department of Financial Services FAQ. Tax: Section 123 (old 80C), old regime only, ₹1.5 lakh; death benefit exempt under Section 11 with Schedule II (old 10(10D)), regardless of regime: Aditya Birla Sun Life, Bajaj Finserv, Taxmann. Cover-amount method is a worked illustration, not a rule.",
  body: [
    { kind: "quote", text: "**In short:** term insurance pays a fixed sum (the **sum assured**) to your nominee if you die during the policy term. If you survive the term, a pure term plan pays nothing, which is why it is the cheapest form of life cover. Individual term premiums carry **no GST** since 22 September 2025. The death benefit is **tax-free** for your family, and the premium is deductible only if you file under the **old tax regime**." },

    { kind: "h2", text: "How term insurance works" },
    { kind: "ul", items: [
      "You choose a **sum assured** (say ₹1 crore) and a **policy term** (say until age 60).",
      "You pay a premium, usually fixed for the whole term, monthly or yearly.",
      "If you die during the term, the insurer pays the sum assured to your nominee.",
      "If the term ends and you are alive, a pure term plan ends with no payout.",
    ] },
    { kind: "p", text: "A **return-of-premium** term plan refunds the premiums you paid if you survive the term, but charges a noticeably higher premium for the same cover. Compare the two quotes side by side before choosing." },

    { kind: "h2", text: "Working out how much cover you need" },
    { kind: "p", text: "Cover is meant to replace what your income would have provided. One simple way to estimate it is to add up what your family would need and subtract what you already have:" },
    { kind: "formula", text: "Cover = outstanding loans + future goals + years of household expenses − existing savings and cover", note: "Use today's figures, and revisit the number when your loans, income or family change." },
    { kind: "table", headers: ["Illustration", "Amount"], rows: [
      ["Home loan outstanding", "₹40,00,000"],
      ["Children's education fund", "₹30,00,000"],
      ["Household expenses: ₹50,000 a month for 10 years", "₹60,00,000"],
      ["Less: existing investments and employer cover", "− ₹20,00,000"],
      ["Cover to consider", "₹1,10,00,000"],
    ] },
    { kind: "p", text: "The figures are an example of the method, not a recommendation. Your own numbers will differ." },

    { kind: "h2", text: "What decides the premium" },
    { kind: "ul", items: [
      "**Age** when you buy: the premium is fixed at entry, so it is lower when you are younger.",
      "**Sum assured** and **policy term**: more cover or a longer term costs more.",
      "**Health and lifestyle**: smoking, existing illnesses and medical test results.",
      "**Riders** you add, such as accidental death benefit, critical illness or waiver of premium on disability.",
    ] },
    { kind: "p", text: "Answer every question in the proposal form truthfully, including smoking, alcohol and medical history. Within the first three years, wrong or missing disclosure can be grounds for the insurer to question the policy (see Section 45 below)." },

    { kind: "h2", text: "Rules that protect you" },
    { kind: "table", headers: ["Rule", "What it means"], rows: [
      ["30-day free-look period", "After you receive the policy document, you have 30 days to review it and return it if you are not satisfied. This was raised from 15 days by IRDAI's June 2024 master circular."],
      ["Grace period", "If you miss a premium date, cover continues for 15 days for monthly premiums and 30 days for quarterly, half-yearly or yearly premiums."],
      ["Claim timelines", "A death claim that needs no investigation must be settled within 15 days; one that needs investigation, within 45 days, under IRDAI's 2024 policyholder-protection regulations."],
      ["Section 45, Insurance Act", "After three years from the policy's issue (or revival), the insurer cannot question the policy on grounds of mis-statement or non-disclosure."],
    ] },

    { kind: "h2", text: "GST and income tax" },
    { kind: "p", text: "**GST:** premiums on all individual life insurance policies, including term plans, have been exempt from GST since **22 September 2025** (earlier 18%). Group policies, such as employer covers, still carry 18% GST." },
    { kind: "p", text: "**Income tax (tax year 2026-27):** the Income-tax Act, 2025 applies from 1 April 2026 and renumbered the sections, but the rules are the same:" },
    { kind: "table", headers: ["Benefit", "Section (2025 Act)", "Earlier section (1961 Act)", "Regime"], rows: [
      ["Deduction for the premium, within the ₹1.5 lakh overall limit", "Section 123", "Section 80C", "Old regime only"],
      ["Death benefit received by the nominee", "Section 11 with Schedule II (exempt)", "Section 10(10D)", "Tax-free under both regimes"],
    ] },
    { kind: "p", text: "Under the default new tax regime, there is no deduction for the premium. Buy term cover for protection, not for tax savings." },

    { kind: "h2", text: "Before you buy" },
    { kind: "ul", items: [
      "Choose a term that covers your working years and major loans.",
      "Read the exclusions listed in the policy document and Customer Information Sheet.",
      "Register a nominee and tell your family where the policy details are kept.",
      "Use the 30-day free-look period to read the policy document and proposal form copy line by line.",
    ] },
    { kind: "p", text: "This article explains how term insurance works. It does not recommend any insurer or plan." },

    { kind: "faq", items: [
      { q: "What happens if I outlive the term?", a: "A pure term plan ends with no payout. A return-of-premium plan refunds the premiums paid, at a higher premium." },
      { q: "Is there GST on term insurance?", a: "Not on individual policies. Premiums paid on or after 22 September 2025 are exempt from GST. Group policies still carry 18% GST." },
      { q: "Can I claim the premium under the new tax regime?", a: "No. The premium deduction under Section 123 (old Section 80C) is available only under the old regime. The death benefit is tax-free under both." },
      { q: "How fast must a death claim be paid?", a: "Within 15 days if no investigation is needed, and within 45 days if it is, under IRDAI's 2024 regulations." },
      { q: "Can the insurer reject a claim after many years?", a: "Under Section 45 of the Insurance Act, a policy cannot be called into question after three years from its issue or revival." },
    ] },

    { kind: "sources", items: [
      { title: "IRDAI: Master Circular on Life Insurance Products, 12 June 2024", url: "https://taxguru.in/wp-content/uploads/2024/06/Master-Circular-is-issued-under-the-provisions-Of-Section-34.pdf", note: "30-day free-look period (copy of the circular)" },
      { title: "Business Standard: Policy loan now mandatory in all life insurance savings products (Jun 2024)", url: "https://www.business-standard.com/amp/finance/insurance/policy-loan-now-mandatory-in-all-life-insurance-savings-products-irdai-124061200749_1.html", note: "Free-look raised from 15 to 30 days" },
      { title: "Business Insider: How your life insurance plans are set to change (Jun 2024)", url: "https://businessinsider.in/personal-finance/heres-how-your-life-insurance-plans-are-set-to-change/amp_articleshow/110994609.cms", note: "Grace period of 15 and 30 days by premium mode" },
      { title: "PNB MetLife: Term insurance claim settlement process", url: "https://www.pnbmetlife.com/articles/protection/term-insurance-claim-settlement-process.html", note: "15-day and 45-day timelines under IRDAI PPHI Regulations 2024" },
      { title: "Mondaq (MZM Legal): Section 45 of the Insurance Act (Feb 2026)", url: "https://webiis08.mondaq.com/india/insurance-laws-and-products/1739750/repudiation-of-life-insurance-policies-an-analysis-of-section-45-of-the-insurance-act-and-legal-remedies", note: "Three-year limit on calling a policy into question" },
      { title: "Department of Financial Services: GST exemption on individual life and health insurance", url: "https://financialservices.gov.in/node/3332", note: "Nil GST from 22 September 2025; group policies at 18%" },
      { title: "Aditya Birla Sun Life Insurance: Is term insurance exempted under 80C or 80D?", url: "https://lifeinsurance.adityabirlacapital.com/articles/term-insurance/is-term-insurance-exempted-under-80c-or-80d-in-india/", note: "Section 123 and Section 11 with Schedule II under the 2025 Act" },
      { title: "Taxmann: Deductions under the Income-tax Act 2025", url: "https://www.taxmann.com/post/blog/deductions-under-income-tax-act", note: "Section 80C becomes Section 123 from tax year 2026-27" },
    ] },
  ],
};
