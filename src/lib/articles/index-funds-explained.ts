import type { Article } from "./types";

export const indexFundsExplained: Article = {
  slug: "index-funds-explained",
  title: "Index Funds Explained: How They Work, Costs, Tracking Error and Tax",
  titleTag: "Index Funds Explained (2026): Costs, Tracking Error, Tax & SIP",
  metaDescription:
    "How index funds work in India: the SEBI rule that 95% of assets must sit in the index, the 0.9% cap on the base expense ratio, tracking error and tracking difference, index fund vs ETF, and how gains are taxed.",
  excerpt:
    "An index fund buys the stocks of an index, such as the Nifty 50, in the same weights, instead of a fund manager picking stocks. Here's what SEBI requires of them, what they cost, how to compare two funds on the same index, and how they're taxed.",
  topic: "mutual-funds",
  datePublished: "2026-12-08",
  dateModified: "2026-12-08",
  readMinutes: 6,
  image: {
    src: "https://images.unsplash.com/photo-1591696205602-2f950c417cb9",
    alt: "A stock market chart on a laptop screen",
    credit: "Markus Winkler",
    creditUrl: "https://unsplash.com/photos/IrRbSND5EUc",
  },
  keywords: ["index funds explained", "what is an index fund", "index fund expense ratio", "tracking error index fund", "index fund vs etf", "index fund tax india"],
  verifyNote:
    "95% of total assets in index securities: SEBI categorisation circular SEBI/HO/IMD/DF3/CIR/P/2017/114 dated 6 Oct 2017 (as summarised by Oquilia). Tracking error max 2% for equity ETFs/index funds, daily disclosure of 1-yr rolling TE, monthly tracking difference: SEBI passive funds circular 23 May 2022 (Moneylife 24 May 2022). Index needs at least 10 stocks, top 3 max 65%: SEBI Jan 2019 norms (Business Standard). BER cap for index funds and ETFs cut from 1% (TER) to 0.9% (BER), new MF Regulations 2026 effective 1 Apr 2026: Business Standard 18 Dec 2025 and 16 Jan 2026. Index funds taxed as equity-oriented (Upstox); STCG 20%, LTCG 12.5% above Rs 1.25 lakh after 12 months, from 23 Jul 2024 (ClearTax, Finnovate). Passive AUM 16.4% of industry (Rs 10.95 lakh cr of 66.7 lakh cr) from SEBI board paper Oct 2024 - not used in text as it is dated. No fund names or return figures used.",
  body: [
    { kind: "quote", text: "**In short:** an **index fund** is a mutual fund that copies a market index, such as the Nifty 50 or the Sensex, by holding the same stocks in the same proportions. SEBI requires it to keep **at least 95% of its assets** in the index's securities. Its yearly fee (the base expense ratio) is capped at **0.9%**. For equity index funds, gains are taxed like other equity funds." },

    { kind: "h2", text: "How an index fund works" },
    { kind: "p", text: "In an actively managed fund, a fund manager chooses which stocks to buy and when. An index fund doesn't. It buys every stock in its chosen index in the same weights as the index, and changes the portfolio only when the index itself changes. That's why index funds are called **passive** funds." },
    { kind: "p", text: "So an index fund's return is meant to be the **index's return, minus costs**. It isn't trying to beat the index, and it shouldn't fall far behind it either. How far it falls behind is what the next two sections are about." },

    { kind: "h2", text: "What SEBI requires of index funds" },
    { kind: "table", headers: ["Rule", "What it means"], rows: [
      ["At least 95% in the index", "An index fund or ETF must invest a minimum of 95% of its total assets in the securities of the index it tracks (SEBI, October 2017)"],
      ["Diversified index", "An equity index tracked by a fund must have at least 10 stocks, and the top three can't add up to more than 65% of it"],
      ["Tracking error limit", "For equity index funds and ETFs, tracking error can't exceed 2%"],
      ["Disclosure", "Tracking error is disclosed daily, based on one year of rolling data, and tracking difference monthly"],
      ["Cost cap", "Base expense ratio capped at 0.9% of daily net assets from 1 April 2026 (it was 1%)"],
    ] },

    { kind: "h2", text: "Costs: the expense ratio" },
    { kind: "p", text: "Under SEBI's Mutual Funds Regulations, 2026, which took effect on **1 April 2026**, a fund's management fee is shown as the **base expense ratio (BER)**. Statutory levies such as GST and stamp duty, and brokerage, are shown separately. For index funds and ETFs, the BER cap was cut from **1% to 0.9%**." },
    { kind: "p", text: "The cap is a ceiling, not the price. Funds tracking the same index can charge different amounts, and the **direct plan** of a fund costs less than the regular plan because no distributor commission is paid. See [direct vs regular plans](/learn/direct-vs-regular-mutual-fund-plans)." },

    { kind: "h2", text: "Tracking error and tracking difference" },
    { kind: "p", text: "These two numbers tell you how closely a fund follows its index. They are the best way to compare two index funds that track the **same** index." },
    { kind: "ul", items: [
      "**Tracking difference:** the gap between the index's return and the fund's return over a period. It is usually negative, because the fund pays costs and the index doesn't.",
      "**Tracking error:** how much that gap **varies** from day to day. SEBI defines it as the annualised standard deviation of the difference in daily returns between the index and the fund's NAV, over one year of rolling data.",
    ] },
    { kind: "p", text: "A fund with a **smaller tracking difference** has kept more of the index's return for you, and a **lower tracking error** means it has followed the index more steadily. Both are published on the fund house's website and in its monthly factsheet." },

    { kind: "h2", text: "Index fund or ETF?" },
    { kind: "table", headers: ["", "Index fund", "Exchange traded fund (ETF)"], rows: [
      ["How you buy", "From the fund house or an app, at the day's NAV", "On the stock exchange, at the market price during trading hours"],
      ["Demat account", "Not needed", "Needed (see [demat accounts](/learn/demat-account-explained))"],
      ["SEBI rules", "95% in the index; tracking error and cost caps apply", "Same"],
    ] },

    { kind: "h2", text: "Investing through a SIP" },
    { kind: "p", text: "Index funds can be bought through a **SIP**, a fixed amount every month. Each instalment buys units at that day's NAV. See [what a SIP is and how it works](/learn/what-is-sip-how-it-works)." },
    { kind: "calc", calc: "sip-calculator", text: "See what a monthly SIP could grow to at a rate you choose with the SIP calculator" },
    { kind: "p", text: "A calculator shows arithmetic at an assumed rate. An index fund's actual return follows the market and isn't fixed." },

    { kind: "h2", text: "Tax" },
    { kind: "p", text: "An equity index fund, such as a Nifty 50 or Sensex fund, is taxed as an **equity-oriented** fund. Since 23 July 2024:" },
    { kind: "table", headers: ["Held for", "Tax on gains"], rows: [
      ["12 months or less", "Short-term capital gains: 20%"],
      ["More than 12 months", "Long-term capital gains: 12.5% on gains above ₹1.25 lakh a financial year (combined across equity shares and equity funds)"],
    ] },
    { kind: "p", text: "Cess and any surcharge apply on top. Index funds that track debt, gold or international indices are taxed differently." },

    { kind: "faq", items: [
      { q: "What is an index fund?", a: "A mutual fund that copies a market index by holding the same securities in the same proportions. SEBI requires at least 95% of its assets to be in the index's securities." },
      { q: "What is the maximum expense ratio of an index fund?", a: "From 1 April 2026, the base expense ratio of index funds and ETFs is capped at 0.9% of daily net assets. Statutory levies and brokerage are shown separately." },
      { q: "How do I compare two index funds on the same index?", a: "Compare their expense ratios (direct plan to direct plan), tracking difference and tracking error. Both are published monthly or daily by the fund house." },
      { q: "Is an index fund the same as an ETF?", a: "Both track an index under the same SEBI rules. You buy an index fund from the fund house at NAV without a demat account; an ETF trades on the stock exchange and needs a demat account." },
      { q: "How are index funds taxed?", a: "Equity index funds are taxed like equity funds: 20% on gains within 12 months, and 12.5% on long-term gains above ₹1.25 lakh a year." },
    ] },

    { kind: "sources", items: [
      { title: "Oquilia: SEBI's 95% rule for index funds (categorisation circular, 6 October 2017)", url: "https://www.oquilia.com/news/sebi-index-fund-95-percent-rule", note: "Index funds and ETFs must invest at least 95% of total assets in the securities of the index" },
      { title: "Moneylife: SEBI says tracking error of equity ETFs and index funds cannot exceed 2% (24 May 2022)", url: "https://moneylife.in/article/sebi-tracking-error-of-equity-etfs-and-index-funds-cannot-exceed-2-percentage/67279.html", note: "Definition of tracking error; daily disclosure; monthly tracking difference" },
      { title: "Business Standard: SEBI announces portfolio concentration norms for ETFs and index funds", url: "https://www.business-standard.com/article/markets/sebi-announces-portfolio-concentration-norms-for-etfs-and-index-funds-119011001439_1.html", note: "At least 10 stocks; top three no more than 65%" },
      { title: "Business Standard: SEBI overhauls mutual fund expense rules (18 December 2025)", url: "https://www.business-standard.com/markets/capital-market-news/sebi-overhauls-mutual-fund-expense-rules-to-boost-transparency-125121800260_1.html", note: "BER cap for index funds and ETFs set at 0.9%, from 1%" },
      { title: "Business Standard: New MF rules from April 1 (16 January 2026)", url: "https://www.business-standard.com/markets/mutual-fund/new-mf-rules-from-april-1-sebi-allows-performance-linked-expense-charging-126011601076_1.html", note: "SEBI (Mutual Funds) Regulations, 2026 effective 1 April 2026" },
      { title: "Upstox: Mutual fund tax rules in 2026", url: "https://upstox.com/news/personal-finance/mutual-funds/mutual-fund-tax-rules-you-can-t-ignore-in-2026-how-your-equity-debt-and-hybrid-gains-are-taxed/article-193461/", note: "Index funds treated as equity-oriented for tax" },
      { title: "ClearTax: How different mutual funds are taxed", url: "https://cleartax.in/s/different-mutual-funds-taxed", note: "Equity funds: 20% STCG, 12.5% LTCG above ₹1.25 lakh" },
      { title: "Finnovate: Mutual fund taxation after July 2024", url: "https://www.finnovate.in/learn/blog/mutual-fund-taxation-india-fy-2025-26", note: "Rates effective 23 July 2024" },
    ] },
  ],
};
