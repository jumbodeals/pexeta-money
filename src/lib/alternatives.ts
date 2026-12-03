// lib/alternatives.ts: reference facts for the Alternatives pillar (rules and tax as of tax year 2026-27).
// Every fact here is backed by a source in the same entry. Explain, never advise: no platform or product picks.

export type AltSource = { title: string; url: string };
export type AltFacts = {
  topic: string;
  what: string;
  ways: { name: string; regulator: string; note?: string }[];
  tax: string[];
  rules: string[];
  risks: string[];
  glance: { ways: string; regulator: string; tax: string };
  sources: AltSource[];
};

export const ALT_FACTS: AltFacts[] = [
  {
    topic: "gold",
    what: "You can own gold directly as jewellery, coins or bars, or through financial products that track its price.",
    ways: [
      { name: "Physical gold (jewellery, coins, bars)", regulator: "Not a financial product", note: "Purity and making charges affect what you get back when you sell." },
      { name: "Gold ETFs", regulator: "SEBI", note: "Listed on stock exchanges; bought through a demat account." },
      { name: "Gold mutual funds (fund of funds)", regulator: "SEBI", note: "Unlisted funds that invest in gold ETFs." },
      { name: "Sovereign Gold Bonds (SGBs)", regulator: "RBI (issued for the Government)", note: "Pay 2.5% interest a year; earlier issues trade on exchanges." },
      { name: "Electronic Gold Receipts (EGRs)", regulator: "SEBI", note: "Traded on stock exchanges." },
      { name: "Digital gold sold on apps", regulator: "Not regulated by SEBI", note: "SEBI cautioned the public on 8 November 2025 that these products are neither securities nor commodity derivatives." },
    ],
    tax: [
      "Physical gold, digital gold and gold mutual funds: long-term after **24 months**, taxed at **12.5%** without indexation; gains within 24 months are taxed at your slab rate.",
      "Gold ETFs (listed): long-term after **12 months**, taxed at **12.5%**; shorter holdings at your slab rate.",
      "SGBs: from 1 April 2026, the gain on redemption at maturity is exempt only for the **original subscriber** who held the bond until maturity. Bonds bought on the exchange, or redeemed early, are taxed as capital gains. The 2.5% yearly interest is taxable.",
    ],
    rules: [
      "SEBI lists gold ETFs, EGRs and exchange-traded commodity derivatives as its regulated routes to gold.",
      "Digital gold platforms fall outside SEBI's investor-protection and grievance mechanisms.",
    ],
    risks: [
      "The gold price can fall as well as rise.",
      "Jewellery carries making charges you usually don't recover on sale.",
      "Digital gold depends on the platform and its vault arrangements, with no SEBI oversight.",
    ],
    glance: { ways: "Jewellery, coins, ETFs, gold funds, SGBs, EGRs", regulator: "SEBI (ETFs, funds, EGRs); RBI (SGBs)", tax: "12.5% after 24 months (12 months for ETFs)" },
    sources: [
      { title: "Aditya Birla Capital: Tax on gold ETFs (comparison with physical gold and SGBs)", url: "https://www.adityabirlacapital.com/abc-of-money/tax-on-gold-etf" },
      { title: "Finnovate: Taxation of gold in India", url: "https://www.finnovate.in/learn/blog/taxation-of-gold-in-india-explained" },
      { title: "Taxmann: Budget 2026 curtails tax-free status of Sovereign Gold Bonds", url: "https://www.taxmann.com/post/blog/opinion-budget-curtails-tax-free-status-of-sovereign-gold-bonds" },
      { title: "Deccan Herald: Investing in precious metals, know the tax rules", url: "https://www.deccanherald.com/business/investing-in-precious-metals-know-the-tax-rules-4121546" },
      { title: "Business Standard: SEBI warns against investing in digital gold (8 Nov 2025)", url: "https://www.business-standard.com/markets/news/sebi-warns-against-investing-in-digital-gold-says-it-may-contain-risks-125110801211_1.html" },
      { title: "SCC Online: SEBI advisory on digital gold, regulated alternatives", url: "https://www.scconline.com/blog/post/2025/11/10/sebi-warning-digital-gold-investment-risks/" },
    ],
  },
  {
    topic: "silver",
    what: "Silver can be held as bars and coins or through exchange-traded and mutual fund products that track its price.",
    ways: [
      { name: "Physical silver (bars, coins, articles)", regulator: "Not a financial product" },
      { name: "Silver ETFs", regulator: "SEBI", note: "Listed on stock exchanges; bought through a demat account." },
      { name: "Silver mutual funds (fund of funds)", regulator: "SEBI", note: "Unlisted funds that invest in silver ETFs." },
    ],
    tax: [
      "Physical silver and silver mutual funds: long-term after **24 months**, taxed at **12.5%**; shorter holdings at your slab rate.",
      "Silver ETFs (listed): long-term after **12 months**, taxed at **12.5%**; shorter holdings at your slab rate.",
    ],
    rules: ["Silver ETFs and funds follow the same SEBI mutual fund rules as other schemes: read the scheme documents for costs and exit loads."],
    risks: ["Silver prices are volatile and can swing more sharply than gold.", "Physical silver needs safe storage, and buy-sell spreads reduce returns."],
    glance: { ways: "Bars, coins, silver ETFs, silver funds", regulator: "SEBI (ETFs and funds)", tax: "12.5% after 24 months (12 months for ETFs)" },
    sources: [
      { title: "ClearTax: How to invest in gold and silver for tax savings (2026)", url: "https://cleartax.in/s/how-to-invest-gold-silver-for-tax-savings" },
      { title: "Kotak Neo: Gold and silver tax rules after Budget 2026", url: "https://www.kotakneo.com/news/market-news/gold-silver-tax-rules-post-budget-2026/" },
      { title: "Business Standard: Gold and silver ETFs, how they are taxed", url: "https://www.business-standard.com/finance/personal-finance/gold-and-silver-surge-know-how-etfs-are-taxed-before-you-invest-in-them-125101000906_1.html" },
    ],
  },
  {
    topic: "real-estate-investment",
    what: "Real estate can be owned directly, or through listed trusts that own rent-earning buildings and pay out most of their income.",
    ways: [
      { name: "Buying property directly", regulator: "RERA for new projects; registration under state law" },
      { name: "REITs (Real Estate Investment Trusts)", regulator: "SEBI", note: "Listed units; the minimum lot is one unit, and any investor can buy." },
      { name: "Small and Medium REITs (SM REITs)", regulator: "SEBI (framework notified March 2024)", note: "Assets of ₹50 crore to under ₹500 crore; minimum investment ₹10 lakh." },
    ],
    tax: [
      "Property: long-term after **24 months**, taxed at **12.5%** without indexation. Resident individuals and HUFs selling land or buildings acquired **before 23 July 2024** can pay the lower of 12.5% without indexation or 20% with indexation.",
      "REIT units: long-term after **12 months**, taxed at **12.5%**; short-term gains at **20%**.",
      "REIT payouts are split into dividend, interest and return of capital, and each part is taxed differently.",
    ],
    rules: ["SM REITs were created to bring fractional-ownership platforms under SEBI regulation."],
    risks: ["Property is hard to sell quickly, and buying costs (stamp duty, registration) are high.", "REIT and SM REIT values depend on tenants and rents; SM REIT units may trade thinly."],
    glance: { ways: "Direct property, REITs, SM REITs", regulator: "SEBI (REITs, SM REITs); RERA (projects)", tax: "Property 12.5% after 24 months; REIT units 12.5% after 12 months" },
    sources: [
      { title: "SEBI investor education: REITs", url: "https://investor.sebi.gov.in/pdf/reference-material/ppt/PPT-10%20Updated%20PPT%20on%20REITs_approved%2030%20Sep%202022.pdf" },
      { title: "Deloitte: Regulations for Small and Medium REITs notified (Mar 2024)", url: "https://www2.deloitte.com/content/dam/Deloitte/in/Documents/tax/in-tax-gbt-regulations-for-small-and-medium-real-estate-investment-trusts-noexp.pdf" },
      { title: "Zerodha Varsity: Small and Medium REITs explained", url: "https://zerodha.com/z-connect/varsity/small-and-medium-reits-explained-a-new-investment-option-for-indian-investors" },
      { title: "Business Standard: Small and medium REITs, how payouts are taxed", url: "https://business-standard.com/finance/personal-finance/limit-small-and-medium-reit-exposure-at-5-till-they-develop-track-record-124101801073_1.html" },
      { title: "Business Today: Selling a property, 12.5% vs 20% with indexation (Jul 2026)", url: "https://www.businesstoday.in/personal-finance/tax/story/selling-a-property-this-year-why-the-new-12-5-capital-gains-tax-may-not-always-reduce-your-tax-bill-544462-2026-07-22" },
    ],
  },
  {
    topic: "bitcoin-and-crypto",
    what: "Crypto-assets such as Bitcoin are taxed in India as virtual digital assets (VDAs).",
    ways: [{ name: "Crypto exchanges and apps", regulator: "Tax and reporting rules apply; no SEBI investor-protection framework for crypto" }],
    tax: [
      "Income from transferring a VDA is taxed at a flat **30%** (plus surcharge and cess). Only the cost of acquisition can be deducted.",
      "Losses on one VDA **cannot be set off** against gains on another, or carried forward.",
      "**1% TDS** applies on the sale value paid to a resident.",
      "From 1 April 2026 these rules sit in the Income-tax Act, 2025; the rate and TDS did not change.",
    ],
    rules: ["From calendar year 2026, crypto exchanges report users' transactions to the tax department."],
    risks: ["Prices are highly volatile.", "Losses get no tax relief, while gains are taxed at 30%."],
    glance: { ways: "Exchanges and apps", regulator: "Taxed and reported; not a SEBI-regulated product", tax: "Flat 30%, no loss set-off, 1% TDS" },
    sources: [
      { title: "Income Tax Department: Taxation of virtual digital assets", url: "https://incometaxindia.gov.in/w/taxation-of-virtual-digital-asset-vda-" },
      { title: "AAP Tax Law: Crypto and VDA tax under the Income-tax Act 2025", url: "https://www.aaptaxlaw.com/income-tax-act-2025/crypto-vda-tax-income-tax-act-2025-section-194-tds-393-reporting-509.html" },
      { title: "TaxGuru: VDA tax under the Income Tax Act 2025", url: "https://taxguru.in/income-tax/vda-tax-income-tax-act-2025-cross-border-gaps-carf.html" },
    ],
  },
  {
    topic: "peer-to-peer-lending",
    what: "P2P platforms match individual lenders with borrowers. The platform is an intermediary; the lender carries the risk of default.",
    ways: [{ name: "RBI-registered NBFC-P2P platforms", regulator: "RBI (NBFC-P2P Directions, 2017, reviewed 16 August 2024)" }],
    tax: ["Interest earned is taxed as **income from other sources** at your slab rate; there is no special rate."],
    rules: [
      "A lender's total exposure across all P2P platforms is capped at **₹50 lakh**, consistent with net worth.",
      "Lending more than **₹10 lakh** across platforms needs a CA certificate showing a net worth of at least **₹50 lakh**.",
      "Platforms may not promote P2P lending as an investment with assured minimum returns or liquidity options, and may not offer credit enhancement or guarantees.",
      "Money moves through escrow accounts, not the platform's own account.",
    ],
    risks: ["Borrowers can default, and the platform does not absorb the loss.", "Money is locked in until loans are repaid."],
    glance: { ways: "RBI-registered NBFC-P2P platforms", regulator: "RBI", tax: "Interest at your slab rate" },
    sources: [
      { title: "RBI: Review of Master Direction, NBFC-P2P Lending Platform (16 Aug 2024)", url: "https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12721&Mode=0" },
      { title: "Business Standard: RBI flags breach of regulations by P2P platforms (Aug 2024)", url: "https://www.business-standard.com/finance/news/following-violations-in-nbfc-p2p-lending-platforms-rbi-revises-norms-124081601649_1.html" },
      { title: "Zerodha Varsity: P2P platforms, what lenders and borrowers need to know", url: "https://zerodha.com/z-connect/varsity/p2p-platforms-what-you-need-to-know-as-a-lender-as-well-as-a-borrower" },
      { title: "ClearTax: Tax on peer-to-peer lending", url: "https://cleartax.in/s/tax-on-peer-to-peer-lending" },
    ],
  },
  {
    topic: "angel-investment",
    what: "Angel investors put their own money into early-stage startups, directly or through SEBI-registered angel funds.",
    ways: [{ name: "Angel funds", regulator: "SEBI (Category I AIF – Angel Funds)", note: "Since September 2025, angel funds may onboard only accredited investors." }],
    tax: ["The 'angel tax' on share premium (Section 56(2)(viib)) was made inapplicable from 1 April 2025 by the Finance (No. 2) Act, 2024."],
    rules: ["Angel funds are a distinct Category I AIF under SEBI's 2025 amendments, rather than a sub-category of venture capital funds."],
    risks: ["Most startups fail or take many years to return money.", "Shares in unlisted startups are hard to sell."],
    glance: { ways: "SEBI-registered angel funds", regulator: "SEBI", tax: "Angel tax on startups removed from April 2025" },
    sources: [
      { title: "SCC Online: SEBI revises angel fund regulations (Sep 2025)", url: "https://www.scconline.com/blog/post/2025/09/12/sebi-revises-angel-fund-regulations-2025-legal-update/" },
      { title: "YourStory: SEBI revises framework for angel funds under AIF norms", url: "https://yourstory.com/2025/09/sebi-revises-regulatory-framework-angel-funds-under-aif-norms" },
      { title: "TaxGuru: Angel tax abolished by Finance (No. 2) Act, 2024", url: "https://taxguru.in/?p=1054011" },
    ],
  },
  {
    topic: "venture-capital",
    what: "Venture capital funds pool money from investors to back startups and young companies.",
    ways: [{ name: "Venture capital funds", regulator: "SEBI (Category I Alternative Investment Funds)" }],
    tax: ["Tax depends on the fund's structure and what it earns; read the fund's documents and take professional advice."],
    rules: [
      "A regular AIF requires a minimum commitment of **₹1 crore** per investor.",
      "The ₹1 crore minimum does not apply to accredited investors, and SEBI has created AIF schemes open only to accredited investors.",
    ],
    risks: ["Money is locked in for the fund's life, often many years.", "Returns depend on a few successful companies."],
    glance: { ways: "SEBI-registered VC funds (AIFs)", regulator: "SEBI", tax: "Depends on fund structure" },
    sources: [
      { title: "SEBI board memorandum (Oct 2026): accredited investors and AIF minimum commitment", url: "https://www.sebi.gov.in/sebi_data/meetingfiles/oct-2026/1791434641117_1.pdf" },
      { title: "Angel One: SEBI permits AIF schemes only for accredited investors", url: "https://www.angelone.in/news/market-updates/sebi-permits-aifs-to-launch-products-exclusively-for-accredited-investors" },
    ],
  },
];

export const altFactsFor = (topic: string) => ALT_FACTS.find((f) => f.topic === topic);
