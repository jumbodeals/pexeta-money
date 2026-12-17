import type { Article } from "./types";

export const sbiCardFuelTransportFeeDecember2026: Article = {
  slug: "sbi-card-fuel-transport-fee-december-2026",
  title: "SBI Card's New 1% Fee on Fuel and Transport Spends: Who Pays It and How It Works",
  titleTag: "SBI Card 1% Fee on Fuel Above ₹50,000 and Transport Above ₹30,000 (Dec 2026)",
  metaDescription:
    "From 1 December 2026, SBI Card charges 1% on fuel spends above ₹50,000 in a billing cycle and on transport payments above ₹30,000. How the fee is worked out, which merchant codes it covers, worked examples, and how it differs from the fuel surcharge.",
  excerpt:
    "From 1 December 2026, SBI credit cards carry a 1% fee on two kinds of spend: a single transport payment above ₹30,000, and total fuel spends above ₹50,000 in a billing cycle. Here is how each fee is worked out and who it affects.",
  topic: "money-basics",
  datePublished: "2026-12-17",
  dateModified: "2026-12-17",
  readMinutes: 5,
  image: {
    src: "https://images.unsplash.com/photo-1629241290025-6bb716261f5f",
    alt: "A person holding a fuel nozzle to a car at a petrol station",
    credit: "Erik Mclean",
    creditUrl: "https://unsplash.com/photos/person-fueling-car-at-gas-station-VtHK0R6sARg",
  },
  keywords: [
    "sbi card fuel fee december 2026",
    "sbi credit card transport fee",
    "sbi card 1 percent fee fuel 50000",
    "sbi card new charges",
    "credit card fuel transaction fee",
    "mcc 5541 5542",
  ],
  verifyNote:
    "Topical primer approved by Bala 17 Dec 2026. Notice dated 27 Oct 2026 on sbicard.com (Free Press Journal; Outlook Money; Business Today 30 Oct 2026). Exact notice wording quoted in Business Today: transport 1% of transaction amount on every transportation transaction (MCCs 4111, 4784, 4131) exceeding Rs 30,000; fuel: if total of all fuel transactions (MCCs 5172, 5541, 5542, 5983) in a billing cycle exceeds Rs 50,000, 1% on the total fuel spends. Examples Rs 35,000 -> Rs 350; Rs 55,000 fuel -> Rs 550 (Business Today); Rs 30,000 -> nil, Rs 30,001 -> Rs 300.01 (Goodreturns). MCC descriptions (Cardinsider). All SBI card variants (Outlook Money; Cardinsider). Taxes extra: 'along with applicable taxes' (News24), '1% fee plus applicable taxes' (Studycaller). Earlier: 1% on wallet loads and app-based education payments from 1 Nov 2025 (SBI Card customer notice page; Business Standard). AU Bank comparison from AU standalone transportation fees PDF (single txn > 10,000 or aggregate > 25,000 calendar month fuel). Fuel surcharge waiver is card-specific; not stated in figures here. No predictions.",
  body: [
    { kind: "quote", text: "**In short:** From **1 December 2026**, SBI Card charges a fee of **1%** on two kinds of credit card spend: any single **transport** payment above **₹30,000**, and **fuel** spends when their total in a billing cycle goes above **₹50,000**. For fuel, the 1% is charged on the **whole** fuel total for the cycle, not just the part above ₹50,000. Taxes apply on top. The change covers all SBI credit cards." },

    { kind: "h2", text: "What happened" },
    { kind: "p", text: "SBI Card published a customer notice dated **27 October 2026** on its website announcing the two fees, effective **1 December 2026**. Cardholders were also told by email. The notice applies to all SBI credit card variants." },

    { kind: "h2", text: "What the two fees are" },
    { kind: "table", headers: ["", "Transport fee", "Fuel fee"], rows: [
      ["When it applies", "A single transport payment above ₹30,000", "Total fuel spends in one billing cycle above ₹50,000"],
      ["Fee", "1% of that transaction", "1% of the total fuel spends in the cycle"],
      ["Counted per", "Each transaction separately", "Billing cycle (all fuel transactions added up)"],
      ["Merchant codes covered", "4111, 4784, 4131", "5172, 5541, 5542, 5983"],
      ["No fee if", "The payment is ₹30,000 or less", "The cycle's fuel total is ₹50,000 or less"],
    ] },
    { kind: "p", text: "Applicable taxes are charged on top of the fee." },

    { kind: "h2", text: "How the card company knows it's fuel or transport" },
    { kind: "p", text: "Every merchant that accepts cards is tagged with a **Merchant Category Code (MCC)** by the card network. SBI Card's notice identifies the payments by these codes:" },
    { kind: "ul", items: [
      "**Transport:** 4111 (local and suburban commuter transport), 4784 (tolls and bridge fees), 4131 (bus lines).",
      "**Fuel:** 5172 (petroleum products), 5541 (service stations), 5542 (automated fuel dispensers), 5983 (fuel dealers).",
    ] },
    { kind: "p", text: "So the fee depends on how the merchant is coded." },

    { kind: "h2", text: "Worked examples" },
    { kind: "formula", text: "Fuel fee = 1% × Total fuel spends in the billing cycle (only if the total is above ₹50,000)", note: "Transport fee = 1% × the transaction amount, for each transport payment above ₹30,000." },
    { kind: "table", headers: ["Spend", "Fee (before taxes)"], rows: [
      ["One transport payment of ₹30,000", "Nil"],
      ["One transport payment of ₹30,001", "₹300.01"],
      ["One transport payment of ₹35,000", "₹350"],
      ["Three transport payments of ₹20,000 each in a month", "Nil (each is below ₹30,000)"],
      ["Fuel spends of ₹50,000 in a cycle", "Nil"],
      ["Fuel spends of ₹55,000 in a cycle", "₹550 (1% of the full ₹55,000)"],
    ] },

    { kind: "h2", text: "How SBI Card's fees have changed" },
    { kind: "ul", items: [
      "**1 November 2025:** SBI Card started charging 1% on wallet loads and on education fees paid through third-party apps.",
      "**1 December 2026:** the 1% fee is extended to high-value transport payments and fuel spends above ₹50,000 a cycle.",
    ] },
    { kind: "p", text: "SBI Card isn't the only issuer with such a fee. AU Small Finance Bank, for example, charges 1% on fuel spends if a single fuel transaction exceeds ₹10,000 or the month's fuel total exceeds ₹25,000, under its published fee document." },

    { kind: "h2", text: "Is this the same as the fuel surcharge?" },
    { kind: "p", text: "No. The **fuel surcharge** is a separate charge on card payments at petrol pumps, and many cards offer a waiver of it within set limits. The new SBI Card fee is charged by the card company on high fuel spends in a billing cycle. Check your own card's terms for its surcharge waiver limits." },

    { kind: "h2", text: "What it means for you" },
    { kind: "ul", items: [
      "**Most cardholders won't pay it.** You pay only if your fuel spends on one SBI card cross ₹50,000 in a billing cycle, or a single transport payment crosses ₹30,000.",
      "**Who it affects:** people who fuel several vehicles on one card, small-business owners putting fleet fuel on a personal card, and anyone paying a large toll or travel bill in one go.",
      "**Check your statement.** The fee shows as a separate line along with taxes.",
      "**Know your billing cycle.** The ₹50,000 fuel limit runs from one statement date to the next, not the calendar month.",
    ] },

    { kind: "faq", items: [
      { q: "From when does SBI Card charge the 1% fuel and transport fee?", a: "From 1 December 2026, under a customer notice dated 27 October 2026." },
      { q: "Is the 1% fuel fee charged only on the amount above ₹50,000?", a: "No. Once your fuel spends in a billing cycle cross ₹50,000, the 1% is charged on the whole fuel total for that cycle. ₹55,000 of fuel spends means a ₹550 fee, plus taxes." },
      { q: "Is the ₹30,000 transport limit per month?", a: "No, it is per transaction. Only a single transport payment above ₹30,000 attracts the 1% fee." },
      { q: "Which SBI credit cards does this apply to?", a: "All SBI credit card variants, according to the notice." },
      { q: "Is GST charged on the fee?", a: "Yes, applicable taxes are charged on top of the 1% fee." },
    ] },

    { kind: "p", text: "*This article explains a published card fee change. It isn't advice on which card to use.*" },

    { kind: "sources", items: [
      { title: "Business Today: SBI Card to levy 1% fee on transport payments above ₹30,000, fuel spends over ₹50,000 (30 October 2026)", url: "https://www.businesstoday.in/personal-finance/story/sbi-card-to-levy-1-fee-on-transport-payments-above-rs30000-fuel-spends-over-rs50000-from-december-1-564529-2026-10-30", note: "Notice wording, MCC codes, examples" },
      { title: "Free Press Journal: 1% extra charge on fuel and transport from December 1 (29 October 2026)", url: "https://www.freepressjournal.in/business/sbi-credit-card-users-alert-1-extra-charge-on-fuel-and-transport-transactions-from-december-1", note: "Notice dated 27 October 2026" },
      { title: "Outlook Money: SBI Credit Card extra fee on fuel and transport spends", url: "https://www.outlookmoney.com/banking/sbi-credit-card-extra-fee-on-fuel-and-transport-spends-above-specified-limits-from-december-1", note: "Applies to all SBI credit card variants; per-transaction vs per-cycle" },
      { title: "Goodreturns: SBI credit card charges from December 1", url: "https://www.goodreturns.in/personal-finance/sbi-credit-card-charges-from-december-1-1-fee-on-fuel-spends-transportation-transactions-1549761.html", note: "₹30,000 and ₹30,001 examples" },
      { title: "Card Insider: SBI Card fees on high-value transportation and fuel transactions", url: "https://cardinsider.com/blog/sbi-card-fees-high-value-transportation-fuel-transactions/", note: "What each MCC covers" },
      { title: "News24: Major rule changes from December 1", url: "https://news24online.com/india/major-rule-changes-from-december-1-sbi-credit-cards-lpg-prices-aadhaar-and-more-check-full-list/957049/amp", note: "Fee plus applicable taxes" },
      { title: "SBI Card: Customer notices", url: "https://www.sbicard.com/en/customer-notices.page", note: "1% fee on wallet loads from 1 November 2025" },
      { title: "Business Standard: SBI Card to charge 1% on wallet top-ups, app-based education payments", url: "https://www.business-standard.com/finance/personal-finance/sbi-card-to-charge-1-on-wallet-top-ups-app-based-education-payments-125103000829_1.html", note: "November 2025 fees" },
      { title: "AU Small Finance Bank: Fuel and transportation fees document", url: "https://www.au.bank.in/pdf/credit-card/Standalone_Document-Transportation_Fees.pdf", note: "Comparison: 1% above ₹10,000 per transaction or ₹25,000 a month on fuel" },
    ] },
  ],
};
