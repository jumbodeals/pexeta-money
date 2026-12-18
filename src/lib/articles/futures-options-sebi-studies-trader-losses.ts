import type { Article } from "./types";

export const futuresOptionsSebiStudiesTraderLosses: Article = {
  slug: "futures-options-sebi-studies-trader-losses",
  title: "Futures and Options Explained, and What SEBI's Studies Found About Trader Losses",
  titleTag: "What Are Futures & Options? SEBI Studies: 9 in 10 F&O Traders Lose",
  metaDescription:
    "What futures and options are, how lots, margin and expiry work, the rules SEBI brought in from November 2024, and what SEBI's studies found: 93% of individual F&O traders lost money in FY22-FY24, 91% in FY25 and 87.7% in FY26.",
  excerpt:
    "Futures and options let you bet on, or protect against, a price move without buying the shares. SEBI's own studies show that about nine in ten individual traders lose money in them. Here's how the contracts work and what the numbers say.",
  topic: "futures-and-options",
  datePublished: "2026-12-18",
  dateModified: "2026-12-18",
  readMinutes: 8,
  image: {
    src: "https://images.unsplash.com/photo-1649003515353-c58a239cf662",
    alt: "A financial candlestick chart showing market trends",
    credit: "Tötös Ádám",
    creditUrl: "https://unsplash.com/photos/financial-candlestick-chart-market-trends-3r8rcSy0Ffg",
  },
  keywords: [
    "what are futures and options",
    "f&o trading india",
    "sebi f&o study losses",
    "91% traders lose money f&o",
    "sebi index derivatives rules",
    "options buyers losses",
  ],
  verifyNote:
    "Plan-sheet article 18 Dec 2026 (row 31). SEBI circular SEBI/HO/MRD/TPD-1/P/CIR/2024/132 dated 1 Oct 2024 (sebi.gov.in): contract size Rs 15-20 lakh from 20 Nov 2024 (was Rs 5-10 lakh); one weekly expiry benchmark index per exchange from 20 Nov 2024 (NSE Nifty, BSE Sensex per Business Standard); upfront option premium and removal of calendar spread benefit on expiry day from 1 Feb 2025; extra ELM / tail risk on expiry day from 20 Nov 2024; intraday position limit monitoring from 1 Apr 2025 (ICRA; SCC Online; Business Standard). Studies: Sep 2024 FY22-FY24 93% of 1 crore+ traders lost, Rs 1.81 lakh crore, avg ~Rs 2 lakh, 7.2% profit, 1% profit > Rs 1 lakh (Outlook Business). Jul 2025 FY25 91%, Rs 1,05,603 cr vs Rs 74,812 cr FY24, +41% (Business Standard; NISM). Aug 2026 FY26 87.7%, Rs 91,685 cr vs Rs 1,11,788 cr FY25 in that study's sample, avg loss among loss-makers Rs 1.47 lakh vs avg profit Rs 1.22 lakh, options 92% of losses, 66% futures traders lost, costs ~Rs 24,800 cr (brokerage 44%, STT 27%, exchange 16%, GST 11%), under-30s 43% of traders, 23% of traders ~90% of losses, expiry-day share of index options turnover 70% FY25 -> 59% FY26 (Business Today 21 Aug 2026). FY22-FY26 cumulative Rs 3.85 lakh crore (INDmoney). Trader counts differ by sample: not stated. Options basics general knowledge; illustrative numbers labelled. No predictions, no trading advice.",
  body: [
    { kind: "quote", text: "**In short:** futures and options (**F&O**) are contracts whose value comes from a share or an index. They let you take a large position for a small upfront amount, which magnifies both gains and losses. SEBI's own studies found that **93%** of individual F&O traders lost money over FY22 to FY24, **91%** in FY25 and **87.7%** in FY26. Options buying caused most of the losses." },

    { kind: "h2", text: "What a derivative is" },
    { kind: "p", text: "A **derivative** is a contract whose price depends on something else, called the **underlying**: a share, or an index such as the Nifty 50 or Sensex. In India's stock market the two common derivatives are futures and options. They trade on NSE and BSE in fixed bundles called **lots**, and each contract has an **expiry date** after which it ends." },

    { kind: "h2", text: "Futures" },
    { kind: "p", text: "A **future** is an agreement to buy or sell the underlying at a set price on the expiry date. You don't pay the full value upfront; you put up a **margin**, a fraction of the contract's value, set by the exchange. Your gain or loss is settled every day as the price moves." },
    { kind: "p", text: "*An illustration (not real prices):* if a contract is worth ₹15 lakh and the margin is ₹1.5 lakh, a 2% fall in the underlying is a ₹30,000 loss, 20% of the money you put up." },

    { kind: "h2", text: "Options" },
    { kind: "table", headers: ["", "Call option", "Put option"], rows: [
      ["The buyer gets", "The right, not the obligation, to buy at a set price (the strike)", "The right, not the obligation, to sell at the strike"],
      ["The buyer pays", "A premium, upfront", "A premium, upfront"],
      ["The buyer gains if", "The price rises well above the strike before expiry", "The price falls well below the strike before expiry"],
      ["The buyer's maximum loss", "The premium paid", "The premium paid"],
      ["The seller (writer)", "Receives the premium, but can lose far more if the price moves against them", "Same"],
    ] },
    { kind: "p", text: "If the price doesn't move far enough before expiry, the option expires worthless and the buyer loses the whole premium." },

    { kind: "h2", text: "SEBI's rules for index derivatives" },
    { kind: "p", text: "In a circular dated **1 October 2024**, SEBI brought in six measures for index derivatives:" },
    { kind: "table", headers: ["Measure", "From"], rows: [
      ["Minimum contract size raised to ₹15–20 lakh (from ₹5–10 lakh)", "20 November 2024"],
      ["Each exchange may offer weekly expiry on only one benchmark index (NSE: Nifty 50; BSE: Sensex)", "20 November 2024"],
      ["Extra margin on short options on expiry day", "20 November 2024"],
      ["Option premium collected upfront from buyers", "1 February 2025"],
      ["No calendar-spread margin benefit on expiry day", "1 February 2025"],
      ["Intraday monitoring of position limits", "1 April 2025"],
    ] },

    { kind: "h2", text: "What SEBI's studies found" },
    { kind: "table", headers: ["SEBI study", "Period", "Traders who lost money", "Net losses of individual traders"], rows: [
      ["September 2024", "FY22 to FY24 (3 years)", "93%", "₹1.81 lakh crore in total; about ₹2 lakh per trader"],
      ["July 2025", "FY25", "91%", "₹1,05,603 crore (up 41% from ₹74,812 crore in FY24)"],
      ["August 2026", "FY26", "87.7%", "₹91,685 crore"],
    ] },
    { kind: "p", text: "Each study uses data from a set of large brokers, so the totals aren't directly comparable from one study to the next. The August 2026 study, for instance, puts FY25 losses at ₹1,11,788 crore in its own sample." },

    { kind: "h3", text: "More from the FY26 study" },
    { kind: "ul", items: [
      "**Options drove the losses:** options accounted for **92%** of individual traders' aggregate losses. 87.7% of options traders lost money, against about 66% of futures traders.",
      "**Losers lost more than winners won:** the average loss among loss-makers was **₹1.47 lakh**; the average profit among profit-makers was **₹1.22 lakh**.",
      "**Costs added up:** traders paid about **₹24,800 crore** in transaction costs: brokerage 44%, securities transaction tax 27%, exchange charges 16% and GST 11%.",
      "**Young and small traders:** traders under 30 were **43%** of all traders. About 23% of traders accounted for nearly 90% of losses.",
      "**Expiry-day trading fell but stayed high:** the share of index options turnover on expiry day fell from 70% in FY25 to 59% in FY26.",
    ] },
    { kind: "p", text: "In the September 2024 study, only **7.2%** of individual traders made a profit over three years, and only about **1%** made more than ₹1 lakh after costs." },

    { kind: "h2", text: "What it means for you" },
    { kind: "ul", items: [
      "**F&O is not investing.** Contracts expire within days or months; they are built for hedging and short-term trading.",
      "**Leverage cuts both ways.** A small move in the index can wipe out the margin you put up.",
      "**Buying options looks cheap but usually loses.** The premium is often small, which is why most retail traders buy options, and options were where most of the money was lost.",
      "**Count the costs.** Brokerage, STT, exchange charges and GST are paid on every trade, win or lose.",
    ] },

    { kind: "faq", items: [
      { q: "What is the difference between futures and options?", a: "A future is an obligation to buy or sell at a set price on expiry, with daily settlement of gains and losses. An option gives the buyer a right, not an obligation, in return for a premium paid upfront." },
      { q: "How many F&O traders lose money in India?", a: "SEBI's studies found that 93% of individual traders lost money over FY22 to FY24, 91% in FY25 and 87.7% in FY26." },
      { q: "How much did individual F&O traders lose in FY26?", a: "₹91,685 crore in net losses, according to SEBI's August 2026 study." },
      { q: "What is the minimum contract size for index F&O?", a: "₹15 lakh to ₹20 lakh, under SEBI's circular of 1 October 2024, effective 20 November 2024." },
      { q: "How many weekly expiries are allowed?", a: "Each exchange can offer weekly expiry contracts on only one benchmark index: Nifty 50 on NSE and Sensex on BSE." },
    ] },

    { kind: "p", text: "*This article explains how F&O works and what SEBI's studies found. It isn't trading advice.*" },

    { kind: "sources", items: [
      { title: "SEBI: Measures to strengthen equity index derivatives framework (circular, 1 October 2024)", url: "https://www.sebi.gov.in/legal/circulars/oct-2024/measures-to-strengthen-equity-index-derivatives-framework-for-increased-investor-protection-and-market-stability_87208.html", note: "The six measures" },
      { title: "ICRA: Note on SEBI's index derivative measures", url: "https://www.icra.in/Rating/DownloadResearchSpecialCommentReport?id=5964", note: "Effective dates for each measure" },
      { title: "Business Standard: New F&O rules from 21 November", url: "https://business-standard.com/markets/news/new-f-o-rule-to-come-into-effect-from-thursday-nov-21-here-s-what-changes-124112000292_1.html", note: "₹15–20 lakh contract value; NSE keeps Nifty, BSE keeps Sensex" },
      { title: "Outlook Business: Over 93% of retail F&O traders lost money in three years, says SEBI", url: "https://www.outlookbusiness.com/markets/fo-frenzy-over-93-retail-investors-lost-average-rs-2-lakh-in-three-years-says-sebi", note: "September 2024 study, FY22–FY24" },
      { title: "Business Standard: Net losses of individual traders in F&O widened in FY25, SEBI study", url: "https://www.business-standard.com/markets/news/net-losses-of-traders-in-fo-widens-in-fy25-sebi-study-125070701221_1.html", note: "July 2025 study, FY25" },
      { title: "NISM: Analysis of profit and loss of individual traders in equity F&O", url: "https://www.nism.ac.in/?p=40677", note: "91% of traders lost in FY25" },
      { title: "Business Today: 88% of individual traders lost money in FY26 (21 August 2026)", url: "https://www.businesstoday.in/markets/story/rs91685-cr-lost-88-of-individual-traders-lost-money-in-fy26-options-drove-92-of-losses-550474-2026-08-21", note: "August 2026 study, FY26 figures" },
      { title: "SEBI: Trading behaviour of individual traders in the equity derivatives segment, FY25–FY26 (August 2026)", url: "https://www.sebi.gov.in/sebi_data/attachdocs/aug-2026/1787233601328.pdf", note: "Most FY26 traders were options buyers" },
    ] },
  ],
};
