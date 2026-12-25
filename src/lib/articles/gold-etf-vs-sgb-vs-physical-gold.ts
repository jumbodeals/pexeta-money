import type { Article } from "./types";

export const goldEtfVsSgbVsPhysicalGold: Article = {
  slug: "gold-etf-vs-sgb-vs-physical-gold",
  title: "Gold ETF vs Sovereign Gold Bond vs Digital Gold vs Physical Gold: Costs, Tax and Liquidity",
  titleTag: "Gold ETF vs SGB vs Digital Gold vs Physical Gold (2026): Costs, Tax, Liquidity",
  metaDescription:
    "Three ways to own gold in India compared: buying costs (GST, making charges, expense ratios), how gains are taxed after the 2024 and 2026 changes, why no new Sovereign Gold Bonds have been issued since February 2024, and how easily each can be sold.",
  excerpt:
    "Gold ETFs, Sovereign Gold Bonds and jewellery or coins all track the gold price, but they differ in cost, tax and how easily you can sell. Here's how they compare in 2026.",
  topic: "gold",
  datePublished: "2026-12-06",
  dateModified: "2026-12-25",
  readMinutes: 6,
  image: {
    src: "https://images.unsplash.com/photo-1624365168056-daf44387e2ae",
    alt: "A pile of gold bars and coins",
    credit: "Zlaťáky.cz",
    creditUrl: "https://unsplash.com/photos/y7jRMXOz7pE",
  },
  keywords: ["gold etf vs sgb", "gold etf vs physical gold", "sovereign gold bond tax 2026", "gold etf tax", "physical gold gst", "is sgb still available"],
  verifyNote:
    "25 Dec 2026 update: added digital gold section (SEBI PR 70/2025, 8 Nov 2025). " +
    "Gold ETF LTCG >12 months at 12.5%, STCG slab; physical gold >24 months 12.5%; no GST on ETF units; 3% GST on physical gold; making charges on jewellery; ETF costs = expense ratio + brokerage; ETF market price can differ from NAV: Business Standard (May 2025), Bajaj AMC, ClearTax, Aditya Birla Capital, Upstox. CBIC: 3% GST on retail jewellery sale on total value incl. making charges per 5paisa (Nov 2026); other sources say 5% on making charges, so no rate on making charges stated. SGB: last tranche 2023-24 Series IV Feb 2024, no new issues; Finance Ministry called it expensive borrowing: Business Today Jan 2026, Business Standard, Wikipedia. SGB interest 2.5% a year: ClearTax. Budget 2026 / IT Act 2025 s.70(1)(x) from 1 Apr 2026: exemption only for original subscriber holding till maturity; secondary-market buyers and premature redemption taxable: NISM, ClearTax, Upstox, Value Research. Secondary-market SGB taxed: LTCG 12.5% after 12 months per Aditya Birla Capital. Making-charge percentages differ widely across sources: not quoted. No return comparison or view on gold prices.",
  body: [
    { kind: "quote", text: "**In short:** **gold ETFs** trade on the stock exchange, carry no GST on purchase and are taxed at **12.5%** on gains after **12 months**. **Physical gold** costs **3% GST** at purchase, jewellery also carries making charges, and gains become long-term only after **24 months**. **Sovereign Gold Bonds** pay 2.5% interest, but **no new bonds have been issued since February 2024**, and from **April 2026** the tax-free maturity benefit applies only to original subscribers who hold until maturity." },

    { kind: "h2", text: "Side by side" },
    { kind: "table", headers: ["", "Gold ETF", "Sovereign Gold Bond", "Physical gold"], rows: [
      ["How you buy", "On the stock exchange through a demat account", "No new issues since February 2024; existing bonds trade on the exchange", "Jeweller, bank or bullion dealer"],
      ["Purchase costs", "Brokerage and the fund's expense ratio; no GST on units", "Brokerage when bought on the exchange", "3% GST; making charges on jewellery; dealer premiums on coins and bars"],
      ["Income while you hold", "None", "2.5% a year interest, taxable", "None"],
      ["Long-term after", "12 months", "12 months if sold on the exchange", "24 months"],
      ["Tax on gains", "12.5% if long-term; slab rate if short-term", "Tax-free on maturity only for original subscribers held to maturity; otherwise taxed as capital gains", "12.5% if long-term; slab rate if short-term"],
      ["Selling", "Any trading day on the exchange", "On the exchange, where trading can be thin, or with RBI at maturity", "Back to a jeweller or dealer, who may deduct charges"],
      ["Storage", "Held in demat", "Held in demat or as an RBI certificate", "Locker or home; theft risk"],
    ] },

    { kind: "h2", text: "Gold ETFs" },
    { kind: "p", text: "A gold ETF is a mutual fund that holds physical gold and is listed on the exchange, so its price moves with gold. You need a demat and trading account. Your costs are the fund's **expense ratio** and **brokerage**; buying units does not attract the 3% GST on physical gold." },
    { kind: "p", text: "The ETF's market price can differ slightly from its NAV, so check trading volumes and the gap between buy and sell prices. Gains on units held **more than 12 months** are taxed at **12.5%** without indexation; gains within 12 months are taxed at your slab rate." },
    { kind: "p", text: "Don't have a demat account? Gold **fund of funds** invest in gold ETFs without needing one, but their gains become long-term only after 24 months. See [what a demat account is](/learn/demat-account-explained)." },

    { kind: "h2", text: "Sovereign Gold Bonds" },
    { kind: "p", text: "SGBs are government securities issued by the RBI, priced in grams of gold, that also pay **2.5% interest a year**. The government has **not issued a new tranche since February 2024** (SGB 2023–24 Series IV); the Finance Ministry has said the scheme became an expensive way to borrow. You can still buy older bonds on the exchange, but trading volumes in individual series vary." },
    { kind: "h3", text: "The 2026 tax change" },
    { kind: "p", text: "Budget 2026 tightened the exemption. From **1 April 2026**, gains on redemption are tax-free only if you **subscribed in the original issue and hold the bond until maturity**. That means:" },
    { kind: "ul", items: [
      "**Bonds bought on the exchange** are taxed on redemption, even at maturity.",
      "**Premature redemption** with RBI is now taxable, even for original subscribers.",
      "**Selling on the exchange** has always been taxed as capital gains.",
    ] },

    { kind: "h2", text: "Digital gold: what SEBI says" },
    { kind: "p", text: "Many apps and jewellers sell **'digital gold' or 'e-gold'**, where you buy small amounts of gold online and the seller says it stores the metal for you. On **8 November 2025**, SEBI warned investors that these products are **neither notified as securities nor regulated as commodity derivatives**, and operate entirely outside its purview." },
    { kind: "ul", items: [
      "SEBI's investor protection mechanisms for regulated securities **don't apply** to digital gold schemes.",
      "SEBI flagged significant risks, including the seller's own operational and counterparty risk.",
      "For gold exposure through a regulated route, SEBI pointed to **gold ETFs**, **exchange-traded commodity derivatives** and **Electronic Gold Receipts (EGRs)** on recognised exchanges.",
    ] },
    { kind: "p", text: "If you already hold digital gold, check how you can redeem it (as coins, or sale back to the platform), any charges, and who holds and audits the gold." },
    { kind: "h2", text: "Physical gold: jewellery, coins and bars" },
    { kind: "p", text: "Buying gold from a jeweller or bank attracts **3% GST**. Jewellery also carries **making charges**, which you usually don't get back when you sell or exchange it, and coins and bars can carry a dealer premium. Add the cost of a locker or the risk of keeping it at home." },
    { kind: "p", text: "Gains on physical gold become long-term only after **24 months**, then are taxed at **12.5%**. Sold sooner, gains are taxed at your slab rate." },
    { kind: "calc", calc: "capital-gains-calculator", text: "Work out the tax on selling gold with the capital gains calculator" },

    { kind: "h2", text: "Questions to ask yourself" },
    { kind: "ol", items: [
      "**Do you want to wear it, or only invest?** Making charges and GST are part of the price of jewellery you'll use; for investment alone, they are a cost you don't recover.",
      "**Do you have a demat account?** ETFs and SGBs need one; a gold fund of funds doesn't.",
      "**How long will you hold?** ETFs become long-term after 12 months, physical gold after 24.",
      "**Are you buying SGBs on the exchange?** Check the price against the gold price, the trading volume, and that the maturity gain will be taxable for you.",
    ] },

    { kind: "faq", items: [
      { q: "Is digital gold regulated by SEBI?", a: "No. In November 2025 SEBI said digital gold or e-gold products sold by online platforms are neither securities nor regulated commodity derivatives, and operate outside its purview. It pointed investors to gold ETFs, exchange-traded commodity derivatives and Electronic Gold Receipts instead." },
      { q: "Can I still buy Sovereign Gold Bonds?", a: "Not from the government: no new tranche has been issued since February 2024. Existing bonds can be bought on the stock exchange, but from April 2026 gains on these will be taxed even at maturity, because the exemption covers only original subscribers who hold to maturity." },
      { q: "How are gold ETFs taxed?", a: "Gains on units held more than 12 months are long-term and taxed at 12.5% without indexation. Gains within 12 months are added to your income and taxed at your slab rate." },
      { q: "Is there GST on gold ETFs?", a: "No GST applies to buying or selling ETF units. Brokerage and other services can attract GST. Physical gold carries 3% GST on purchase." },
      { q: "When is physical gold taxed as long-term?", a: "After 24 months. Long-term gains are taxed at 12.5% without indexation; gains within 24 months are taxed at your slab rate." },
    ] },

    { kind: "sources", items: [
      { title: "Business Standard: Gold ETFs gain favour; choose ones with low cost, minimal tracking error (May 2025)", url: "https://www.business-standard.com/finance/personal-finance/gold-etfs-gain-favour-choose-ones-with-low-cost-minimal-tracking-error-125050600952_1.html", note: "12-month and 24-month rules, 12.5% LTCG, 3% GST and making charges" },
      { title: "Bajaj AMC: Gold ETF vs physical gold", url: "https://www.bajajamc.com/knowledge-centre/gold-etf-vs-physical-gold", note: "No 3% GST on ETF units; market price vs NAV; costs of each" },
      { title: "Aditya Birla Capital: Tax on gold ETF", url: "https://www.adityabirlacapital.com/abc-of-money/tax-on-gold-etf", note: "Tax comparison incl. SGBs bought on the exchange" },
      { title: "5paisa: Gold ETF vs gold mutual fund vs physical gold (November 2026)", url: "https://www.5paisa.com/blog/gold-etf-vs-gold-mutual-fund-vs-physical-gold", note: "GST on jewellery; gold FoF holding period" },
      { title: "Business Today: Is bringing back Sovereign Gold Bonds feasible? (January 2026)", url: "https://www.businesstoday.in/personal-finance/investment/story/budget-2026-with-gold-prices-rising-is-bringing-back-sovereign-gold-bonds-feasible-for-the-government-512106-2026-01-21", note: "Last tranche February 2024; no new issues" },
      { title: "Outlook Business: Government likely to discontinue SGB scheme", url: "https://www.outlookbusiness.com/economy-and-policy/govt-likely-to-discontinue-sovereign-gold-bond-schemes-confirms-finance-ministry", note: "Finance Ministry: expensive borrowing" },
      { title: "NISM: How Budget 2026 changes Sovereign Gold Bond taxation (February 2026)", url: "https://www.nism.ac.in/how-budget-2026-changes-sovereign-gold-bond-sgb-taxation/", note: "Section 70(1)(x), Income-tax Act 2025" },
      { title: "ClearTax: Capital gains tax on Sovereign Gold Bonds from 1 April 2026", url: "https://cleartax.in/s/capital-gain-tax-on-sovereign-gold-bond-sgb", note: "Exemption only for original subscribers held to maturity" },
      { title: "Upstox: Sovereign Gold Bond tax changes 2026", url: "https://upstox.com/news/personal-finance/tax/sovereign-gold-bond-tax-changes-2026-sgb-tax-rate-old-vs-new-rules-applicable-date-facts-and-fa-qs/article-188770" },
      { title: "ClearTax: Sovereign Gold Bonds", url: "https://cleartax.in/s/sovereign-gold-bonds", note: "2.5% annual interest" },
      { title: "SEBI press release: Caution to public regarding dealing in Digital Gold (8 Nov 2025)", url: "https://www.sebi.gov.in/media-and-notifications/press-releases/nov-2025/caution-to-public-regarding-dealing-in-digital-gold-_97676.html", note: "Not securities or commodity derivatives; outside SEBI purview" },
      { title: "Business Today: SEBI cautions public against digital gold (8 Nov 2025)", url: "https://www.businesstoday.in/personal-finance/investment/story/sebi-cautions-public-against-digital-gold-investments-offered-by-unregulated-platforms-501362-2025-11-08", note: "Regulated alternatives: ETFs, EGRs" },
    ] },
  ],
};
