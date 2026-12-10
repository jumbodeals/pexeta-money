import type { Article } from "./types";

export const howIposWorkUpiAsbaAllotmentListing: Article = {
  slug: "how-ipos-work-upi-asba-allotment-listing",
  title: "How IPOs Work: Applying Through UPI/ASBA, Allotment and Listing",
  titleTag: "How to Apply for an IPO in India: UPI, ASBA, Allotment & T+3 Listing (2026)",
  metaDescription:
    "How an IPO works in India: how ASBA blocks your money, the ₹5 lakh UPI limit and ₹2 lakh retail category, the 5 pm mandate cut-off, how lottery allotment works, and the T+3 listing timeline.",
  excerpt:
    "When you apply for an IPO, your money is only blocked, not paid. Here's how the ASBA and UPI process works, who counts as a retail investor, how shares are allotted when an issue is oversubscribed, and what happens each day until listing.",
  topic: "equity",
  datePublished: "2026-12-10",
  dateModified: "2026-12-10",
  readMinutes: 6,
  image: {
    src: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3",
    alt: "A stock market candlestick chart on a dark screen",
    credit: "Maxim Hopman",
    creditUrl: "https://unsplash.com/photos/stock-market-candlestick-chart-on-dark-screen-fiXLQXAhCfk",
  },
  keywords: ["how to apply for ipo", "ipo allotment process", "ipo upi limit", "asba ipo", "t+3 ipo listing", "ipo retail category 2 lakh"],
  verifyNote:
    "T+3 mandatory from 1 Dec 2023, SEBI circular 9 Aug 2023 (Union Bank of India page; IPOMarkets). UPI up to Rs 5 lakh per application for individuals, mandatory when applying through an intermediary, SEBI circular 5 Apr 2022 effective 1 May 2022 (CalcGuru; MoneynWealth). Retail up to Rs 2 lakh; above is non-institutional (Somesh Renganathan, Dec 2026; MoneynWealth). UPI mandate by 5 pm on closing day (MoneynWealth; Somesh Renganathan). Retail lottery: each valid application equal chance of one lot when oversubscribed (Anand Rathi). T+1 basis of allotment, T+2 refunds/unblocking and demat credit, T+3 listing (CalcGuru IPO pages, Dec 2026). SME minimum bid two lots (CalcGuru). Bidding window 3-10 working days (IPOMarkets). No tax rates stated; linked to the capital gains calculator instead.",
  body: [
    { kind: "quote", text: "**In short:** you apply for an IPO through **ASBA**: your bank **blocks** the bid amount instead of debiting it. Individuals applying through a broker app use a **UPI mandate**, allowed up to **₹5 lakh** per application; bids up to **₹2 lakh** fall in the **retail** category. Approve the mandate by **5 pm on the closing day**. If the retail portion is oversubscribed, allotment is by **lottery**, and winners usually get **one lot**. Shares list on the **third working day** after the issue closes (**T+3**)." },

    { kind: "h2", text: "How an IPO reaches you" },
    { kind: "ol", items: [
      "**Draft offer document (DRHP):** the company files it with SEBI, which reviews it and issues observations.",
      "**Red herring prospectus (RHP) and price band:** the company announces the price band, lot size and issue dates.",
      "**Bidding window:** the issue is open for bids for 3 to 10 working days.",
      "**Allotment, refunds and listing:** completed within three working days of the issue closing.",
    ] },

    { kind: "h2", text: "Applying: ASBA and UPI" },
    { kind: "p", text: "Every IPO application uses **ASBA** (Application Supported by Blocked Amount). Your bank blocks the bid amount in your account. Only the amount for shares actually allotted is debited, and the rest is released." },
    { kind: "table", headers: ["Route", "Who can use it", "Limit", "How it works"], rows: [
      ["UPI through a broker, depository participant or registrar", "Individual investors", "Up to ₹5 lakh per application", "A mandate request arrives in your UPI app; accepting it blocks the money"],
      ["Net-banking ASBA with your bank", "Any investor whose bank offers ASBA", "No UPI cap; category limits apply", "The bank blocks the amount when you submit"],
    ] },
    { kind: "p", text: "SEBI made UPI the payment mode for individuals applying up to ₹5 lakh through an intermediary from 1 May 2022. For a bigger application, use your bank's net-banking ASBA." },

    { kind: "h3", text: "Retail or not: the ₹2 lakh line" },
    { kind: "p", text: "A bid of up to **₹2 lakh** puts an individual in the **retail** category, which has its own reserved portion of the issue. Anything above ₹2 lakh is treated as a **non-institutional** bid, even though UPI still works up to ₹5 lakh." },

    { kind: "h3", text: "Deadlines" },
    { kind: "p", text: "Under the T+3 timetable, UPI mandates must be accepted by **5 pm on the issue's closing day**. Brokers often stop taking new bids earlier, so apply a day or two before the close." },

    { kind: "h2", text: "How allotment works" },
    { kind: "p", text: "If the retail portion is **not oversubscribed**, every valid retail bid gets the shares it asked for. If it **is oversubscribed**, a computerised lottery decides: every valid retail application has an equal chance of getting **exactly one lot**. That's why applying for many lots in the retail category rarely gets you more shares in a popular issue." },
    { kind: "p", text: "On the SME platform, the minimum bid is two lots, and bids must be in multiples of the lot." },

    { kind: "h2", text: "From close to listing: the T+3 timeline" },
    { kind: "p", text: "SEBI halved the listing time from six working days to three in a circular dated 9 August 2023; it has been mandatory for all issues since **1 December 2023**." },
    { kind: "table", headers: ["Day", "What happens"], rows: [
      ["T (closing day)", "Bidding closes; UPI mandates must be approved by 5 pm"],
      ["T+1", "Basis of allotment is finalised and approved by the exchange; the registrar's status page usually updates by the next morning"],
      ["T+2", "Money is unblocked for unallotted bids; shares are credited to demat accounts; listing application filed"],
      ["T+3", "Shares list on NSE and BSE and trading begins"],
    ] },
    { kind: "p", text: "You need a demat account to receive shares. See [what a demat account is and how it works](/learn/demat-account-explained). Gains on selling shares are taxed as capital gains; work out yours with the calculator below." },
    { kind: "calc", calc: "capital-gains-calculator", text: "Work out tax on selling shares with the capital gains calculator" },

    { kind: "faq", items: [
      { q: "Is money deducted when I apply for an IPO?", a: "No. Your bank blocks the amount. It is debited only for the shares allotted to you; the rest is released, usually by T+2." },
      { q: "What is the UPI limit for IPO applications?", a: "Individuals can use UPI for bids of up to ₹5 lakh per application. Above that, apply through your bank's net-banking ASBA." },
      { q: "Who is a retail investor in an IPO?", a: "An individual bidding for up to ₹2 lakh. Bids above ₹2 lakh fall in the non-institutional category." },
      { q: "Why did I not get any shares?", a: "When the retail portion is oversubscribed, allotment is by lottery and each valid application has an equal chance of one lot, so many applicants get none." },
      { q: "When do IPO shares list?", a: "On the third working day after the issue closes (T+3), mandatory since 1 December 2023." },
    ] },

    { kind: "sources", items: [
      { title: "Union Bank of India: New SEBI guidelines (ASBA, UPI limit, T+3 listing)", url: "https://www.unionbankofindia.bank.in/en/details/new-sebi-guidlines", note: "T+3 mandatory from 1 Dec 2023; SEBI circular dated 9 Aug 2023; UPI up to ₹5 lakh" },
      { title: "IPOMarkets: IPO timeline from T-day to listing (2026)", url: "https://ipomarkets.com/learn/ipo-timeline-t-day-to-listing", note: "Bidding window 3–10 working days; UPI for individuals up to ₹5 lakh" },
      { title: "CalcGuru: How to apply for an IPO in India (2026)", url: "https://calcguru.in/how-to-apply-for-an-ipo/", note: "SEBI circular of 5 April 2022: UPI mandatory up to ₹5 lakh through intermediaries" },
      { title: "MoneynWealth: How to apply for an IPO via UPI and check allotment (2026)", url: "https://www.moneynwealth.in/insights/how-to-apply-ipo-upi-asba-allotment", note: "5 pm mandate cut-off; ₹2 lakh retail limit" },
      { title: "Somesh Renganathan: How to apply for an IPO with ASBA and UPI (December 2026)", url: "https://www.someshrenganathan.com/2026/12/How-to-Apply-for-an-IPO.html", note: "Above ₹2 lakh is non-institutional" },
      { title: "Anand Rathi: SEBI IPO application guidelines", url: "https://anandrathi.com/ar-finshala/ipo/sebi-ipo-application-guidelines", note: "Retail lottery: equal chance of one lot" },
      { title: "CalcGuru: Shree Balajee Tapes and Packaging IPO (December 2026)", url: "https://calcguru.in/ipo/shree-balajee-tapes-and-packaging-limited/", note: "SME minimum bid of two lots" },
      { title: "CalcGuru: Swara Baby Products IPO timetable (December 2026)", url: "https://calcguru.in/ipo/swara-baby-products-limited/", note: "T+1 allotment, T+2 credit and unblocking, T+3 listing" },
    ] },
  ],
};
