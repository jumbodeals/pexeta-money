import type { Article } from "./types";

export const cibilScoreExplained: Article = {
  slug: "cibil-score-explained",
  title: "Your CIBIL Score Explained: What Moves It, How to Check It Free and How to Fix Errors",
  titleTag: "CIBIL Score Explained: Range, Factors, Free Report & Error Correction (2026)",
  metaDescription:
    "What the 300–900 CIBIL score is, the four factors TransUnion CIBIL says affect it, your right to one free full credit report a year, how often lenders now update it, and how to dispute an error with ₹100-a-day compensation for delays.",
  excerpt:
    "Your credit score decides whether you get a loan and at what rate. Here's what moves it, how to see your full report free, and what RBI's rules say when the report is wrong.",
  topic: "money-basics",
  datePublished: "2026-12-04",
  dateModified: "2026-12-25",
  readMinutes: 6,
  image: {
    src: "https://images.unsplash.com/photo-1556742031-c6961e8560b0",
    alt: "A person paying with a credit card at a payment terminal",
    credit: "Clay Banks",
    creditUrl: "https://unsplash.com/photos/tgquMvhNLc4",
  },
  keywords: ["cibil score", "credit score india", "free credit report rbi", "cibil score range", "how to improve cibil score", "cibil dispute", "credit report error compensation"],
  verifyNote:
    "Range 300-900, four factors (payment history, credit mix, multiple enquiries, high credit utilisation), 79% of loans to >750: CIBIL blog. NA/NH = no credit history: Axis Bank. RBI Master Direction (Credit Information Reporting) Directions 2025, 6 Jan 2025: fortnightly updating as on 15th and last day (para 6(1)(b)), superseded by weekly reporting from 1 Jul 2026 (RBI amendment 4 Dec 2025; updated 25 Dec 2026); one free full credit report incl. score per calendar year (para 9(1)(i)); SMS/email alerts when report accessed and when default reported (para 16(1)); 30-day overall complaint limit, CI 21 days, CIC 9 days; Rs 100 per calendar day compensation, credited within 5 working days; score-model complaints excluded (para 17). CRIF High Mark and Equifax as RBI-registered CICs: RBI draft directions list. Factor weights deliberately omitted: published percentages differ between sources and CIBIL does not publish them.",
  body: [
    { kind: "quote", text: "**In short:** your CIBIL score is a number from **300 to 900** worked out by TransUnion CIBIL from your loan and credit card history. Paying on time, keeping card balances low against limits and not applying for many loans at once all help. RBI rules give you **one free full credit report a year** from each credit bureau, an alert when a lender pulls your report, and **₹100 a day** in compensation if a complaint about wrong data isn't resolved in 30 days." },

    { kind: "h2", text: "What the score is" },
    { kind: "p", text: "TransUnion CIBIL is a credit information company (credit bureau) registered with the Reserve Bank of India. Others include CRIF High Mark and Equifax, and each bureau produces its own score from the data lenders report to it. Lenders check these scores before approving loans and credit cards." },
    { kind: "p", text: "The CIBIL score runs from **300 to 900**, and higher is better. CIBIL says 79% of loans are sanctioned to people with a score above 750. If you have never had a loan or credit card, you may see **NA** or **NH** instead of a number, meaning there is no credit history to score yet." },
    { kind: "p", text: "Each lender sets its own cut-off and pricing, so there is no single score that guarantees approval." },

    { kind: "h2", text: "What moves the score" },
    { kind: "p", text: "CIBIL names four key factors:" },
    { kind: "table", headers: ["Factor", "What hurts", "What helps"], rows: [
      ["Payment history", "Late payments or defaults on EMIs and card bills", "Paying every EMI and card bill on time"],
      ["Credit utilisation", "Card balances high compared with your limits", "Keeping balances low against your limits"],
      ["Credit mix", "Only one type of credit", "A balance of secured (home, car) and unsecured (card, personal) credit"],
      ["Enquiries", "Many loan or card applications in a short time", "Applying only when you need credit"],
    ] },
    { kind: "p", text: "Since **1 July 2026**, lenders must report to credit bureaus **every week** (as on the 7th, 14th, 21st and 28th, plus a month-end file), so a missed payment or a cleared balance shows up in your report sooner. See [RBI's weekly credit reporting explained](/learn/credit-score-weekly-updates-rbi)." },

    { kind: "h2", text: "Your rights under RBI's 2025 rules" },
    { kind: "p", text: "RBI's Credit Information Reporting Directions, 2025, issued on 6 January 2025, set out what bureaus and lenders must do:" },
    { kind: "ul", items: [
      "**One free full credit report a year:** each bureau must give you one free full credit report, including your score, once in every calendar year (January to December). The link must be on the bureau's home page.",
      "**Frequent updates:** the 2025 directions moved reporting to every fortnight; an amendment of 4 December 2025 made it **weekly from 1 July 2026**, as on the 7th, 14th, 21st and 28th of each month plus a month-end file.",
      "**Alerts:** the bureau must send you an SMS or email when a lender or other user accesses your report, and lenders must alert you when they report a default, if they have your contact details.",
      "**Disputes:** disputed entries must be flagged in your report, and you may add your comments.",
    ] },

    { kind: "h2", text: "If your report is wrong" },
    { kind: "p", text: "Check the report for loans you don't recognise, closed loans still shown as open, wrong overdue amounts or someone else's account. Then raise a dispute on the bureau's website or with the lender." },
    { kind: "table", headers: ["Step", "Time limit"], rows: [
      ["Lender sends the correction to the bureau", "21 days"],
      ["Bureau resolves the complaint", "Within 30 days of the complaint overall"],
      ["If not resolved in 30 days", "₹100 for each calendar day of delay, paid by whichever of the lender or bureau caused it"],
      ["Payment of compensation", "Credited to your bank account within 5 working days of resolution"],
    ] },
    { kind: "p", text: "If a lender rejects your correction request, it must tell you why. The compensation does not cover complaints about how the score model itself is calculated, or matters already before a consumer forum or court." },

    { kind: "calc", calc: "emi-calculator", text: "See how the interest rate you're offered changes your EMI" },

    { kind: "faq", items: [
      { q: "What is a good CIBIL score?", a: "The score runs from 300 to 900 and higher is better. CIBIL says 79% of loans are sanctioned to people scoring above 750, but each lender sets its own cut-off." },
      { q: "Can I get my credit report free?", a: "Yes. Under RBI's 2025 directions, each credit bureau must give you one free full credit report, including your score, once every calendar year." },
      { q: "How quickly does a payment show in my score?", a: "Since 1 July 2026, lenders must report credit information to bureaus every week, as on the 7th, 14th, 21st and 28th of each month plus a month-end file, so changes appear faster than under the earlier fortnightly and monthly cycles." },
      { q: "What if a wrong entry is not corrected?", a: "Complaints must be resolved within 30 days. If not, you are entitled to ₹100 for every calendar day of delay, credited to your bank account within five working days of resolution." },
      { q: "What does NA or NH mean?", a: "It means there is no credit history to score, usually because you have never had a loan or credit card." },
    ] },

    { kind: "sources", items: [
      { title: "RBI: Master Direction, Reserve Bank of India (Credit Information Reporting) Directions, 2025 (6 Jan 2025)", url: "https://rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12764", note: "Free full credit report, alerts, 30-day timeline and ₹100/day compensation" },
      { title: "RBI press release: Amendment Directions to Credit Information Reporting Directions, 2025 (4 December 2025)", url: "https://rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=61742", note: "Weekly reporting from 1 July 2026" },
      { title: "TransUnion CIBIL: All you need to know about your CIBIL score", url: "https://www.cibil.com/blog/all-you-need-to-know-about-cibil-score", note: "300–900 range, four key factors, 79% of loans above 750" },
      { title: "Axis Bank: CIBIL score ranges", url: "https://www.axis.bank.in/blogs/credit-score/cibil-score-ranges", note: "NA/NH means no credit history" },
      { title: "RBI: Draft directions listing credit information companies registered with RBI", url: "https://www.rbi.org.in/SCRIPTs/BS_ViewREwiseDraftDirections.aspx?id=206" },
    ] },
  ],
};
