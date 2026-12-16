import type { Article } from "./types";

export const howTheStockMarketWorksIndia: Article = {
  slug: "how-the-stock-market-works-india",
  title: "How the Stock Market Works in India: Exchanges, Brokers, Depositories and T+1 Settlement",
  titleTag: "How the Stock Market Works in India: NSE, BSE, SEBI, Demat and T+1 Explained",
  metaDescription:
    "A plain guide to the Indian stock market: primary vs secondary markets, who does what (SEBI, NSE and BSE, brokers, clearing corporations, NSDL and CDSL), what happens when you buy a share, trading hours, and how settlement went from weekly to T+1.",
  excerpt:
    "When you tap Buy on a trading app, a chain of regulated institutions makes sure you get the shares and the seller gets the money. Here is who they are, what happens step by step, when the market is open, and how settlement got down to one day.",
  topic: "equity",
  datePublished: "2026-12-16",
  dateModified: "2026-12-16",
  readMinutes: 6,
  image: {
    src: "https://images.unsplash.com/photo-1735933109387-d93b7b7d1f22",
    alt: "A statue of a man standing next to a bull",
    credit: "Rushikesh Patil",
    creditUrl: "https://unsplash.com/photos/iWatEKr7gsc",
  },
  keywords: [
    "how stock market works in india",
    "primary vs secondary market",
    "nse bse sebi role",
    "t+1 settlement india",
    "stock market timings india",
  ],
  verifyNote:
    "SEBI regulator, formed under SEBI Act 1992, registers participants (ClearTax). Primary market = shares issued first time via IPO; secondary = traded on exchange (HDFC Bank, share.market). Main exchanges NSE and BSE, electronic trading (HDFC Bank). Participants registered with SEBI: exchanges, depositories, DPs, brokers, RTAs, clearing corporations (ICICI Direct). Investors can't trade directly on exchanges without brokers (ICICI Direct; INDmoney). Electronic order matching (ClearTax); price-time priority (share.market). Clearing corporation is counterparty to both sides and guarantees trades; NSE Clearing, ICCL, MCCIL (ClearTax). NSE Clearing wholly owned subsidiary of NSE (ICICI Direct). Depositories NSDL and CDSL hold shares electronically; access via DP (Zerodha Varsity). Needs PAN, bank account, demat and trading account (share.market). Timings: pre-open 9:00-9:15, normal 9:15-3:30 Mon-Fri (NSE pre-open page; Upstox; BSE). T+1: phased from Feb 2022, fully from 27 Jan 2023 (NSE circular CMTR54992; Zee Biz quoting NSE; ION Group). History: weekly settlement till 2001 (Business Today 25 Jan 2023); T+3 rolling after 2001 (5paisa); T+2 from 1 Apr 2003 (Inc42); SEBI allowed T+1 from 1 Jan 2022 via 7 Sep 2021 decision (Sakshi Post); T+0 beta optional from March 2024 (Business Standard). Not investment advice.",
  body: [
    { kind: "quote", text: "**In short:** Companies first sell shares to the public in the **primary market** (an IPO). After that, investors trade them with each other in the **secondary market** on **NSE** and **BSE**. You place orders through a **SEBI-registered broker**, the exchange matches buyers and sellers electronically, a **clearing corporation** guarantees the trade, and the **depository** (NSDL or CDSL) moves the shares into your demat account. Trades settle the **next working day (T+1)**. Normal trading runs **9:15 am to 3:30 pm**, Monday to Friday." },

    { kind: "h2", text: "Primary market and secondary market" },
    { kind: "p", text: "A company raises money by issuing new shares to the public for the first time, through an **initial public offering (IPO)**. That is the primary market, and the money goes to the company. Once the shares are listed, investors buy and sell them among themselves on a stock exchange. That is the secondary market, and the money goes from one investor to another, not to the company. Our [IPO guide](/learn/how-ipos-work-upi-asba-allotment-listing) explains the primary market in detail." },

    { kind: "h2", text: "Who does what" },
    { kind: "table", headers: ["Institution", "Role"], rows: [
      ["SEBI (Securities and Exchange Board of India)", "The regulator, set up under the SEBI Act, 1992. Every exchange, broker and depository must be registered with it"],
      ["Stock exchanges (NSE and BSE)", "Run the electronic system that matches buy and sell orders"],
      ["Stockbroker", "Sends your orders to the exchange. You can't trade on an exchange directly without one"],
      ["Clearing corporation (such as NSE Clearing)", "Stands between buyer and seller and guarantees that each trade is completed"],
      ["Depositories (NSDL and CDSL)", "Hold your shares electronically, like a bank holds money"],
      ["Depository participant (DP)", "Your bank or broker, which opens and runs your demat account with a depository"],
    ] },

    { kind: "h2", text: "What happens when you buy a share" },
    { kind: "ol", items: [
      "**You place an order** on your broker's app or website: the share, the quantity and a price (or \"market\" to take the best available price).",
      "**The broker sends it to the exchange.** The exchange's system matches buy and sell orders electronically, by best price first and then by time.",
      "**The clearing corporation steps in.** It acts as the buyer to every seller and the seller to every buyer, so you're not exposed if the other side fails to pay or deliver.",
      "**Settlement on T+1.** On the next working day, the seller's shares are moved to your demat account through the depository, and your money goes to the seller.",
    ] },
    { kind: "p", text: "To start, you need a PAN, a bank account, a **demat account** to hold shares and a **trading account** with a broker. Our [demat account guide](/learn/demat-account-explained) explains how they fit together." },

    { kind: "h2", text: "When the market is open" },
    { kind: "table", headers: ["Session", "Time (IST), Monday to Friday", "What happens"], rows: [
      ["Pre-open", "9:00 am to 9:15 am", "Orders are collected and matched to find each share's opening price"],
      ["Normal trading", "9:15 am to 3:30 pm", "Continuous buying and selling"],
    ] },
    { kind: "p", text: "The market is closed on weekends and exchange holidays, which NSE and BSE publish each year." },

    { kind: "h2", text: "What moves share prices" },
    { kind: "p", text: "In the secondary market, a share's price moves with demand and supply: when more investors want to buy at a price than sell, the price rises, and the other way round. Many things affect that demand, including flows of money from large investors. Our primer on [why foreign investors are selling Indian shares](/learn/foreign-investors-selling-indian-shares-sip) shows how big institutional flows move the market." },

    { kind: "h2", text: "How settlement got faster" },
    { kind: "ul", items: [
      "**Until 2001:** settlement was weekly.",
      "**2001 to 2003:** SEBI moved to rolling settlement on T+3, and then to **T+2** from 1 April 2003.",
      "**2021 to 2023:** SEBI allowed exchanges to offer T+1 from January 2022. Stocks moved in batches, smallest first, and all equity trades were on **T+1 from 27 January 2023**.",
      "**March 2024:** SEBI introduced an optional **T+0** (same-day) settlement for a limited set of shares, as a beta.",
    ] },

    { kind: "h2", text: "What it means for you" },
    { kind: "ul", items: [
      "**Use a SEBI-registered broker.** You can check registration on SEBI's website.",
      "**Your shares sit with NSDL or CDSL**, not with the broker. You can see your holdings in the depository's own statements.",
      "**You get shares, and sale proceeds, the next working day.**",
      "**Gains are taxed** when you sell. See our [capital gains tax guide](/learn/capital-gains-tax-shares-mutual-funds).",
    ] },

    { kind: "faq", items: [
      { q: "What is the difference between NSE and BSE?", a: "They are India's two main stock exchanges. Both run electronic trading on the same hours, and your broker sends your order to one of them." },
      { q: "What does T+1 settlement mean?", a: "Your trade is settled one working day after the trade day: shares reach the buyer's demat account and money reaches the seller. India moved all equity trades to T+1 on 27 January 2023." },
      { q: "Can I buy shares without a broker?", a: "No. Exchanges accept orders only from registered brokers. You need a trading account with a broker and a demat account with a depository participant." },
      { q: "What are the stock market timings in India?", a: "Pre-open runs from 9:00 am to 9:15 am and normal trading from 9:15 am to 3:30 pm, Monday to Friday, except exchange holidays." },
    ] },

    { kind: "sources", items: [
      { title: "ClearTax: How the stock market works", url: "https://cleartax.in/s/how-stock-market-works", note: "Order matching; clearing corporations as counterparty" },
      { title: "ClearTax: Stock market explained", url: "https://cleartax.in/s/stock-market-explained", note: "SEBI under the SEBI Act, 1992" },
      { title: "HDFC Bank: What is the stock market", url: "https://hdfcbank.com/personal/resources/learning-centre/invest/what-is-stock-market", note: "Primary and secondary markets; NSE and BSE" },
      { title: "ICICI Direct: Stock market basics", url: "https://icicidirect.com/ilearn/stocks/courses/chapter-3-stock-market-basics", note: "Participants; brokers; NSE Clearing" },
      { title: "Zerodha Varsity: Regulators and market participants", url: "https://zerodha.com/varsity/chapter/regulators", note: "Depositories and depository participants" },
      { title: "share.market: How the share market works", url: "https://www.share.market/buzz/learn/how-share-market-works/", note: "Price-time priority; what you need to start" },
      { title: "NSE: Pre-open session", url: "https://www.nseindia.com/static/products-services/equity-market-pre-open", note: "9:00 am to 9:15 am" },
      { title: "Upstox: Stock market timings", url: "https://upstox.com/learning-center/share-market/what-time-does-the-stock-market-open-and-close-in-india/article-2007/", note: "9:15 am to 3:30 pm, Monday to Friday" },
      { title: "NSE circular: Transition to T+1 (CMTR54992)", url: "https://nsearchives.nseindia.com/content/circulars/CMTR54992.pdf", note: "All remaining securities on T+1 from 27 January 2023" },
      { title: "5paisa: India shifts to T+1", url: "https://www.5paisa.com/news/india-shifts-to-t1-on-27th-january-what-it-means", note: "T+3 after 2001; phased move" },
      { title: "Inc42: T+1 settlement explained", url: "https://inc42.com/buzz/explained-t1-settlement-cycle-that-comes-into-effect-from-january-27", note: "T+2 from 1 April 2003" },
      { title: "Business Today: Markets shift to T+1 (25 January 2023)", url: "https://www.businesstoday.in/markets/story/markets-to-shift-to-t1-settlement-from-january-27-heres-all-you-need-to-know-367472-2023-01-25", note: "Weekly settlement until 2001" },
      { title: "Business Standard: SEBI introduces T+0 beta", url: "https://www.business-standard.com/markets/capital-market-news/sebi-introduces-beta-version-of-t-0-rolling-settlement-cycle-on-optional-basis-124032100799_1.html", note: "Optional T+0, March 2024" },
    ] },
  ],
};
