import type { Article } from "./types";

export const rbiRetailDirectGovernmentBondsTBills: Article = {
  slug: "rbi-retail-direct-government-bonds-t-bills",
  title: "RBI Retail Direct: How to Buy Government Bonds and T-Bills Yourself",
  titleTag: "RBI Retail Direct Explained: Buy T-Bills, G-Secs and SDLs Directly, ₹10,000 Minimum, No Fees",
  metaDescription:
    "How RBI Retail Direct works: who can open a Retail Direct Gilt account, what you can buy (T-bills, government bonds, state development loans), the ₹10,000 minimum, how primary auctions and the secondary market work, how T-bills are priced, tax and the risks.",
  excerpt:
    "Since November 2021, individuals can buy government securities directly from RBI, with no broker and no fees. Here's how a Retail Direct account works and what to know before you buy.",
  topic: "debentures-and-bonds",
  datePublished: "2026-12-28",
  dateModified: "2026-12-28",
  readMinutes: 6,
  image: {
    src: "https://images.unsplash.com/photo-1618044733300-9472054094ee",
    alt: "A financial newspaper with a chart",
    credit: "Markus Spiske",
    creditUrl: "https://unsplash.com/photos/financial-newspaper-with-stock-chart-XrIfY_4cK1w",
  },
  keywords: [
    "rbi retail direct",
    "how to buy government bonds india",
    "how to buy t bills online",
    "retail direct gilt account",
    "non competitive bidding g sec",
    "t bill sip rbi",
  ],
  verifyNote:
    "Plan sheet row 50 (28 Dec 2026). Launch Nov 2021; RDG account free; documents PAN, Indian savings bank account, email, mobile, KYC; products T-bills (up to 1 year), dated G-Secs (fixed/floating), SDLs, SGBs; primary auctions + NDS-OM secondary; semi-annual coupons; price risk if sold early (Business Standard). 91/182/364-day T-bills; minimum generally ₹10,000; no custodial/transaction fees; SIP in T-bills (Aug 2025) via NACH with auto-bidding; interest taxed at slab; secondary liquidity thin in odd lots (5paisa). Non-competitive bidding: allotment at weighted average price/yield of competitive bids; up to 5% of notified amount; minimum ₹10,000 and multiples (RBI FAQ, RBI scheme RBI/2021-22/124). Mobile app May 2024 (Business Standard). UCO Bank: minimum generally ₹10,000. T-bill pricing example illustrative (our arithmetic, not a current yield). NRI eligibility not stated - not claimed.",
  body: [
    { kind: "quote", text: "**In short:** **RBI Retail Direct**, launched in **November 2021**, lets individuals open a free **Retail Direct Gilt (RDG) account** with RBI and buy **Treasury bills, central government bonds and state government bonds** directly, with no broker and no fees. You bid in primary auctions at the **average price set by big investors**, or buy and sell in the secondary market. The minimum is generally **₹10,000**, and interest is taxed at your slab rate." },

    { kind: "h2", text: "What you can buy" },
    { kind: "table", headers: ["Security", "What it is", "Term"], rows: [
      ["Treasury bills (T-bills)", "Short-term central government borrowing, sold at a discount and repaid at face value", "91, 182 or 364 days"],
      ["Dated government securities (G-Secs)", "Central government bonds paying fixed or floating interest, usually every six months", "Several years, up to decades"],
      ["State Development Loans (SDLs)", "Bonds issued by state governments", "Several years"],
      ["Sovereign Gold Bonds", "Gold-linked government bonds, only when a new issue is open", "As per issue"],
    ] },

    { kind: "h2", text: "Who can open an account" },
    { kind: "ul", items: [
      "Individual investors with a **PAN**, a **savings bank account in India**, an **email address** and a **registered mobile number**, with KYC linked to the PAN and bank account.",
      "Opening is online, through the Retail Direct portal or mobile app (launched in May 2024), and costs nothing.",
      "There is no brokerage, custody or annual maintenance fee.",
    ] },

    { kind: "h2", text: "How buying works" },
    { kind: "h3", text: "Primary auctions" },
    { kind: "p", text: "The government sells new securities through auctions. Banks and large investors bid competitively; retail investors bid **non-competitively**, which means you name the amount and get the **weighted average price** of the accepted competitive bids. Up to 5% of each notified auction amount is set aside for non-competitive bids, and the minimum bid is ₹10,000 of face value, in multiples of ₹10,000." },
    { kind: "h3", text: "Secondary market" },
    { kind: "p", text: "You can also buy or sell existing securities on RBI's NDS-OM trading platform. Selling before maturity gives you whatever the market pays that day, and for small amounts there may be few buyers." },
    { kind: "h3", text: "T-bill SIPs" },
    { kind: "p", text: "Since August 2025, you can set up a **systematic investment in T-bills**: choose the tenor, amount and frequency (weekly, monthly or quarterly), and the portal auto-bids using a NACH mandate on your bank account." },

    { kind: "h2", text: "How a T-bill pays you" },
    { kind: "p", text: "A T-bill pays no interest. You buy it below face value and get the full face value at maturity; the difference is your return." },
    { kind: "formula", text: "Annualised yield ≈ (Face value − Price) ÷ Price × 365 ÷ Days to maturity" },
    { kind: "p", text: "**Example:** a 91-day T-bill with face value ₹100 bought at ₹98.60 pays ₹1.40 at maturity. That's (1.40 ÷ 98.60) × 365 ÷ 91, or about **5.7% a year**. Auction results with the actual price and yield are published by RBI after each weekly auction." },

    { kind: "h2", text: "Tax and risks" },
    { kind: "ul", items: [
      "**Tax:** interest on government securities, and the discount on T-bills, is taxed at your slab rate. There's no special tax benefit.",
      "**Price risk on long bonds:** if interest rates rise, the market price of existing bonds falls. Holding to maturity avoids this; selling early may mean a loss. See [why rates move bond prices](/learn/repo-rate-explained-rbi-hike-emi-fd).",
      "**Liquidity:** the secondary market for small, odd-lot amounts can be thin.",
      "**Credit risk:** central government securities carry the government's guarantee, which is why they pay less than corporate bonds. See [NCDs and debentures](/learn/ncds-debentures-explained) for the corporate side.",
    ] },

    { kind: "h2", text: "Retail Direct compared with alternatives" },
    { kind: "table", headers: ["Option", "Who issues", "Typical use"], rows: [
      ["T-bills via Retail Direct", "Central government", "Parking money for 3 to 12 months"],
     ["Bank fixed deposit", "Bank", "Fixed return, early withdrawal with penalty"],
      ["Gilt or liquid mutual fund", "Mutual fund holding government or money-market securities", "No minimum tenor; fund manages buying and selling"],
    ] },
    { kind: "p", text: "For deposits, see [FD interest and TDS](/learn/fixed-deposit-interest-tds-insurance); for funds, see [debt funds explained](/learn/debt-funds-explained-taxation)." },

    { kind: "faq", items: [
      { q: "What is RBI Retail Direct?", a: "A scheme launched in November 2021 that lets individuals open a free Retail Direct Gilt account with RBI and buy government securities directly, in primary auctions and the secondary market." },
      { q: "What is the minimum investment on RBI Retail Direct?", a: "Generally ₹10,000. Non-competitive bids in auctions are in multiples of ₹10,000 of face value." },
      { q: "Are there any charges?", a: "No. Opening the account and investing carry no brokerage, custody or maintenance fees." },
      { q: "How is interest on government bonds taxed?", a: "At your income tax slab rate. T-bill returns (the discount) are also taxable." },
    ] },

    { kind: "sources", items: [
      { title: "RBI: Scheme for non-competitive bidding facility (RBI/2021-22/124, 12 November 2021)", url: "https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12193", note: "Retail Direct launch; allotment at weighted average price" },
      { title: "RBI FAQ: Non-competitive bidding in dated securities and T-bills", url: "https://rbi.org.in/CommonPerson/english/scripts/FAQs.aspx?Id=23", note: "5% of notified amount; ₹10,000 minimum and multiples" },
      { title: "Business Standard: RBI Retail Direct explained", url: "https://www.business-standard.com/finance/personal-finance/rbi-retail-direct-explained-how-to-invest-in-government-bonds-online-125102200986_1.html", note: "Eligibility, documents, products, NDS-OM, no charges, price risk" },
      { title: "5paisa: What is RBI Retail Direct?", url: "https://www.5paisa.com/stock-market-guide/generic/what-is-rbi-retail-direct", note: "T-bill tenors, minimum, T-bill SIPs from August 2025, tax, liquidity" },
      { title: "Business Standard: RBI launches G-sec app under Retail Direct", url: "https://www.business-standard.com/finance/news/rbi-launches-g-sec-app-pravaah-portal-here-is-all-you-need-to-know-124052900662_1.html", note: "Mobile app, May 2024" },
      { title: "UCO Bank: RBI Retail Direct", url: "https://uco.bank.in/hi/rbi-retail-direct", note: "Products and ₹10,000 minimum" },
    ] },
  ],
};
