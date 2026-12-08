import type { Article } from "./types";

export const healthInsuranceBasics: Article = {
  slug: "health-insurance-basics",
  title: "Health Insurance Basics: Sum Insured, Waiting Periods, Co-pay and Room-Rent Limits",
  titleTag: "Health Insurance Explained: Waiting Periods, Co-pay, Room Rent Limit (2026)",
  metaDescription:
    "How an Indian health insurance policy works: sum insured and family floaters, the 3-year cap on waiting periods, the 5-year moratorium, co-payment, and how a room-rent limit can cut your whole claim, with a worked example.",
  excerpt:
    "Most claim disputes come from four lines in the policy: waiting periods, co-pay, room-rent limits and sub-limits. Here's what each means and what IRDAI's rules say.",
  topic: "insurance",
  datePublished: "2026-12-05",
  dateModified: "2026-12-05",
  readMinutes: 7,
  image: {
    src: "https://images.unsplash.com/photo-1666887359800-60e37f543dbd",
    alt: "A person in a white coat with a stethoscope",
    credit: "Nappy",
    creditUrl: "https://unsplash.com/photos/ty86ci2_iCc",
  },
  keywords: ["health insurance basics", "room rent limit proportionate deduction", "co-payment health insurance", "pre-existing disease waiting period 3 years", "moratorium period 5 years", "family floater sum insured"],
  verifyNote:
    "Maximum waiting period 36 months (PED and specific), floater definition: IRDAI Health Dept FAQ. PED 4 to 3 years, specific disease 4 to 3, moratorium 8 to 5, policies for all ages, from 1 Apr 2024 under IRDAI (Insurance Products) Regulations 2024 / Master Circular 29 May 2024: Policybazaar, ICICI Lombard, HDFC ERGO, Angel One. Cashless decision within 3 hours: Outlook Money quoting the IRDAI instruction. Claims not rejected solely for late intimation/missing paperwork: Ditto (2024 Master Circular). Proportionate deduction excludes pharmacy, consumables, implants, diagnostics and ICU under 2024 circular: Outlook Money; Zurich Kotak notes the change. Co-pay worked example (20% of Rs 4 lakh): Outlook Money. Room-rent and co-pay apply separately: ManipalCigna. Worked example computed by hand: Rs 5,000 limit vs Rs 10,000 room, 5 days, Rs 1,00,000 associated, Rs 80,000 excluded items.",
  body: [
    { kind: "quote", text: "**In short:** a health policy pays hospital bills up to its **sum insured**, but four clauses decide how much of a bill is actually paid: **waiting periods** (now capped at 3 years), **co-payment** (the share you always pay), **room-rent limits** (which can cut related charges too) and **sub-limits** on named treatments. Read these four lines in your policy schedule before you buy or renew." },

    { kind: "h2", text: "Sum insured and family floaters" },
    { kind: "p", text: "The **sum insured** is the most the insurer will pay in a policy year. In a **family floater**, all members share one sum insured, which any or all of them can use. A large claim by one member reduces what is left for the others that year." },

    { kind: "h2", text: "Waiting periods and the moratorium" },
    { kind: "p", text: "A **waiting period** is the time after you buy a policy during which certain conditions or treatments are not covered. Under IRDAI's rules from 1 April 2024:" },
    { kind: "table", headers: ["Clause", "What it means", "Limit now"], rows: [
      ["Pre-existing disease (PED) waiting period", "Conditions you had before buying, such as diabetes or hypertension, are covered only after this period", "Maximum 3 years (earlier 4)"],
      ["Specific disease or treatment waiting period", "Named treatments, such as joint replacement, are covered only after this period (accidents excepted)", "Maximum 3 years (earlier 4)"],
      ["Moratorium period", "After this many years of continuous cover, the insurer cannot reject a claim for non-disclosure or misrepresentation, except proven fraud", "5 years (earlier 8)"],
    ] },
    { kind: "p", text: "Declare every existing condition honestly when you apply. Non-disclosure is the main ground on which claims can be rejected before the moratorium ends." },

    { kind: "h2", text: "Co-payment" },
    { kind: "p", text: "A **co-payment** is a fixed percentage of every approved claim that you pay yourself. With a 20% co-pay, on an approved claim of ₹4 lakh the insurer pays ₹3.2 lakh and you pay ₹80,000. Co-pay usually lowers the premium, but it applies to every claim." },

    { kind: "h2", text: "Room-rent limits: the clause that cuts the whole bill" },
    { kind: "p", text: "Many policies cap the room rent they will pay per day. If you choose a costlier room, the insurer can make a **proportionate deduction**: it pays the room-linked medical charges in the same ratio as the room rent it allows. IRDAI's 2024 Master Circular limits this deduction to room-linked charges; **pharmacy, consumables, implants, diagnostics and ICU charges** are kept outside it." },
    { kind: "p", text: "**Worked example** (illustration): room-rent limit ₹5,000 a day; you choose a ₹10,000 room for 5 days." },
    { kind: "table", headers: ["Part of the bill", "Bill (₹)", "Insurer pays (₹)", "Why"], rows: [
      ["Room rent", "50,000", "25,000", "Limit of ₹5,000 × 5 days"],
      ["Room-linked charges (surgeon, doctor, nursing)", "1,00,000", "50,000", "Paid at 5,000 ÷ 10,000 = 50%"],
      ["Medicines, implants, tests", "80,000", "80,000", "Outside proportionate deduction"],
      ["Total", "2,30,000", "1,55,000", "You pay ₹75,000"],
    ] },
    { kind: "p", text: "A co-payment, if your policy has one, then applies separately to the approved amount. Picking a room within your limit, or a policy without a room-rent cap, avoids this deduction." },

    { kind: "h2", text: "Claims: cashless and reimbursement" },
    { kind: "ul", items: [
      "**Cashless:** at a network hospital, the insurer settles the bill directly. IRDAI has instructed insurers to decide on cashless claims within **three hours**.",
      "**Reimbursement:** you pay the hospital and claim the money back with bills and reports.",
      "Under the 2024 Master Circular, a claim that is otherwise payable cannot be rejected only because of late intimation or a missing document.",
    ] },

    { kind: "h2", text: "Checklist before you buy or renew" },
    { kind: "ol", items: [
      "**Sum insured** that fits hospital costs in your city, and whether it is a floater.",
      "**Waiting periods** for pre-existing and specific diseases (3 years is the maximum).",
      "**Room-rent limit**: none, a single private room, or a rupee cap.",
      "**Co-payment** and **sub-limits** on named treatments.",
      "**Network hospitals** near your home for cashless claims.",
    ] },

    { kind: "faq", items: [
      { q: "What is the maximum waiting period for pre-existing diseases?", a: "Three years. IRDAI's rules from 1 April 2024 cut the maximum from four years to three, and the same three-year cap applies to specific diseases and treatments." },
      { q: "What is the moratorium period in health insurance?", a: "After five years of continuous cover, the insurer cannot reject a claim on grounds of non-disclosure or misrepresentation, except in proven fraud. It was eight years earlier." },
      { q: "Does a costlier hospital room reduce my whole claim?", a: "If your policy has a room-rent limit with proportionate deduction, the insurer pays room-linked charges in the same ratio as the room rent it allows. Under IRDAI's 2024 circular, pharmacy, consumables, implants, diagnostics and ICU charges are not cut this way." },
      { q: "Is co-payment the same as a room-rent limit?", a: "No. Co-payment is a fixed share of every approved claim that you pay. A room-rent limit applies only when you choose a room costlier than the cap. Both can apply to the same claim." },
    ] },

    { kind: "sources", items: [
      { title: "IRDAI: Health Department FAQs", url: "https://irdai.gov.in/health-dept", note: "Waiting periods capped at 36 months; family floater definition" },
      { title: "ICICI Lombard: New IRDAI health insurance guidelines", url: "https://www.icicilombard.com/insurance-updates/detail/new-circular-of-irdai-eases-communication-concerns-for-policyholders", note: "PED and specific waiting periods 3 years; moratorium 8 to 5 years; policies for all ages" },
      { title: "HDFC ERGO: IRDAI rules for health insurance claim settlement", url: "https://www.hdfcergo.com/blogs/health-insurance/irdai-rules-for-health-insurance-claim-settlement" },
      { title: "Policybazaar: New IRDAI health insurance guidelines (effective 1 April 2024)", url: "https://www.policybazaar.com/health-insurance/individual-health-insurance/articles/irda-rules-to-standardize-health-insurance/" },
      { title: "Outlook Money: IRDAI's health insurance reforms (cashless claims within three hours)", url: "https://www.outlookmoney.com/amp/story/personal-finance/irdais-health-insurance-reforms-put-consumers-first-with-faster-claims-and-wider-access" },
      { title: "Outlook Money: The three lines in your health policy that decide how much you get paid", url: "https://www.outlookmoney.com/spotlight/financehub/the-three-lines-in-your-health-policy-that-decide-how-much-you-actually-get-paid", note: "Co-pay example; items outside proportionate deduction under the 2024 circular" },
      { title: "Ditto: IRDAI health insurance rules", url: "https://www.joinditto.in/articles/health-insurance/irdai-health-insurance/", note: "Claims not rejected solely for late intimation or missing documents" },
      { title: "ManipalCigna: Room rent capping in health insurance", url: "https://www.manipalcigna.com/hindi/blog/room-rent-capping-in-health-insurance", note: "Room-rent limit and co-pay apply separately" },
    ] },
  ],
};
