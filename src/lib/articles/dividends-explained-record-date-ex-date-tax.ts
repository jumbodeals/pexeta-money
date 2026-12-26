import type { Article } from "./types";

export const dividendsExplainedRecordDateExDateTax: Article = {
  slug: "dividends-explained-record-date-ex-date-tax",
  title: "Dividends Explained: Record Date, Ex-Date and How Dividend Income Is Taxed",
  titleTag: "Dividends Explained (2026-27): Record Date vs Ex-Date, TDS and Tax on Dividend Income",
  metaDescription:
    "How dividends work in India: the record date and ex-date under T+1 settlement and the last day to buy, how dividend income is taxed at your slab rate, 10% TDS above ₹10,000 per company, and what changed under the Income-tax Act, 2025.",
  excerpt:
    "A dividend is a share of profit a company pays to shareholders. Here's which date decides whether you get it, and how the income is taxed from 2026-27.",
  topic: "equity",
  datePublished: "2026-12-26",
  dateModified: "2026-12-26",
  readMinutes: 5,
  image: {
    src: "https://images.unsplash.com/photo-1642052502780-8ee67e3bf930",
    alt: "A person holding up a phone showing a stock chart",
    credit: "PiggyBank",
    creditUrl: "https://unsplash.com/photos/a-person-holding-up-a-cell-phone-with-a-stock-chart-on-it-sK-ziQvKGsk",
  },
  keywords: [
    "dividend record date ex date",
    "last day to buy for dividend",
    "tax on dividend income india",
    "tds on dividend 10000",
    "dividend income tax 2026-27",
    "what is a dividend",
  ],
  verifyNote:
    "Plan sheet row 46 (26 Dec 2026). Ex-date same as record date under T+1; buy the trading day before (Zerodha support, Kotak Securities support; Upstox/others say ex-date is a day before record date - we follow the brokers' and 'check the exchange announcement' line). T+1 completed for all listed shares 27 Jan 2023 (Tapetide). Dividend taxed at slab rate; TDS 10% if dividends from a company exceed ₹10,000 in a year (raised from ₹5,000 from 1 Apr 2025); 20% without valid PAN; from 1 Apr 2026 section 393 of the Income-tax Act, 2025 with same rates and thresholds; Finance Act 2026 removed deduction of interest expense against dividend income (Bajaj Finserv, Multibagg citing Income Tax Department table, Saginfotech). Buyback taxed as capital gains from 1 Apr 2026 (Taxaj). Slab rates 'nil up to ₹4 lakh... 30% above ₹24 lakh' new regime (Multibagg).",
  body: [
    { kind: "quote", text: "**In short:** a **dividend** is a share of profit that a company pays to its shareholders. Under India's **T+1 settlement**, the **ex-date and record date usually fall on the same day**, so you must **buy at least one trading day before** to get the dividend. Dividends are **added to your income and taxed at your slab rate**, and the company deducts **10% TDS** if its dividends to you exceed **₹10,000 in a year**." },

    { kind: "h2", text: "The dates that matter" },
    { kind: "table", headers: ["Date", "What it means"], rows: [
      ["Declaration date", "The company's board announces the dividend amount and the record date"],
      ["Record date", "The company checks its register; shareholders on it that day get the dividend"],
      ["Ex-date", "The first day the share trades without the dividend. Under T+1 it is usually the same day as the record date"],
      ["Payment date", "The dividend is credited to your bank account"],
    ] },
    { kind: "p", text: "Because a share you buy today only reaches your demat account the next trading day, buying **on** the ex-date or record date is too late. The last day to buy is the **trading day before the ex-date**. Exchanges publish the ex-date for each company, so check the announcement." },
    { kind: "p", text: "On the ex-date the share price usually falls by roughly the dividend amount, so buying just for the dividend rarely makes money by itself. New to shares? See [how the stock market works](/learn/how-the-stock-market-works-india) and [demat accounts](/learn/demat-account-explained)." },

    { kind: "h2", text: "How dividend income is taxed" },
    { kind: "ul", items: [
      "**Taxed at your slab rate:** dividends are added to your total income. Under the new regime for 2026-27, income up to ₹4 lakh is nil and the top rate of 30% applies above ₹24 lakh, plus cess.",
      "**TDS of 10%:** a company deducts 10% if its dividends to you cross **₹10,000 in the year**. The limit was ₹5,000 until 31 March 2025.",
      "**20% TDS without a valid PAN:** keep your PAN updated and linked with Aadhaar in your demat account.",
      "**TDS is not the final tax:** it is a credit against your total tax. You may owe more (higher slab) or get a refund (lower slab).",
    ] },
    { kind: "formula", text: "Tax on dividend = Dividend × your slab rate (plus cess) − TDS already deducted" },

    { kind: "h2", text: "What changed from 2026-27" },
    { kind: "ul", items: [
      "The **Income-tax Act, 2025** applies from 1 April 2026. Dividend TDS now sits in section 393, with the **same 10% rate and ₹10,000 limit**.",
      "The deduction for **interest paid on money borrowed to buy shares** against dividend income has been removed from tax year 2026-27.",
      "**Buyback proceeds** are taxed as capital gains from 1 April 2026, not as dividends. See [capital gains tax on shares and mutual funds](/learn/capital-gains-tax-shares-mutual-funds).",
    ] },

    { kind: "h2", text: "Mutual fund dividends (IDCW)" },
    { kind: "p", text: "Payouts from a mutual fund's IDCW (income distribution) option are taxed the same way: at your slab rate, with 10% TDS above ₹10,000 a year from one fund house. The payout comes out of the fund's NAV." },

    { kind: "faq", items: [
      { q: "What is the last day to buy a share to get the dividend?", a: "The trading day before the ex-date. Under T+1 settlement the ex-date and record date usually fall on the same day, so buying on that day is too late." },
      { q: "Is dividend income tax-free?", a: "No. It is added to your income and taxed at your slab rate. The company deducts 10% TDS if its dividends to you exceed ₹10,000 in the year." },
      { q: "Why was TDS deducted on my dividend?", a: "Because dividends from that company crossed ₹10,000 in the year, or your PAN wasn't available or valid (then the rate is 20%). Claim the TDS when you file your return." },
      { q: "Can I deduct interest on a loan taken to buy shares?", a: "Not from tax year 2026-27. The Finance Act, 2026 removed the deduction of interest expense against dividend income." },
    ] },

    { kind: "sources", items: [
      { title: "Zerodha support: What do ex-date and record date mean?", url: "https://support.zerodha.com/category/console/corporate-actions/ca-others/articles/what-does-ex-date-and-record-date-mean", note: "Ex-date and record date on the same day under T+1" },
      { title: "Kotak Securities: Ex-date and record date", url: "https://kotaksecurities.com/support/what-does-ex-date-and-record-date-mean", note: "Buy before the ex-date to be on the register" },
      { title: "Tapetide: Ex-date vs record date in India", url: "https://tapetide.com/learn/ex-date-vs-record-date", note: "T+1 for all listed shares from 27 January 2023" },
      { title: "Bajaj Finserv: Tax on dividend income", url: "https://www.bajajfinserv.in/investment/tax-on-dividend-income", note: "Slab rate; 10% TDS; ₹10,000; Income-tax Act, 2025; interest deduction removed" },
      { title: "Multibagg: How is dividend income taxed in India in 2026?", url: "https://www.multibagg.ai/feeds/dividend-income-tax-cmudzaxev00010agmb6cfx0kk", note: "Section 393 mapping; 2026-27 slab rates" },
      { title: "Taxaj: Tax on dividend income in India", url: "https://www.taxaj.com/learn/tax-on-dividend-income-india/", note: "20% TDS without PAN; buybacks taxed as capital gains from 1 April 2026" },
    ] },
  ],
};
