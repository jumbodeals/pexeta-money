import type { Article } from "./types";

export const howHomeLoanEmiIsCalculated: Article = {
  slug: "how-home-loan-emi-is-calculated",
  title: "How Your Home Loan EMI Is Calculated, and What Changes It",
  titleTag: "Home Loan EMI Formula Explained with Example (India, 2026)",
  metaDescription:
    "The EMI formula banks use, a worked example for a ₹30 lakh home loan, why early EMIs are mostly interest, what happens when the floating rate changes, and the RBI rules on rate resets and prepayment.",
  excerpt:
    "The formula behind your EMI, a worked ₹30 lakh example, why the first years are mostly interest, and your options under RBI rules when the rate changes.",
  topic: "loans",
  datePublished: "2026-12-02",
  dateModified: "2026-12-02",
  readMinutes: 7,
  image: {
    src: "https://images.unsplash.com/photo-1560518883-ce09059eeffa",
    alt: "A model house with a set of keys on a table",
    credit: "Tierra Mallorca",
    creditUrl: "https://unsplash.com/photos/rgJ1J8SDEAY",
  },
  keywords: ["home loan emi calculation", "emi formula", "how emi is calculated", "home loan interest", "floating rate emi increase", "home loan prepayment charges"],
  verifyNote:
    "Worked-example figures computed with the standard reducing-balance formula (node script, 2 Dec 2026). RBI facts: reset circular RBI/2023-24/55 of 18 Aug 2023 (updated 1 Oct 2025: lenders 'may, at its option' offer a switch to fixed rate); FAQs (circular covers EMI-based personal loans incl. housing); Pre-payment Charges Directions 2025 (RBI/2025-26/64, 2 Jul 2025) for loans sanctioned/renewed on or after 1 Jan 2026.",
  body: [
    { kind: "quote", text: "**In short:** your EMI depends on three numbers: the loan amount, the interest rate and the tenure. Banks use a standard formula that keeps the EMI the same every month while the interest share falls and the principal share rises. On a floating-rate loan, a rate change shows up as a higher or lower EMI, or a longer or shorter tenure." },

    { kind: "h2", text: "The EMI formula" },
    { kind: "formula", text: "EMI = P × r × (1 + r)ⁿ ÷ ((1 + r)ⁿ − 1)", note: "P = loan amount, r = monthly interest rate (annual rate ÷ 12 ÷ 100), n = number of monthly instalments (tenure in years × 12)." },
    { kind: "p", text: "This is the reducing-balance method: each month, interest is charged only on the principal still outstanding. The formula finds the one fixed monthly payment that clears both the interest and the principal exactly by the last instalment." },

    { kind: "h2", text: "A worked example: ₹30 lakh at 8.5% for 20 years" },
    { kind: "table", headers: ["", "Amount"], rows: [
      ["Loan amount (P)", "₹30,00,000"],
      ["Interest rate", "8.5% a year (r = 0.7083% a month)"],
      ["Tenure", "20 years (n = 240 months)"],
      ["**EMI**", "**₹26,035**"],
      ["Total paid over 20 years", "₹62,48,327"],
      ["Total interest", "₹32,48,327"],
    ] },
    { kind: "calc", calc: "emi-calculator", text: "Try your own numbers in the EMI calculator" },

    { kind: "h2", text: "Why the first years are mostly interest" },
    { kind: "p", text: "The EMI stays the same, but its make-up changes. In the first month of the example, interest on ₹30 lakh is ₹21,250, so only ₹4,785 of the ₹26,035 EMI reduces the principal. Over the whole first year you pay about ₹2.53 lakh of interest and only about ₹0.60 lakh of principal." },
    { kind: "p", text: "As the outstanding balance falls, the interest part shrinks and the principal part grows. That is why a part-prepayment in the early years saves the most interest." },

    { kind: "h2", text: "Tenure changes the total cost more than the EMI" },
    { kind: "table", headers: ["Tenure (₹30 lakh at 8.5%)", "EMI", "Total interest"], rows: [
      ["20 years", "₹26,035", "₹32.48 lakh"],
      ["15 years", "₹29,542", "₹23.18 lakh"],
    ] },
    { kind: "p", text: "Cutting the tenure by five years raises the EMI by about ₹3,500 a month but saves over ₹9 lakh in interest." },

    { kind: "h2", text: "What happens when a floating rate changes" },
    { kind: "p", text: "Most home loans in India are on floating rates linked to a benchmark. If the rate rises from 8.5% to 9.5% in the example, the lender can either raise the EMI to about ₹27,964 to keep the 20-year tenure, or keep the EMI at ₹26,035 and stretch the tenure to about 309 months (nearly 26 years)." },
    { kind: "p", text: "The RBI's 2023 circular on resetting floating rates on EMI-based loans sets out what lenders must do:" },
    { kind: "ul", items: [
      "Explain at sanction how a change in the benchmark rate can affect your EMI and tenure.",
      "Tell you when the EMI or tenure increases because of a rate change.",
      "Give you the choice of a higher EMI, a longer tenure or a mix of both, and let you prepay in part or in full at any time.",
      "Not stretch the tenure so far that the loan is never repaid (negative amortisation).",
      "Send a quarterly statement showing principal and interest recovered so far, the EMI, the EMIs left and the annual rate.",
    ] },
    { kind: "p", text: "Lenders **may** also offer a switch to a fixed rate at reset under their own board-approved policy, and must disclose any charges for switching in the sanction letter." },

    { kind: "h2", text: "Prepaying a floating-rate home loan" },
    { kind: "p", text: "Under the RBI's Pre-payment Charges on Loans Directions, 2025, banks, co-operative banks, NBFCs and housing finance companies cannot levy pre-payment charges on floating-rate loans taken by individuals for non-business purposes, such as a home loan. This applies to loans sanctioned or renewed on or after **1 January 2026**, for part or full prepayment, with no minimum lock-in. Earlier RBI instructions had already barred foreclosure charges on floating-rate term loans to individuals." },
    { kind: "p", text: "On fixed-rate loans, lenders can still charge for prepayment; check your sanction letter." },

    { kind: "faq", items: [
      { q: "What is the EMI on a ₹30 lakh home loan for 20 years?", a: "At 8.5% a year, about ₹26,035 a month. At other rates the EMI changes; use the EMI calculator to check." },
      { q: "Why is my outstanding principal falling so slowly?", a: "In the early years most of each EMI goes towards interest because the balance is still high. The principal share rises every month." },
      { q: "Can my bank increase my tenure without asking me?", a: "Under the RBI's August 2023 circular, lenders must communicate any increase in EMI or tenure due to a rate reset, and give you the option of a higher EMI, a longer tenure or a combination, and to prepay." },
      { q: "Are there prepayment charges on a floating-rate home loan?", a: "No, for floating-rate loans taken by individuals for non-business purposes and sanctioned or renewed on or after 1 January 2026, under the RBI's 2025 directions." },
    ] },

    { kind: "sources", items: [
      { title: "Reserve Bank of India: Reset of Floating Interest Rate on EMI based Personal Loans (RBI/2023-24/55, 18 Aug 2023, updated 1 Oct 2025)", url: "https://www.rbi.org.in/scripts/NotificationUser.aspx?Id=12529", note: "Disclosure, options at reset, quarterly statements, fixed-rate switch" },
      { title: "Reserve Bank of India: FAQs on the reset of floating interest rate circular", url: "https://rbi.org.in/commonman/english/scripts/FAQs.aspx?Id=3687", note: "Applies to EMI-based personal loans including housing loans" },
      { title: "Reserve Bank of India: Pre-payment Charges on Loans Directions, 2025 (RBI/2025-26/64, 2 Jul 2025)", url: "https://www.rbi.org.in/scripts/NotificationUser.aspx?Id=12878", note: "No pre-payment charges on floating-rate non-business loans to individuals from 1 Jan 2026" },
      { title: "Pexeta Money EMI calculator", url: "https://www.pexeta.money/calculators/emi-calculator", note: "Worked-example figures use the standard reducing-balance formula" },
    ] },
  ],
};
