import type { Article } from "./types";

export const whatIsSipHowItWorks: Article = {
  slug: "what-is-sip-how-it-works",
  title: "What Is a SIP? How Monthly Mutual Fund Investing Works, Grows and Is Taxed",
  titleTag: "SIP Explained: How It Works, Rupee Cost Averaging, Step-Up and Tax (2026)",
  metaDescription:
    "A systematic investment plan (SIP) explained: how monthly instalments buy mutual fund units, rupee cost averaging with a worked example, what ₹5,000 a month adds up to at different assumed rates, step-up SIPs, ₹250 Chhoti SIPs, and how each instalment is taxed.",
  excerpt:
    "A SIP invests a fixed amount in a mutual fund every month. Here's how the units add up, what averaging does and doesn't do, and how the tax works instalment by instalment.",
  topic: "mutual-funds",
  datePublished: "2026-12-03",
  dateModified: "2026-12-03",
  readMinutes: 7,
  image: {
    src: "https://images.unsplash.com/photo-1579621970795-87facc2f976d",
    alt: "A small plant growing from coins in a glass jar",
    credit: "Micheile Henderson",
    creditUrl: "https://unsplash.com/photos/ZVprbBmT8QA",
  },
  keywords: ["what is sip", "sip in mutual fund", "how sip works", "rupee cost averaging", "step up sip", "sip tax", "chhoti sip 250"],
  verifyNote:
    "Projections computed with the site's sipFutureValue (monthly compounding, start-of-month instalments), node 3 Dec 2026. Averaging example computed. Tax rates FY 2026-27: equity-oriented STCG 20%, LTCG 12.5% above ₹1.25 lakh after 12 months, debt (specified) funds at slab: ICICI Pru and Tata MF tax reckoners 2026-27, Taxmann (Income-tax Act 2025 from 1 Apr 2026), Business Standard (Budget 2026 no change). Per-instalment holding period and FIFO: DSP MF knowledge hub. Chhoti SIP ₹250, max three (one each in up to three AMCs), 60-instalment commitment with no restriction on stopping: HDFC MF; introduced Feb 2025: Business Standard.",
  body: [
    { kind: "quote", text: "**In short:** a SIP (systematic investment plan) puts a fixed amount into a mutual fund scheme on a fixed date, usually every month. Each instalment buys units at that day's NAV, so you buy more units when prices are low and fewer when they are high. A SIP is a way of investing, not a product: the risk and return come from the fund you choose. For equity funds, **each instalment** is taxed on its own holding period when you redeem." },

    { kind: "h2", text: "How a SIP works" },
    { kind: "ol", items: [
      "You choose a mutual fund scheme, an amount and a date, and sign a bank mandate (auto-debit).",
      "On each SIP date, the amount is debited and invested at that day's **NAV** (net asset value per unit).",
      "You receive units: amount ÷ NAV. Over time, your holding is the total of all those units.",
      "Your investment's value on any day is **units held × current NAV**.",
    ] },
    { kind: "p", text: "You can stop, pause or change a regular SIP; the units already bought stay in your folio. Exit loads, if the scheme has one, apply when you redeem units within the exit-load period." },

    { kind: "h2", text: "Rupee cost averaging: a worked example" },
    { kind: "p", text: "Because the amount is fixed, the number of units changes with the price. Here is ₹5,000 invested on four dates while the NAV moves:" },
    { kind: "table", headers: ["Month", "NAV (₹)", "Amount (₹)", "Units bought"], rows: [
      ["1", "100", "5,000", "50.00"],
      ["2", "80", "5,000", "62.50"],
      ["3", "125", "5,000", "40.00"],
      ["4", "100", "5,000", "50.00"],
      ["Total", "", "20,000", "202.50"],
    ] },
    { kind: "p", text: "Your **average cost** is ₹20,000 ÷ 202.5 units = **₹98.77** per unit, lower than the simple average NAV of ₹101.25, because the low-price month bought more units. This is **rupee cost averaging**. It smooths your purchase price; it does **not** guarantee a profit or protect you from a fall in the fund's value." },

    { kind: "h2", text: "How a SIP adds up over time" },
    { kind: "p", text: "The future value of a monthly SIP, with each instalment invested at the start of the month, is:" },
    { kind: "formula", text: "FV = P × [((1 + i)^n − 1) ÷ i] × (1 + i)", note: "P = monthly instalment, i = assumed annual return ÷ 12 (as a decimal), n = number of months." },
    { kind: "p", text: "The table shows ₹5,000 a month at three **assumed** annual rates. These are illustrations of the arithmetic, not a forecast: mutual fund returns are not guaranteed and change from year to year." },
    { kind: "table", headers: ["Period", "Total invested", "At 8% a year", "At 10% a year", "At 12% a year"], rows: [
      ["5 years", "₹3,00,000", "₹3,69,834", "₹3,90,412", "₹4,12,432"],
      ["10 years", "₹6,00,000", "₹9,20,828", "₹10,32,760", "₹11,61,695"],
      ["20 years", "₹12,00,000", "₹29,64,736", "₹38,28,485", "₹49,95,740"],
    ] },
    { kind: "p", text: "Two things stand out. Over longer periods, most of the final value comes from growth on earlier growth (compounding) rather than from what you put in. And small differences in the rate make large differences over 20 years, so costs such as the fund's expense ratio matter." },
    { kind: "calc", calc: "sip-calculator", text: "Try your own amount, period and rate in the SIP calculator" },

    { kind: "h2", text: "Types of SIP" },
    { kind: "table", headers: ["Type", "What it does"], rows: [
      ["Regular SIP", "Same amount on the same date every month (or week or quarter)"],
      ["Step-up (top-up) SIP", "The instalment rises by a set amount or percentage every year, for example 10% a year"],
      ["Flexible SIP", "Lets you change the amount, where the fund house offers it"],
      ["Chhoti SIP", "₹250 instalments for new investors, up to three (one each in up to three fund houses), with a suggested 60-instalment commitment but no restriction on stopping early"],
    ] },
    { kind: "p", text: "As an illustration of step-up: ₹5,000 a month rising 10% each year for 10 years, at an assumed 12% a year, means investing about ₹9.56 lakh and ending at about ₹16.87 lakh, against ₹6 lakh invested and ₹11.62 lakh for a flat ₹5,000 SIP at the same assumed rate." },

    { kind: "h2", text: "How SIP gains are taxed (tax year 2026-27)" },
    { kind: "p", text: "Tax is due only when you redeem (sell) units. A SIP is not taxed as one investment: **each instalment has its own purchase date and holding period**, and units are redeemed first-in, first-out (FIFO), oldest first. So a redemption from a SIP that is 18 months old can include both long-term and short-term units." },
    { kind: "table", headers: ["Fund type", "Held up to 12 months", "Held more than 12 months"], rows: [
      ["Equity-oriented funds (65% or more in Indian equity)", "20% on the gain", "12.5% on gains above ₹1.25 lakh a year across eligible equity gains"],
      ["Debt-oriented (specified) funds bought on or after 1 April 2023", "Your slab rate", "Your slab rate"],
    ] },
    { kind: "p", text: "The Income-tax Act, 2025 has applied from 1 April 2026. It renumbered these provisions; the rates above were set in 2024 and Budget 2026 did not change them." },

    { kind: "h2", text: "Before you start a SIP" },
    { kind: "ul", items: [
      "Complete your **KYC** and link your bank account for the mandate.",
      "Read the scheme's **category**, **risk-o-meter**, **expense ratio** and **exit load** in its documents.",
      "Choose the **direct plan** or **regular plan**: a direct plan has a lower expense ratio because there is no distributor commission.",
      "Pick a date a few days after your salary credit so the debit doesn't bounce.",
    ] },
    { kind: "p", text: "This article explains how SIPs work. It does not recommend any fund. For advice on what suits you, consult a SEBI-registered investment adviser." },

    { kind: "faq", items: [
      { q: "Is a SIP a type of mutual fund?", a: "No. A SIP is a way to invest in a mutual fund in regular instalments. The returns and risk depend on the scheme you invest in." },
      { q: "What is the minimum SIP amount?", a: "It depends on the scheme; the minimum is stated in the scheme's documents. Fund houses that offer Chhoti SIP accept ₹250 instalments from new investors." },
      { q: "Can I stop a SIP any time?", a: "Yes. You can stop or pause a SIP; your existing units remain invested until you redeem them. Exit loads may apply if you redeem within the scheme's exit-load period." },
      { q: "Does a SIP guarantee returns?", a: "No. Rupee cost averaging smooths your purchase price, but the value of your units can rise or fall with the market." },
      { q: "Is my SIP long-term after one year?", a: "Only the instalments that have each been held for more than 12 months are long-term for an equity fund. Newer instalments are still short-term." },
    ] },

    { kind: "sources", items: [
      { title: "DSP Mutual Fund: Tax on SIP investments, how each instalment is taxed (Jul 2026)", url: "https://www.dspim.com/knowledge-hub/personal-finance-guide/tax-on-sip-investments-how-each-instalment-is-taxed", note: "Per-instalment holding period and FIFO redemption" },
      { title: "ICICI Prudential AMC: Tax Reckoner 2026-27", url: "https://www.icicipruamc.com/blob/knowledgecentre/tax_reckoner/Tax%20Reckoner%202026-27.pdf", note: "Rates for FY 2026-27 under Finance Act 2026" },
      { title: "Tata Mutual Fund: Tax Reckoner 2026-27", url: "https://www.tatamutualfund.com/system/files/2026-02/Tax%20Reckoner%202026-27.pdf", note: "Capital gains rates for mutual fund units" },
      { title: "Taxmann: Mutual fund taxation in India (Nov 2026)", url: "https://www.taxmann.com/post/blog/mutual-fund-taxation-in-india", note: "Income-tax Act 2025 from 1 April 2026; holding periods and rates" },
      { title: "Business Standard: Budget 2026, LTCG tax rates unchanged for FY27", url: "https://www.business-standard.com/budget/news/budget-2026-ltcg-tax-rates-unchanged-for-fy27-fm-sitharaman-126020100424_1.html", note: "No change to capital gains rates" },
      { title: "HDFC Mutual Fund: Chhoti SIP", url: "https://hdfcfund.com/learners-corner/chhoti-sip", note: "₹250 instalment, up to three SIPs, 60-instalment commitment, no restriction on stopping" },
      { title: "Business Standard: Chhoti SIPs gain scale (Jul 2026)", url: "https://www.business-standard.com/markets/news/chhoti-sips-gain-scale-but-face-high-exit-rush-amid-west-asia-conflict-126071501524_1.html", note: "Introduced by SEBI in February 2025" },
    ] },
  ],
};
