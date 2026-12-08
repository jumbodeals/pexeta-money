import type { Article } from "./types";

export const howBankExchangeRatesWork: Article = {
  slug: "how-bank-exchange-rates-work",
  title: "How Bank Exchange Rates Work: Reference Rate, Card Rates, Spread, GST and TCS",
  titleTag: "How Bank Exchange Rates Work in India (2026): Card Rates, GST, TCS",
  metaDescription:
    "Why your bank's dollar rate differs from the one on the news: the RBI/FBIL reference rate, TT, bill, currency-note and forex-card rates, the spread, GST on currency conversion, and TCS on remittances from April 2026.",
  excerpt:
    "The rate on the news is a reference rate; your bank publishes its own buying and selling rates, with its margin built in. Here's how to read a bank's card rates, what the spread costs you, and the GST and TCS that sit on top.",
  topic: "forex",
  datePublished: "2026-12-08",
  dateModified: "2026-12-08",
  readMinutes: 6,
  image: {
    src: "https://images.unsplash.com/photo-1623106405790-0ed93dd15bab",
    alt: "Euro and US dollar banknotes",
    credit: "Ibrahim Boran",
    creditUrl: "https://unsplash.com/photos/bnW9O5ZOys4",
  },
  keywords: ["bank exchange rate", "tt buying rate", "tt selling rate", "forex card rate", "gst on currency conversion", "tcs on foreign remittance 2026"],
  verifyNote:
    "Reference rate: computed by FBIL around 13:30 IST each Mumbai business day, published by RBI, mid-rate with no buy/sell side (AllRatesToday, Oct 2026); RBI reference rate history and cross-rate method (IES Arthapedia). TT/bill/CN/travel card columns and buy<sell: SBI card rate PDF (26 Apr 2024, used only for column names, not numbers), ICICI card rate page (Oct 2026). Card rates revised through the day: KVB card-rate PDF (reviewed at 13:00 or more often). TT buying = interbank minus margin: Xflow. Card rates apply up to a threshold (Bharat Co-op: USD 2,000): only stated as 'some banks'. GST: Rule 32(2) CGST Rules via CBIC flier and Axis Bank GST note (slabs, min Rs 250 value = Rs 45 GST at 18%; Rs 1,95,000 example = Rs 265.50). TCS from 1 Apr 2026: education/medical 2% above Rs 10 lakh, tour packages 2% from first rupee, other LRS 20% above Rs 10 lakh, education loan nil (RBL Bank, IndusInd, BookMyForex). Credit card spends abroad outside LRS per Upstox (2026) — stated with attribution. No live rates quoted.",
  body: [
    { kind: "quote", text: "**In short:** the dollar rate you see in the news is usually the **reference rate**, a mid-market benchmark with no margin. When you actually exchange money, your bank uses its own **buying** and **selling** rates, which sit on either side of the market rate. The gap is the bank's margin. On top of that you may pay **GST** on the conversion and, for larger remittances, **TCS**." },

    { kind: "h2", text: "The reference rate" },
    { kind: "p", text: "Financial Benchmarks India Ltd (FBIL) computes a **USD/INR reference rate** once every Mumbai business day, at about **1:30 pm**, and the RBI publishes it. Reference rates for the euro, pound and yen are worked out by crossing the USD/INR rate with the market rate of each of those currencies against the dollar." },
    { kind: "p", text: "The reference rate is a **mid-rate**: it has no buying or selling side. Nobody exchanges money at it. It is used as a benchmark, for example in contracts, accounts and the GST calculation below." },

    { kind: "h2", text: "Your bank's card rates" },
    { kind: "p", text: "Every bank publishes a daily **forex card rate** sheet. It has two halves. The bank **buys** foreign currency from you at its buying rates, and **sells** foreign currency to you at its selling rates. You always sell at the lower rate and buy at the higher one." },
    { kind: "table", headers: ["Rate", "Used when"], rows: [
      ["TT buying", "Money sent to you from abroad (an inward wire) is converted into rupees"],
      ["TT selling", "You send money abroad by wire transfer (an outward remittance)"],
      ["Bill buying / selling", "Export and import bills, mostly for businesses"],
      ["Currency notes buying / selling", "You sell or buy foreign cash at the branch"],
      ["Forex travel card buying / selling", "You load or unload a prepaid forex card"],
    ] },
    { kind: "p", text: "Banks start from the interbank market rate and subtract their margin for buying rates or add it for selling rates. The card is revised during the day as the market moves, and some banks apply card rates only up to a set amount, with larger deals priced separately. Ask for the rate before you confirm a large transaction." },

    { kind: "h2", text: "The spread: what the margin costs you" },
    { kind: "p", text: "The difference between what you pay and the mid-market rate is what the conversion really costs you." },
    { kind: "formula", text: "Cost of conversion (₹) = (Rate you pay − Mid-market rate) × Units of foreign currency", note: "For money coming in, use (Mid-market rate − Rate you receive) instead." },
    { kind: "p", text: "**Example:** you buy $1,000 at a selling rate that is ₹1 above the mid-market rate. The margin costs you **₹1,000**. Comparing the rate you are quoted with the reference rate on the same day shows you how much you are paying." },

    { kind: "h2", text: "GST on currency conversion" },
    { kind: "p", text: "Currency conversion is a service, so **18% GST** applies. It is charged on a notional **value of supply**, not on the full amount exchanged. Under Rule 32(2) of the CGST Rules, the value is the difference between the bank's rate and the RBI reference rate, multiplied by the units exchanged. A bank or money changer can instead opt for this slab method for the whole financial year:" },
    { kind: "table", headers: ["Gross amount exchanged", "Value of supply (GST is 18% of this)"], rows: [
      ["Up to ₹1 lakh", "1% of the amount, minimum ₹250 (so at least ₹45 GST)"],
      ["₹1 lakh to ₹10 lakh", "₹1,000 + 0.5% of the amount above ₹1 lakh"],
      ["Above ₹10 lakh", "₹5,500 + 0.1% of the amount above ₹10 lakh, maximum ₹60,000"],
    ] },
    { kind: "p", text: "**Example from Axis Bank's GST note:** $3,000 sold at ₹65 is ₹1,95,000. Value of supply = ₹1,000 + 0.5% of ₹95,000 = ₹1,475. GST = 18% of ₹1,475 = **₹265.50**." },

    { kind: "h2", text: "TCS on money sent abroad (from 1 April 2026)" },
    { kind: "p", text: "Money you send abroad under the RBI's **Liberalised Remittance Scheme (LRS)**, including loading a forex card or buying foreign currency, can attract **tax collected at source (TCS)**. It is not an extra tax: you can claim it against your income tax for the year. The rates from 1 April 2026:" },
    { kind: "table", headers: ["Purpose", "TCS"], rows: [
      ["Education funded by a loan from a financial institution", "Nil"],
      ["Education (self-funded) or medical treatment", "Nil up to ₹10 lakh a year; 2% above"],
      ["Overseas tour package", "2% from the first rupee"],
      ["Other LRS purposes (investments, gifts, travel forex)", "Nil up to ₹10 lakh a year; 20% above"],
    ] },
    { kind: "p", text: "The ₹10 lakh threshold is counted across all your LRS remittances in a financial year. Spending abroad on an **international credit card** is reported to be outside LRS, so it does not attract TCS, but debit and forex card spends abroad count towards the threshold." },

    { kind: "h2", text: "Before you exchange money" },
    { kind: "ul", items: [
      "Check the **reference rate** for the day, so you can see the bank's margin.",
      "Use the **right column**: TT for wires, travel-card rates for forex cards, currency-note rates for cash.",
      "Ask whether the bank charges a separate **fee** on top of the rate, and how GST will be worked out.",
      "For large amounts, ask for a **quoted rate** rather than the card rate.",
      "Keep track of your **LRS total** for the financial year if you are near ₹10 lakh.",
    ] },

    { kind: "faq", items: [
      { q: "Why is my bank's dollar rate different from the rate on Google or the news?", a: "The news usually shows a mid-market or reference rate with no margin. Your bank's buying and selling rates include its margin, so you sell below and buy above that rate." },
      { q: "What is the TT selling rate?", a: "The rate at which a bank sells you foreign currency for a wire transfer abroad. It is higher than the TT buying rate, which the bank uses when converting money sent to you from abroad." },
      { q: "How much GST is charged on currency exchange?", a: "18% on a notional value of supply. Under the slab method, the value is 1% of the amount up to ₹1 lakh (minimum ₹250), so the minimum GST is ₹45." },
      { q: "Is TCS charged when I load a forex card?", a: "Forex card loads count under LRS. From 1 April 2026, TCS for general purposes is nil up to ₹10 lakh a financial year and 20% above it. You can claim TCS against your income tax." },
      { q: "What is the RBI reference rate?", a: "A daily USD/INR benchmark computed by FBIL around 1:30 pm on Mumbai business days and published by the RBI. It is a mid-rate, not a rate you can trade at." },
    ] },

    { kind: "sources", items: [
      { title: "IES Arthapedia: RBI reference exchange rate", url: "https://ies.gov.in/index.php/arthapedia/concept/rbi-reference-exchange-rate", note: "Daily reference rates; EUR, GBP and JPY crossed with the USD/INR rate" },
      { title: "AllRatesToday: RBI reference rate vs SBI card rate vs market rate (October 2026)", url: "https://allratestoday.com/blog/rbi-reference-rate-vs-sbi-card-rate-vs-market-rate/", note: "FBIL computes the reference rate at about 13:30 IST; a mid-rate with no buy or sell side" },
      { title: "SBI: Forex card rates", url: "https://www.sbi.co.in:443/documents/16012/1400784/FOREX_CARD_RATES.pdf", note: "Columns: TT, bill, forex travel card and currency-note buying and selling rates" },
      { title: "ICICI Bank: Foreign exchange and currency rates", url: "https://www.icici.bank.in/business-banking/global-markets/forex/forex-card-rates", note: "Bank buying and selling rates by type" },
      { title: "Karur Vysya Bank: Forex card rates", url: "https://www.kvb.bank.in/manager/fx-card-rate/pdf/fx_card_rates.pdf", note: "Card rates subject to change with market volatility during the day" },
      { title: "Xflow: TT buying rate", url: "https://www.xflowpay.com/blog/tt-buying-rate", note: "TT buying rate = interbank rate minus the bank's margin" },
      { title: "Bharat Co-operative Bank: Forex card rates", url: "https://www.bharatbank.bank.in/Forex_Exchange.aspx", note: "Example of a card-rate threshold (USD 2,000)" },
      { title: "CBIC: GST flier on valuation", url: "https://cbic-gst.gov.in/hindi/pdf/e-version-gst-fliers/eflier-valuation-gst27062017.pdf", note: "Value of supply for currency exchange under Rule 32" },
      { title: "ClearTax: GST on foreign exchange", url: "https://cleartax.in/s/gst-on-foriegn-exchange", note: "18% GST; slab table including the ₹60,000 cap on value of supply" },
      { title: "Axis Bank: GST on currency conversion", url: "https://a2622016.axisbank.com/docs/default-source/default-document-library/gst.pdf", note: "Slab method and worked examples; minimum GST ₹45" },
      { title: "RBL Bank: TCS on LRS", url: "https://www.rbl.bank.in/personal-banking/forex-services/tax-collected-at-source", note: "TCS rates by purpose; ₹10 lakh threshold; flat 2% on tour packages" },
      { title: "BookMyForex: New TCS rates on foreign remittances (Budget 2026)", url: "https://www.bookmyforex.com/blog/new-tcs-rate-on-foreign-remittances", note: "Reduced rates effective 1 April 2026; education loan remittances nil" },
      { title: "Bajaj Finserv: TCS on foreign remittance (updated November 2026)", url: "https://www.bajajfinserv.in/tcs-on-foreign-remittance", note: "Eligible TCS reduces final income-tax liability" },
      { title: "Upstox: TCS on foreign remittances", url: "https://upstox.com/learning-center/personal-finance/tcs-on-foreign-remittances/article-1667/", note: "International credit card spends outside LRS; debit and forex card spends within LRS" },
    ] },
  ],
};
