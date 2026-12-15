import type { Article } from "./types";

export const silverEtfAndSilverFundsIndia: Article = {
  slug: "silver-etf-and-silver-funds-india",
  title: "Silver ETFs and Silver Funds in India: How They Work, Costs, Tax and Risks",
  titleTag: "Silver ETF vs Silver Fund of Funds in India: How They Work, Tax (12.5%) and Risks",
  metaDescription:
    "How silver ETFs and silver fund of funds work in India: SEBI's rules on what they hold, how they are priced, why they can trade above or below NAV, how gains are taxed (12 vs 24 months), and how they compare with physical silver.",
  excerpt:
    "Silver ETFs let you own silver through your demat account, and silver fund of funds let you invest without one. Here is what SEBI requires them to hold, how they are priced, how gains are taxed, and the premium risk that caught buyers out in 2025.",
  topic: "silver",
  datePublished: "2026-12-15",
  dateModified: "2026-12-15",
  readMinutes: 6,
  image: {
    src: "https://images.unsplash.com/photo-1769676391627-0e33d5ac8682",
    alt: "Stacks of silver coins",
    credit: "Markus Kammermann",
    creditUrl: "https://unsplash.com/photos/NxBUw0TXpBo",
  },
  keywords: [
    "silver etf india",
    "silver fund of funds",
    "silver etf tax",
    "silver etf vs physical silver",
    "silver etf premium nav",
    "how silver etf works",
  ],
  verifyNote:
    "SEBI framework: at least 95% of net assets in silver and silver-related instruments; physical silver 99.9% purity, LBMA Good Delivery 30 kg bars (Bajaj Finserv, Sahi, PL India); up to 10% in silver ETCDs (Bajaj Finserv silver-exchange-traded-funds); stored with custodian (Kotak Neo, Nippon India MF). SEBI first permitted silver ETFs in 2021 (Mudrex). From 1 Apr 2026 MFs value physical gold and silver using polled spot prices published by recognised Indian stock exchanges (Angel One; Mudrex says MCX). One unit typically ~1 gram of silver (Religare, Sahi) - stated as 'often'. Tax (Aditya Birla Capital, ClearTax, Zerodha Fund House, HDFC MF leaflet): listed silver ETF LTCG after >12 months at 12.5% no indexation, STCG slab; silver FoF (generally unlisted) >24 months; physical silver >24 months; Budget 2024 changes effective 23 Jul 2024 (Business Standard, WGC note for gold: 36->24 months, 20% with indexation -> 12.5% without); pre-change old rule 36 months and 20% with indexation (Kotak Neo). Premium episode (Business Standard Oct 2025): Nippon India Silver ETF closed Rs 156 vs iNAV Rs 148.3 (5.5% premium) on 9 Oct 2025; HDFC, Tata, UTI premiums 10%+; Kotak MF halted lump sum and switch-in in its silver ETF FoF; Axis MF warned 5-12% domestic premium; within days premiums collapsed and Nippon traded 0.7% below NAV with discounts to ~3% (Business Standard 'balloon lands'). Not investment advice; no prices or forecasts quoted.",
  body: [
    { kind: "quote", text: "**In short:** A **silver ETF** is a mutual fund, listed on the stock exchange, that holds physical silver of 99.9% purity in a vault; you buy and sell its units through a demat account. A **silver fund of funds (FoF)** invests in silver ETFs, so you can buy it like any mutual fund, including by SIP, without a demat account. Gains on a listed ETF become long-term after **12 months** and those on a FoF after **24 months**, then are taxed at **12.5%**. The main risk besides silver's own swings: an ETF can trade well **above or below** the value of the silver it holds." },

    { kind: "h2", text: "What a silver ETF holds" },
    { kind: "p", text: "SEBI first allowed silver ETFs in India in 2021. Its rules require them to:" },
    { kind: "ul", items: [
      "Invest at least **95%** of net assets in silver and silver-related instruments.",
      "Hold physical silver of **99.9% purity** in 30 kg bars that meet the London Bullion Market Association's Good Delivery standard.",
      "Keep the silver with a custodian in a vault.",
      "Invest up to **10%** in exchange-traded silver derivatives, if they choose.",
    ] },
    { kind: "p", text: "Each unit is often set at about one gram of silver, so you can start small. Since **1 April 2026**, SEBI requires fund houses to value the physical silver using polled spot prices published by recognised Indian exchanges, instead of an international benchmark." },

    { kind: "h2", text: "Silver ETF, silver fund of funds or physical silver" },
    { kind: "table", headers: ["", "Silver ETF", "Silver fund of funds", "Physical silver (bars, coins)"], rows: [
      ["How you buy", "On NSE or BSE through a demat and trading account", "Directly from the fund house or a mutual fund app, lump sum or SIP", "From a jeweller, bank or dealer"],
      ["Purity", "99.9%, set by SEBI rules", "Same, through the ETF it holds", "Depends on the seller"],
      ["Storage", "None for you; held by a custodian", "None for you", "Your own locker or safe"],
      ["Costs", "ETF expense ratio plus brokerage", "FoF expense ratio plus the ETF's", "Seller's margin and making charges"],
      ["Long-term after", "12 months", "24 months", "24 months"],
    ] },

    { kind: "h2", text: "How gains are taxed" },
    { kind: "table", headers: ["Investment", "Short-term", "Long-term"], rows: [
      ["Listed silver ETF", "Held 12 months or less: taxed at your slab rate", "Held more than 12 months: 12.5%, no indexation"],
      ["Silver fund of funds", "Held 24 months or less: slab rate", "Held more than 24 months: 12.5%, no indexation"],
      ["Physical silver", "Held 24 months or less: slab rate", "Held more than 24 months: 12.5%, no indexation"],
    ] },
    { kind: "p", text: "These rules came in with the July 2024 Budget. Earlier, silver ETFs were long-term only after 36 months and were taxed at 20% with indexation. Surcharge and cess apply on top of these rates." },

    { kind: "h2", text: "The risk most buyers miss: premium to NAV" },
    { kind: "p", text: "An ETF's market price is set by buyers and sellers on the exchange, so it can drift from its **NAV**, the value of the silver it actually holds. In October 2025, when physical silver was scarce in India, this gap became large:" },
    { kind: "ul", items: [
      "Nippon India Silver ETF, the largest in the category, closed at ₹156 on 9 October 2025 against an indicative NAV of ₹148.3, a **5.5% premium**. ETFs from HDFC, Tata and UTI traded at premiums of **10% or more**.",
      "Kotak Mutual Fund stopped accepting lump-sum and switch-in investments in its silver ETF fund of funds.",
      "Within days, the premiums collapsed: Nippon's ETF traded about 0.7% **below** its NAV, and some others at discounts of nearly 3%.",
    ] },
    { kind: "p", text: "Someone who bought at a 10% premium lost money when it disappeared, even without any fall in silver itself. Before buying, compare the ETF's market price with its **indicative NAV (iNAV)**, shown on the exchange and the fund house's website. A fund of funds avoids this directly, because it buys and redeems at NAV, but the ETFs it holds can still be affected." },

    { kind: "h2", text: "What it means for you" },
    { kind: "ul", items: [
      "**Silver is volatile.** ETFs track its price closely, so they rise and fall with it. They remove purity and storage worries, not price risk.",
      "**Choose by convenience and tax.** If you have a demat account and may hold for 12 to 24 months, an ETF reaches the long-term rate sooner. If you want a SIP without a demat account, a fund of funds is simpler.",
      "**Compare costs.** Look at the expense ratio and the tracking error, which shows how closely a fund follows silver's price.",
      "**Check the iNAV before every ETF purchase**, and avoid buying when the price is well above it.",
    ] },
    { kind: "p", text: "For gold, see [gold ETF vs SGB vs physical gold](/learn/gold-etf-vs-sgb-vs-physical-gold)." },

    { kind: "faq", items: [
      { q: "Is a silver ETF backed by real silver?", a: "Yes. SEBI's rules require silver ETFs to hold at least 95% of their assets in silver and silver-related instruments, with physical silver of 99.9% purity stored with a custodian." },
      { q: "How is a silver ETF taxed in India?", a: "Gains on units held for more than 12 months are taxed at 12.5% without indexation. Gains on units held for 12 months or less are added to your income and taxed at your slab rate." },
      { q: "What is the difference between a silver ETF and a silver fund of funds?", a: "An ETF is bought and sold on the stock exchange through a demat account. A fund of funds invests in silver ETFs and is bought like a normal mutual fund, including by SIP. Its gains become long-term only after 24 months." },
      { q: "Why does a silver ETF sometimes trade above its NAV?", a: "Because its exchange price depends on demand for the units. In October 2025, scarce physical silver and heavy buying pushed some silver ETFs 5% to over 10% above their indicative NAV; the premiums disappeared within days." },
    ] },

    { kind: "sources", items: [
      { title: "Bajaj Finserv: Silver ETFs in India", url: "https://www.bajajfinserv.in/investments/silver-etfs", note: "95% in silver; 99.9% purity; LBMA 30 kg bars" },
      { title: "Bajaj Finserv: Silver exchange traded funds", url: "https://www.bajajfinserv.in/investments/silver-exchange-traded-funds", note: "Up to 10% in silver commodity derivatives" },
      { title: "Mudrex: What is a silver ETF", url: "https://mudrex.com/learn/what-is-silver-etf-how-to-buy-it-in-india/", note: "SEBI first permitted silver ETFs in 2021" },
      { title: "Angel One: What is a silver ETF", url: "https://www.angelone.in/knowledge-center/mutual-funds/what-is-silver-etf", note: "Valuation using polled spot prices from Indian exchanges from 1 April 2026" },
      { title: "Nippon India Mutual Fund: Silver ETF", url: "https://mf.nipponindiaim.com/investor-education/Pages/silver-etf.aspx", note: "Backed by physical silver stored with custodians" },
      { title: "Aditya Birla Capital: Capital gains tax on silver in India", url: "https://www.adityabirlacapital.com/abc-of-money/capital-gains-tax-on-silver-in-india", note: "12 and 24 month holding periods, 12.5% rate" },
      { title: "ClearTax: Taxation of silver ETFs vs mutual funds", url: "https://cleartax.in/s/silver-etfs-vs-mutual-funds-taxation-guide", note: "ETF and FoF tax rules" },
      { title: "Kotak Neo: Silver ETF taxation", url: "https://www.kotakneo.com/investing-guide/income-tax/silver-etf-taxation/", note: "Earlier rule: 36 months and 20% with indexation" },
      { title: "Business Standard: Silver ETFs trade at steep premiums amid physical supply shortage", url: "https://www.business-standard.com/amp/markets/news/silver-etfs-trade-at-steep-premiums-amid-global-supply-squeeze-125100901276_1.html", note: "October 2025 premiums; Kotak FoF halt" },
      { title: "Business Standard: Silver's premiums collapse as ETF frenzy cools", url: "https://www.business-standard.com/amp/markets/news/the-balloon-lands-silver-s-hot-air-premiums-collapse-as-etf-frenzy-cools-125101900389_1.html", note: "ETFs return to or below NAV" },
    ] },
  ],
};
