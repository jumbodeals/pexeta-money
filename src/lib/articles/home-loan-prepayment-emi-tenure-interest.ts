import type { Article } from "./types";

export const homeLoanPrepaymentEmiTenureInterest: Article = {
  slug: "home-loan-prepayment-emi-tenure-interest",
  title: "Home Loan Prepayment: How It Changes Your EMI, Tenure and Interest",
  titleTag: "Home Loan Prepayment: Reduce EMI or Tenure? Interest Saved, RBI Rules",
  metaDescription:
    "What happens when you prepay part of your home loan: the choice between a lower EMI and a shorter tenure, a worked ₹50 lakh example of the interest saved, and RBI's rule against prepayment charges on floating-rate loans.",
  excerpt:
    "Prepaying part of a home loan saves interest, but how much depends on one choice: keep the EMI and finish sooner, or keep the tenure and pay a lower EMI. Here's a worked example, and the RBI rule on prepayment charges.",
  topic: "loans",
  datePublished: "2026-12-13",
  dateModified: "2026-12-13",
  readMinutes: 6,
  image: {
    src: "https://images.unsplash.com/photo-1724304406928-c43b01912fa1",
    alt: "A house key, a model house and a calculator",
    credit: "Jakub Żerdzicki",
    creditUrl: "https://unsplash.com/photos/RVk8EwpRwNs",
  },
  keywords: ["home loan prepayment", "reduce emi or tenure home loan", "home loan part payment", "home loan prepayment charges rbi", "home loan prepayment calculator"],
  verifyNote:
    "RBI (Pre-payment Charges on Loans) Directions, 2025, RBI/2025-26/64 DoR.MCS.REC.38/01.01.001/2025-26 dated 2 Jul 2025: apply to loans sanctioned or renewed on/after 1 Jan 2026; on floating rate loans, no pre-payment charges on loans to individuals for non-business purposes with or without co-obligants; dual/special rate depends on whether floating at time of pre-payment; repealed 2012 home loan foreclosure circular and 2014/2019 floating term loan circulars (rbi.org.in notification 12878). Tribune: no minimum lock-in. Business Standard: earlier rules already barred foreclosure/prepayment penalties on floating rate term loans to individual borrowers for non-business purposes. Example computed by us with the standard reducing-balance EMI formula: Rs 50 lakh, 8.5%, 240 months: EMI Rs 43,391, total interest Rs 54,13,879; balance after 60 EMIs Rs 44,06,359; remaining interest without prepayment Rs 34,04,050; prepay Rs 5 lakh at month 60: keep EMI -> 144 more months (36 fewer), remaining interest Rs 23,34,897 (saves Rs 10,69,153); keep tenure (180 months) -> EMI Rs 38,467, remaining interest Rs 30,17,784 (saves Rs 3,86,266). 8.5% is an illustrative rate, not a quoted market rate. Tax: generic statement only, no section or cap quoted.",
  body: [
    { kind: "quote", text: "**In short:** when you prepay part of a home loan, the lender lowers your outstanding balance and lets you either **keep the EMI and shorten the tenure** or **keep the tenure and lower the EMI**. Shortening the tenure usually saves far more interest. In our ₹50 lakh example, a ₹5 lakh prepayment after 5 years saves about **₹10.7 lakh** of interest by cutting the tenure, against about **₹3.9 lakh** by cutting the EMI. On **floating-rate** home loans taken by individuals, lenders **cannot charge for prepayment**." },

    { kind: "h2", text: "What a prepayment does" },
    { kind: "p", text: "Each EMI is part interest and part principal. Interest is worked out on the balance still owed, so in the early years most of the EMI goes to interest. A prepayment goes **straight to the principal**. Every later month's interest is then calculated on a smaller balance. See [how a home loan EMI is calculated](/learn/how-home-loan-emi-is-calculated) for the split." },
    { kind: "p", text: "Once the balance falls, the lender has to rework the loan in one of two ways, and many lenders let you choose:" },
    { kind: "ul", items: [
      "**Keep the EMI, reduce the tenure:** you pay the same each month and the loan ends sooner.",
      "**Keep the tenure, reduce the EMI:** the loan ends on the original date and the monthly payment drops.",
    ] },

    { kind: "h2", text: "A worked example" },
    { kind: "p", text: "Our calculations for a **₹50 lakh** home loan at an illustrative **8.5%** a year for **20 years**, using the standard EMI formula. The EMI is **₹43,391**. After 5 years (60 EMIs) the balance is about **₹44.06 lakh**, and about **₹34.04 lakh** of interest is still to come. You then prepay **₹5 lakh**:" },
    { kind: "table", headers: ["Option", "EMI after prepayment", "Remaining tenure", "Interest still to pay", "Interest saved"], rows: [
      ["No prepayment", "₹43,391", "15 years", "₹34.04 lakh", "–"],
      ["Keep EMI, cut tenure", "₹43,391", "12 years (3 years less)", "₹23.35 lakh", "₹10.69 lakh"],
      ["Keep tenure, cut EMI", "₹38,467", "15 years", "₹30.18 lakh", "₹3.86 lakh"],
    ] },
    { kind: "p", text: "Cutting the tenure saves almost three times as much interest because the whole saving goes to ending the loan early. Cutting the EMI frees up about ₹4,900 a month, which helps cash flow, but the loan still runs its full length." },
    { kind: "calc", calc: "emi-calculator", text: "Work out your own EMI and interest before and after a prepayment" },

    { kind: "h2", text: "Prepayment charges: the RBI rule" },
    { kind: "p", text: "The **Reserve Bank of India (Pre-payment Charges on Loans) Directions, 2025** apply to loans **sanctioned or renewed on or after 1 January 2026**. Under them:" },
    { kind: "ul", items: [
      "On a **floating-rate** loan given to an **individual** for a non-business purpose, with or without co-borrowers, the lender **cannot levy any prepayment charge**.",
      "There is **no minimum lock-in** before you can prepay without a charge.",
      "For a loan that mixes fixed and floating periods, what matters is whether it is on a **floating rate when you prepay**.",
    ] },
    { kind: "p", text: "Older rules already barred foreclosure and prepayment charges on floating-rate term loans to individuals for non-business purposes, so most floating-rate home loans taken earlier are covered too. A **fixed-rate** loan can carry a charge, which must be in your loan documents. Check your sanction letter or Key Facts Statement before prepaying." },

    { kind: "h2", text: "Things to weigh before you prepay" },
    { kind: "ol", items: [
      "**Keep your emergency fund intact.** Money prepaid into a loan is hard to get back quickly. See [how much emergency fund to keep](/learn/emergency-fund-how-much-where).",
      "**Prepay early in the loan.** Interest is highest in the early years, so the same amount saves more the earlier you pay it.",
      "**Ask for tenure reduction in writing,** if that's what you want. Some lenders apply a default option unless you choose.",
      "**Tax:** if you claim a deduction for home loan interest (old tax regime), prepaying lowers the interest you pay, and so the deduction. If your interest is still above the yearly limit on that deduction, this makes no difference.",
      "**Compare with what else the money could earn after tax,** knowing that a loan saving is certain and an investment return is not.",
    ] },

    { kind: "faq", items: [
      { q: "Is it better to reduce the EMI or the tenure after a home loan prepayment?", a: "Reducing the tenure saves more interest. In our example of a ₹50 lakh loan at 8.5% for 20 years, a ₹5 lakh prepayment after 5 years saves about ₹10.7 lakh by cutting the tenure, against about ₹3.9 lakh by cutting the EMI. Reducing the EMI helps if you need lower monthly payments." },
      { q: "Do banks charge for home loan prepayment?", a: "Not on floating-rate home loans to individuals for non-business purposes. RBI's 2025 directions, for loans sanctioned or renewed from 1 January 2026, bar such charges with no lock-in, and earlier rules already barred them on floating-rate term loans to individuals. Fixed-rate loans may carry a charge stated in the loan documents." },
      { q: "When is the best time to prepay a home loan?", a: "Earlier is better, because interest is a bigger share of each EMI in the first years of the loan, so a prepayment then removes more future interest." },
      { q: "Can I prepay any amount?", a: "Lenders set their own rules on how often and how much you can prepay at a time. Check your loan agreement or ask the lender." },
    ] },

    { kind: "sources", items: [
      { title: "RBI: Reserve Bank of India (Pre-payment Charges on Loans) Directions, 2025", url: "https://rbi.org.in/Scripts/NotificationUser.aspx?Id=12878&Mode=0", note: "Applies from 1 January 2026; no charges on floating-rate loans to individuals for non-business purposes; dual-rate rule" },
      { title: "RBI circular on foreclosure charges (PDF), 2 July 2025", url: "https://website.rbi.org.in/documents/d/rbi/circularonforeclosurecharges02072025-1-", note: "Text of the directions" },
      { title: "Tribune India: RBI bars pre-payment charges on floating-rate loans of individuals", url: "https://www.tribuneindia.com/news/business/rbi-bars-pre-payment-charges-by-banks-for-transfer-of-floating-rates-loan-of-individual-borrowers/amp", note: "No minimum lock-in" },
      { title: "Business Standard: RBI bars lenders from charging pre-payment fees", url: "https://www.business-standard.com/finance/news/rbi-no-prepayment-charges-loans-mse-bank-small-business-finance-125070201501_1.html", note: "Earlier rules on floating-rate term loans to individuals" },
    ] },
  ],
};
