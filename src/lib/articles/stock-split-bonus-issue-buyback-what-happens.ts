import type { Article } from "./types";

export const stockSplitBonusIssueBuybackWhatHappens: Article = {
  slug: "stock-split-bonus-issue-buyback-what-happens",
  title: "Stock Splits, Bonus Issues and Buybacks: What Happens to Your Shares",
  titleTag: "Stock Split vs Bonus Issue vs Buyback (2026-27): Cost, Holding Period and Tax Explained",
  metaDescription:
    "What happens to your shares in a stock split, a bonus issue and a buyback: how your cost and holding period change, why bonus shares have nil cost, how buybacks are taxed as capital gains from 1 April 2026, and the 15% small-shareholder quota.",
  excerpt:
    "A split and a bonus both give you more shares, but the tax maths is very different. And from 1 April 2026, money from a buyback is taxed as capital gains again. Here's what each event does to your holding.",
  topic: "equity",
  datePublished: "2027-01-01",
  dateModified: "2027-01-01",
  readMinutes: 6,
  image: {
    src: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3",
    alt: "A stock market candlestick chart on a dark screen",
    credit: "Maxim Hopman",
    creditUrl: "https://unsplash.com/photos/stock-market-candlestick-chart-on-dark-screen-fiXLQXAhCfk",
  },
  keywords: [
    "stock split vs bonus issue",
    "bonus shares cost of acquisition nil",
    "stock split holding period",
    "buyback tax 2026 capital gains",
    "buyback small shareholder reservation 15%",
    "tender offer buyback india",
  ],
  verifyNote:
    "Plan row 58 (1 Jan 2027). Bonus: nil cost, holding period from allotment (TaxAJ, Sahi, TaxGuru p=879497, Business Today 26 May 2025; Alice Blue 30 Dec 2026 cites s.90 of IT Act 2025). Split: cost spread, holding from original purchase (TaxAJ, DSIJ, Upstox Tata Investment; Taxmann notes old-Act ambiguity). Pre-1 Feb 2018 listed: grandfathering (TaxAJ). Buyback: taxed as capital gains for all shareholders from 1 Apr 2026 (Budget speech 1 Feb 2026 via Upstox; ClearTax); earlier 2024 regime taxed full amount as dividend with cost as capital loss (TaxGuru p=1038265, Inc42); non-promoter listed LTCG 12.5% / STCG 20% (Business Today 3 Sep 2026); promoters extra tax (Outlook Business 22%-30%). SEBI: 15% of buyback or entitlement reserved for small shareholders (<=Rs 2 lakh on record date) in tender offers (NSE, Kotak Neo 2 Dec 2026); stock exchange open-market route discontinued 1 Apr 2025, reintroduced 1 Aug 2026 (Legal500 4 Aug 2026; Geojit). Worked examples ours: 100 sh @ Rs 1,000 = Rs 1 lakh; 1:10 split... see body.",
  body: [
    { kind: "quote", text: "**In short:** a **stock split** gives you more shares and spreads your original cost across them; the holding period stays the same. A **bonus issue** also gives you more shares, but the new shares have a **nil cost** and their holding period starts on the day they're allotted. In a **buyback**, the company buys shares back from you; from **1 April 2026**, what you get is taxed as **capital gains**, not as dividend." },

    { kind: "h2", text: "The three events side by side" },
    { kind: "table", headers: ["", "Stock split", "Bonus issue", "Buyback"], rows: [
      ["What happens", "Each share is divided into smaller shares with a lower face value", "Free extra shares in a fixed ratio to what you hold", "The company buys some of its shares back from shareholders"],
      ["Tax when it happens", "None", "None", "Taxed as capital gains if you sell shares into it (from 1 April 2026)"],
      ["Cost of the shares you hold", "Original cost divided across all shares", "Original shares keep their cost; bonus shares have nil cost", "Your cost is deducted from the buyback price to work out the gain"],
      ["Holding period", "From the date you bought the original shares", "Bonus shares: from the allotment date", "From the date you bought the shares you tender"],
    ] },

    { kind: "h2", text: "Stock split: more shares, same money" },
    { kind: "p", text: "In a split, the company divides each share into smaller ones. The total value of your holding doesn't change on the day, and no tax is due because you haven't received anything. What changes is the cost per share: your original cost is spread across the new number of shares, and the holding period of the split shares runs from the date you bought the original ones." },
    { kind: "p", text: "**Example (our arithmetic):** you bought 100 shares for ₹1,00,000, or ₹1,000 each. After a 1:10 split you hold 1,000 shares at a cost of ₹100 each. The total cost is still ₹1,00,000, and if you held the original shares for more than 12 months, the split shares are long-term too." },

    { kind: "h2", text: "Bonus issue: more shares, but nil cost" },
    { kind: "p", text: "A bonus issue gives existing shareholders extra shares free, in a fixed ratio such as 1:1. Receiving them isn't taxed. But for capital gains, the bonus shares are treated as having a **nil cost of acquisition**, and their holding period starts on the **allotment date**, not the date you bought your original shares. So the original shares and the bonus shares are tracked as separate lots." },
    { kind: "p", text: "**Example (our arithmetic):** you bought 100 shares for ₹1,00,000. After a 1:1 bonus you hold 200 shares. The original 100 still cost ₹1,00,000; the 100 bonus shares cost nothing. If you sell the 100 bonus shares within 12 months of allotment at ₹500 each, the whole ₹50,000 is a short-term gain, taxed at 20%." },
    { kind: "p", text: "This is why selling a whole holding soon after a bonus issue can produce part long-term and part short-term gains, even if you bought the original shares years ago. For listed shares bought or allotted before 1 February 2018, the grandfathering rule at the 31 January 2018 price can raise the cost used." },

    { kind: "h2", text: "Buyback: the company buys your shares" },
    { kind: "p", text: "In a buyback, a company offers to buy back some of its own shares, usually at a price above the market. Shareholders can choose to tender their shares or not." },
    { kind: "h3", text: "How buybacks are taxed now" },
    { kind: "p", text: "The rules have changed twice in recent years. Under the regime introduced in 2024, the full amount received in a buyback was taxed as **dividend** income at slab rates, with the cost of the shares treated separately as a capital loss. Budget 2026 reversed that: from **1 April 2026** (tax year 2026-27 onwards), the amount received on a buyback is taxed under **capital gains**, with the cost of acquisition deducted." },
    { kind: "p", text: "For non-promoter shareholders in listed shares, that means long-term capital gains at **12.5%** or short-term gains at **20%**, subject to the usual conditions. Promoters face additional tax on buyback gains. Our guide to [capital gains tax on shares and mutual funds](/learn/capital-gains-tax-shares-mutual-funds) covers the 12-month line and the ₹1.25 lakh exemption." },
    { kind: "h3", text: "The small-shareholder quota" },
    { kind: "p", text: "In a buyback through a **tender offer**, SEBI's rules reserve **15% of the shares to be bought back**, or the small shareholders' entitlement if that's higher, for **small shareholders**: those whose shares in the company are worth no more than **₹2 lakh** on the record date. How many of your shares are accepted depends on the offer's acceptance ratio." },
    { kind: "p", text: "The other route, buyback through the stock exchange, was phased out and discontinued from 1 April 2025. SEBI reintroduced it from **1 August 2026**. That route has no tender-style reservation for small shareholders." },

    { kind: "h2", text: "What it means for you" },
    { kind: "ul", items: [
      "**A split or a bonus doesn't make you richer on the day.** The share price adjusts for the extra shares.",
      "**Check the allotment date before selling bonus shares.** Sold within 12 months, their whole sale value is a short-term gain.",
      "**Keep your broker's capital gains statement.** It should show bonus shares as a separate lot with nil cost.",
      "**In a tender-offer buyback, check the record date and whether you're a small shareholder** (holding worth up to ₹2 lakh), since a separate share of the offer is reserved for you.",
      "**Work out the gain before tendering.** Since 1 April 2026 you pay tax on the buyback price minus your cost, at capital gains rates.",
    ] },

    { kind: "faq", items: [
      { q: "Is a stock split taxable?", a: "No. You receive nothing at the time of the split. Your original cost is spread across the new shares, and tax applies only when you sell." },
      { q: "What is the cost of bonus shares for tax?", a: "Nil. Bonus shares are treated as having no cost of acquisition, and their holding period starts on the date they are allotted." },
      { q: "How is a buyback taxed from 2026-27?", a: "From 1 April 2026, the amount received on a buyback is taxed as capital gains, with your cost deducted. Before that, under the 2024 rules, the full amount was taxed as dividend income." },
      { q: "Who is a small shareholder in a buyback?", a: "A shareholder whose shares in the company are worth no more than ₹2 lakh on the record date. In a tender-offer buyback, 15% of the buyback (or their entitlement, if higher) is reserved for them." },
    ] },

    { kind: "sources", items: [
      { title: "TaxAJ: Tax on bonus shares and stock splits", url: "https://www.taxaj.com/learn/tax-on-bonus-shares-and-stock-split-cost/", note: "Bonus nil cost and holding from allotment; split cost spread, holding from original purchase; grandfathering" },
      { title: "TaxGuru: Capital gains on bonus and split shares", url: "https://taxguru.in/?p=879497", note: "Bonus allotment date as date of acquisition; split holding period" },
      { title: "DSIJ: Bonus shares and stock splits, different tax maths", url: "https://insights.dsij.in/dsijarticledetail/bonus-shares-and-stock-splits-same-excitement-very-different-tax-maths-id020-56213", note: "Split reduces per-share cost; bonus at nil cost" },
      { title: "Business Today: Sold RIL holding after bonus shares? STCG tax (26 May 2025)", url: "https://www.businesstoday.in/amp/markets/stocks/story/sold-entire-long-term-ril-stock-holding-after-bonus-shares-its-time-to-pay-stcg-tax-477771-2025-05-26", note: "Nil cost and fresh holding period for bonus shares; part long-term, part short-term gains" },
      { title: "Alice Blue: Why bonus shares show ₹0 cost (30 December 2026)", url: "https://aliceblueonline.com/blog/bonus-shares-cost-of-acquisition", note: "Nil cost under the Income-tax Act, 2025; split holding period" },
      { title: "Upstox: Budget 2026 changes share buyback tax rules", url: "https://upstox.com/news/personal-finance/tax/fm-nirmala-sitharaman-changes-share-buybacks-income-tax-rules-investors-to-pay-capital-gains-tax/article-188702", note: "Budget speech, 1 February 2026: buyback consideration taxed as capital gains" },
      { title: "ClearTax: Income tax on buyback of shares", url: "https://cleartax.in/s/income-tax-buyback-shares", note: "Capital gains treatment from 1 April 2026 (FY 2026-27 onwards)" },
      { title: "TaxGuru: Buyback tax reset under Budget 2026", url: "https://taxguru.in/?p=1038265", note: "2024 regime: full amount as dividend, cost as capital loss" },
      { title: "Business Today: How India changed buyback tax rules (3 September 2026)", url: "https://www.businesstoday.in/markets/story/buyback-tax-how-india-changed-the-rules-three-times-in-18-months-and-what-investors-need-to-know-553004-2026-09-03", note: "Non-promoter listed shares: 12.5% LTCG or 20% STCG" },
      { title: "Outlook Business: Buyback payouts as capital gains; promoters face extra tax", url: "https://www.outlookbusiness.com/budget/union-budget-2026-buyback-payouts-to-be-treated-as-capital-gains-promoters-face-2230-tax", note: "Additional tax for promoters" },
      { title: "NSE: Tender offer buyback", url: "https://www.nseindia.com/products-services/tender-offer-buyback", note: "15% or entitlement, whichever is higher, reserved for small shareholders" },
      { title: "Kotak Neo: The 15% retail quota in SEBI buyback rules (2 December 2026)", url: "https://www.kotakneo.com/investing-guide/share-market/what-is-the-15-percent-retail-quota-in-sebi-buyback-rules//", note: "Small shareholder: holding worth up to ₹2 lakh on record date" },
      { title: "Legal500: Buy-backs, changed rules (4 August 2026)", url: "https://www.legal500.com/intelligence/india/finance-and-banking/buy-backs-changed-rules", note: "Stock exchange route withdrawn 1 April 2025, restored 1 August 2026" },
    ] },
  ],
};
