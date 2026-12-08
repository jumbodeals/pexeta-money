import type { Article } from "./types";

export const personalLoansInterestFeesPrepayment: Article = {
  slug: "personal-loans-interest-fees-prepayment",
  title: "Personal Loans: Interest, Processing Fees, Prepayment Charges and Your EMI",
  titleTag: "Personal Loans Explained: APR, Processing Fee, Prepayment Rules & EMI",
  metaDescription:
    "How to read a personal loan offer: the Key Facts Statement and APR that lenders must show you, processing fees, how tenure changes your EMI and total interest, and RBI's rule against prepayment charges on floating-rate loans from January 2026.",
  excerpt:
    "The interest rate is only part of a personal loan's cost. Here's how to use the Key Facts Statement and APR to compare offers, what a longer tenure really costs, and when you can prepay without a charge.",
  topic: "loans",
  datePublished: "2026-12-07",
  dateModified: "2026-12-07",
  readMinutes: 6,
  image: {
    src: "https://images.unsplash.com/photo-1764231467852-b609a742e082",
    alt: "Hands signing a document next to a calculator",
    credit: "Jakub Żerdzicki",
    creditUrl: "https://unsplash.com/photos/WTgGFO_gGW8",
  },
  keywords: ["personal loan interest rate", "personal loan processing fee", "personal loan prepayment charges", "key facts statement apr", "personal loan emi"],
  verifyNote:
    "KFS: RBI circular RBI/2024-25/18 DOR.STR.REC.13/13.03.00/2024-25 dated 15 Apr 2024; KFS = key facts in simple standardised format; APR = annual cost incl. interest and all other charges; KFS includes APR computation sheet and amortisation schedule; applies to all new retail and MSME term loans sanctioned on/after 1 Oct 2024 (RBI). KFS format lists processing fees, insurance charges, valuation fees, penal charges, foreclosure charges (RBI annex). Prepayment: RBI (Pre-payment Charges on Loans) Directions 2025, RBI/2025-26/64 dated 2 Jul 2025, apply to loans sanctioned/renewed on/after 1 Jan 2026; no pre-payment charges on floating rate loans to individuals for non-business purposes; no lock-in; dual-rate depends on whether floating at prepayment; charges in other cases must be disclosed in sanction letter and agreement: RBI, Tribune, Angel One. EMI examples computed by us with the standard reducing-balance formula: Rs 5 lakh, 12%/36m EMI 16,607 interest 97,858; 12%/60m EMI 11,122 interest 1,67,333; 16%/36m EMI 17,579 interest 1,32,827. No rate ranges or lender fee ranges quoted (vary by lender and profile).",
  body: [
    { kind: "quote", text: "**In short:** compare personal loans on the **APR** in the lender's **Key Facts Statement (KFS)**, not just the interest rate, because the APR includes processing and other fees. A longer tenure lowers your EMI but raises the total interest. And under RBI rules for loans sanctioned from **1 January 2026**, lenders **can't charge you for prepaying a floating-rate loan** taken for non-business purposes; for fixed-rate loans, any charge must be stated in your sanction letter and agreement." },

    { kind: "h2", text: "Start with the Key Facts Statement" },
    { kind: "p", text: "Since **1 October 2024**, banks and NBFCs must give you a **Key Facts Statement** for every new retail loan. It sets out the loan's key terms in a simple, standard format, so you can line up offers side by side. It includes:" },
    { kind: "ul", items: [
      "The **loan amount, tenure and interest rate**, and whether the rate is fixed or floating.",
      "**Fees and charges**: processing fees, insurance, valuation and any others, with whether each is one-time or recurring.",
      "The **Annual Percentage Rate (APR)**, with a sheet showing how it was calculated.",
      "**Contingent charges**: penal charges for late payment, foreclosure charges and so on.",
      "The **repayment schedule** over the life of the loan.",
    ] },

    { kind: "h2", text: "Interest rate vs APR" },
    { kind: "p", text: "The **APR** is the yearly cost of the loan including the interest **and all other charges**. Two loans at the same interest rate can have different APRs if one charges a higher processing fee or bundles insurance. Compare offers on APR." },

    { kind: "h2", text: "How tenure changes your EMI and total interest" },
    { kind: "p", text: "Our calculations for a **₹5 lakh** loan using the standard EMI formula:" },
    { kind: "table", headers: ["Rate", "Tenure", "EMI", "Total interest"], rows: [
      ["12%", "3 years", "₹16,607", "₹97,858"],
      ["12%", "5 years", "₹11,122", "₹1,67,333"],
      ["16%", "3 years", "₹17,579", "₹1,32,827"],
    ] },
    { kind: "p", text: "Stretching from 3 to 5 years cuts the EMI by about ₹5,500 a month but adds almost ₹70,000 of interest. Four percentage points on the rate adds about ₹35,000 over 3 years." },
    { kind: "calc", calc: "emi-calculator", text: "Try your own amount, rate and tenure in the EMI calculator" },

    { kind: "h2", text: "Prepayment and foreclosure charges" },
    { kind: "p", text: "RBI's **Pre-payment Charges on Loans Directions, 2025** apply to loans sanctioned or renewed on or after **1 January 2026**:" },
    { kind: "ul", items: [
      "On a **floating-rate** loan taken by an individual for **non-business** purposes, the lender **cannot levy any prepayment charge**, and there's no minimum lock-in.",
      "If a loan mixes fixed and floating periods, what matters is whether it's on a floating rate **when you prepay**.",
      "Where a charge is allowed, such as on a **fixed-rate** loan, it must be **stated in the sanction letter and loan agreement**.",
    ] },
    { kind: "p", text: "The rule covers floating-rate loans only, so check the rate type and the foreclosure charge in the KFS before you sign." },

    { kind: "h2", text: "Before you sign" },
    { kind: "ol", items: [
      "Ask each lender for the **KFS** and compare the **APR**.",
      "Check whether the rate is **fixed or floating**, and the **foreclosure charge**.",
      "Look for **bundled insurance** and whether it's optional.",
      "Choose the **shortest tenure** whose EMI you can comfortably pay.",
      "Note the **penal charges** for a late or missed EMI.",
    ] },

    { kind: "faq", items: [
      { q: "What is the APR on a personal loan?", a: "The Annual Percentage Rate is the yearly cost of the loan including interest and all other charges, such as processing fees. Lenders must show it in the Key Facts Statement." },
      { q: "Can a bank charge me for prepaying a personal loan?", a: "Not on a floating-rate loan taken for non-business purposes and sanctioned or renewed on or after 1 January 2026. Charges on other loans, such as fixed-rate loans, are allowed only if they are stated in the sanction letter and agreement." },
      { q: "What is a Key Facts Statement?", a: "A standard summary of a loan's terms, required by RBI for new retail and MSME term loans since 1 October 2024. It includes the interest rate, fees, APR, contingent charges and repayment schedule." },
      { q: "Is a longer tenure better?", a: "It lowers the EMI but increases the total interest. On a ₹5 lakh loan at 12%, going from 3 to 5 years cuts the EMI from about ₹16,600 to ₹11,100 but raises total interest from about ₹98,000 to ₹1.67 lakh." },
    ] },

    { kind: "sources", items: [
      { title: "RBI: Key Facts Statement (KFS) for Loans & Advances, circular dated 15 April 2024", url: "https://www.rbi.org.in/Scripts/FS_Notification.aspx?Id=12663", note: "KFS, APR definition and computation sheet, applicability from 1 October 2024" },
      { title: "RBI: KFS format (Annex)", url: "https://website.rbi.org.in/documents/87730/39016390/MC18_Annex1.pdf", note: "Fees, APR and contingent charges in the KFS" },
      { title: "RBI: Pre-payment Charges on Loans Directions, 2025 (2 July 2025)", url: "https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12878", note: "Applies to loans sanctioned or renewed on or after 1 January 2026" },
      { title: "RBI: circular on foreclosure charges (2 July 2025)", url: "https://website.rbi.org.in/documents/d/rbi/circularonforeclosurecharges02072025-1-", note: "No prepayment charges on floating-rate non-business loans to individuals" },
      { title: "The Tribune: RBI bars pre-payment charges on floating-rate loans of individual borrowers", url: "https://www.tribuneindia.com/news/banks/rbi-bars-pre-payment-charges-by-banks-for-transfer-of-floating-rates-loan-of-individual-borrowers", note: "No lock-in; dual-rate loans; disclosure of other charges" },
    ] },
  ],
};
