import type { Article } from "./types";

export const emergencyFundHowMuchWhere: Article = {
  slug: "emergency-fund-how-much-where",
  title: "Emergency Fund: How Much to Keep and Where to Keep It",
  titleTag: "Emergency Fund in India: How Much to Keep & Where (Savings, Liquid Funds, FDs)",
  metaDescription:
    "What an emergency fund is, how people size it (months of expenses), and how a savings account, liquid and overnight funds with instant redemption, and FDs compare on access, limits and safety.",
  excerpt:
    "An emergency fund is money set aside for a job loss, a medical bill or an urgent repair. Here's how people usually size it, and how a savings account, liquid funds and fixed deposits differ when you actually need the money in a hurry.",
  topic: "money-basics",
  datePublished: "2026-12-10",
  dateModified: "2026-12-10",
  readMinutes: 5,
  image: {
    src: "https://images.unsplash.com/photo-1656049471454-ff3c59812741",
    alt: "A piggy bank with coins and banknotes on a desk",
    credit: "Katie Harp",
    creditUrl: "https://unsplash.com/photos/a-piggy-bank-and-coins-Rel6bBC6AuA",
  },
  keywords: ["emergency fund", "how much emergency fund", "where to keep emergency fund", "liquid fund instant redemption limit", "emergency fund india", "contingency fund"],
  verifyNote:
    "SEBI investor education names the emergency fund (Bajaj AMC page citing SEBI Investor, Management of Income and Expenses). 3-6 months guideline: INDmoney (multiply monthly expenses by 3 to 6), Finnovate examples (6 months). Business Standard headline (Jun 2025): keep 2 months in savings, rest in liquid funds. IAF: lower of Rs 50,000 or 90% of latest value, per investor per scheme per day, liquid and overnight schemes only, online, resident individuals; SEBI Master Circular for MFs 27 Jun 2024 para 14.9 (PPFAS FAQ); not all schemes offer it (Value Research: Jio BlackRock Liquid Fund); normal liquid redemption T+1 (Tickertape, Finnovate). DICGC Rs 5 lakh: FD article. Worked example is arithmetic only: 40,000 x 6 = 2,40,000.",
  body: [
    { kind: "quote", text: "**In short:** an emergency fund is money kept aside for a sudden expense or a loss of income. Many guides size it at **3 to 6 months of your essential expenses**. Because it must be reachable quickly, it usually sits in a **savings account** and **liquid or overnight mutual funds**, not in shares or long fixed deposits. Instant redemption from a liquid fund is capped at **₹50,000 or 90% of your holding a day, whichever is lower**, so the first few days' money is best kept in the bank." },

    { kind: "h2", text: "What an emergency fund is for" },
    { kind: "p", text: "SEBI's investor-education material describes an emergency fund as a way to prepare for unexpected expenses and financial setbacks, such as a job loss, a hospital bill not fully covered by insurance, or an urgent home or vehicle repair. It is not an investment for returns: its job is to be there, in full, the day you need it, so you do not have to borrow at high rates or sell investments at a bad time." },

    { kind: "h2", text: "How much to keep" },
    { kind: "p", text: "There is no official rule. A common guideline is to add up your essential monthly expenses (rent or EMI, groceries, utilities, insurance premiums, school fees) and multiply by **3 to 6 months**. People with one income, irregular income or dependants often aim for the upper end." },
    { kind: "table", headers: ["Essential monthly expenses", "3 months", "6 months"], rows: [
      ["₹25,000", "₹75,000", "₹1,50,000"],
      ["₹40,000", "₹1,20,000", "₹2,40,000"],
      ["₹60,000", "₹1,80,000", "₹3,60,000"],
      ["₹1,00,000", "₹3,00,000", "₹6,00,000"],
    ] },
    { kind: "p", text: "**Tip:** count only expenses you cannot pause. Holidays and shopping can wait in an emergency; EMIs and school fees cannot." },

    { kind: "h2", text: "Where to keep it: the options compared" },
    { kind: "table", headers: ["Option", "How fast you can get money", "Limits and points to check"], rows: [
      ["Savings account", "Immediately, any day", "Lower interest; covered by DICGC deposit insurance up to ₹5 lakh per depositor per bank, together with your FDs there"],
      ["Liquid or overnight fund with instant redemption", "Within minutes, 24×7, up to the cap", "Lower of ₹50,000 or 90% of your holding per scheme per day; only some schemes offer it; online only"],
      ["Liquid fund, normal redemption", "Usually the next business day (T+1)", "No daily cap; returns move with short-term interest rates and are not guaranteed"],
      ["Fixed deposit", "On premature closure", "Banks pay a lower rate and may charge a penalty for breaking it early"],
    ] },
    { kind: "p", text: "The instant redemption cap is set by SEBI: the limit is ₹50,000 or 90% of the latest value of your investment in the scheme, whichever is lower, and it applies per investor, per scheme, per day. Anything above that follows normal redemption. Not every liquid fund offers the facility, so check the scheme before relying on it." },

    { kind: "h2", text: "A layered approach, with an example" },
    { kind: "p", text: "Because each option has a different speed, many planners split the fund into layers, so the money you need first is the easiest to reach." },
    { kind: "p", text: "**Illustration.** Essential expenses are ₹40,000 a month and the target is 6 months, or ₹2,40,000. One way to split it by speed of access: about **₹40,000** (one month) in the savings account for day-one needs; up to **₹50,000** in a liquid fund with instant redemption; and the remaining **₹1,50,000** in a liquid fund (next-day redemption) or short fixed deposits. This shows how access speeds fit together; it is not a recommendation for your situation." },
    { kind: "p", text: "Keep the fund separate from money meant for goals, and top it up after you use it. If your expenses rise, recalculate the target." },
    { kind: "p", text: "Related: [how FD interest, TDS and deposit insurance work](/learn/fixed-deposit-interest-tds-insurance) and [recurring deposits](/learn/recurring-deposit-interest-tax), a simple way to build the fund month by month." },
    { kind: "calc", calc: "rd-calculator", text: "See how a monthly RD could build your emergency fund" },

    { kind: "faq", items: [
      { q: "How many months of expenses should an emergency fund cover?", a: "A common guideline is 3 to 6 months of essential expenses. There is no official rule; single-income households and people with irregular income often aim for 6 months or more." },
      { q: "Is a liquid fund safe for an emergency fund?", a: "Liquid funds invest in very short-term debt and are generally low-risk, but returns are not guaranteed and they are not covered by deposit insurance. Keep the first few days' money in a savings account." },
      { q: "How much can I withdraw instantly from a liquid fund?", a: "Under SEBI's Instant Access Facility, the lower of ₹50,000 or 90% of your holding in that scheme, per day. Only some liquid and overnight schemes offer it." },
      { q: "Should I keep my emergency fund in an FD?", a: "An FD can hold part of it, but breaking it early usually means a lower rate and possibly a penalty. Short FDs or a mix with a savings account and liquid fund keep access quicker." },
    ] },

    { kind: "sources", items: [
      { title: "Bajaj Finserv AMC: Where to keep your emergency fund (citing SEBI investor education)", url: "https://www.bajajamc.com/knowledge-centre/where-to-keep-emergency-fund", note: "SEBI describes an emergency fund as preparation for unexpected expenses" },
      { title: "PPFAS Mutual Fund: Instant Access Facility FAQ", url: "https://amc.ppfas.com/instant_access_facility/", note: "₹50,000 or 90% limit, SEBI Master Circular for Mutual Funds (27 June 2024), point 14.9" },
      { title: "Value Research: Your liquid fund isn't as liquid as you think", url: "https://www.valueresearchonline.com/stories/227072/your-liquid-fund-isnt-as-liquid-as-you-think/", note: "Cap applies per investor, per scheme, per day; not all schemes offer it" },
      { title: "Tickertape: Emergency fund and instant redemption (March 2026)", url: "https://www.tickertape.in/blog/what-is-emergency-fund/", note: "Only liquid and overnight schemes; online; normal redemption T+1" },
      { title: "INDmoney: Emergency fund using liquid mutual funds", url: "https://www.indmoney.com/learn/mutual-funds/emergency-fund", note: "Multiply monthly expenses by 3 to 6 months" },
      { title: "Business Standard: Keep 2 months' expense in savings account, move rest to liquid funds", url: "https://www.business-standard.com/amp/finance/personal-finance/keep-2-months-expense-in-savings-account-move-rest-to-liquid-funds-125062000838_1.html" },
      { title: "DICGC: A guide to deposit insurance", url: "https://www.dicgc.org.in/node/120", note: "Up to ₹5 lakh per depositor per bank" },
    ] },
  ],
};
