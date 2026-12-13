import type { Article } from "./types";

export const cryptoTaxIndia30PercentTdsLoss: Article = {
  slug: "crypto-tax-india-30-percent-tds-loss",
  title: "How Crypto Is Taxed in India: 30% Tax, 1% TDS and No Loss Set-Off",
  titleTag: "Crypto Tax in India 2026-27: 30% Tax, 1% TDS, Losses and Gifts Explained",
  metaDescription:
    "How India taxes crypto and other virtual digital assets: the flat 30% tax with only the purchase cost deductible, 1% TDS on sales, why losses can't be set off or carried forward, gifts, and the new section numbers under the Income-tax Act, 2025.",
  excerpt:
    "India taxes crypto profits at a flat 30%, allows no deduction except what you paid for the coin, ignores losses completely, and deducts 1% TDS on sales. Here's how it works, with a worked example and the new section numbers from April 2026.",
  topic: "bitcoin-and-crypto",
  datePublished: "2026-12-13",
  dateModified: "2026-12-13",
  readMinutes: 6,
  image: {
    src: "https://images.unsplash.com/photo-1518546305927-5a555bb7020d",
    alt: "A gold-coloured bitcoin coin",
    credit: "André François McKenzie",
    creditUrl: "https://unsplash.com/photos/iGYiBhdNTpE",
  },
  keywords: ["crypto tax india", "30% tax on crypto", "1% tds crypto", "crypto loss set off india", "virtual digital asset tax", "crypto tax income tax act 2025"],
  verifyNote:
    "Income Tax Department explainer 'Taxation of Virtual Digital Asset' (Jan 2026 PDF): VDA definition s.2(47A) includes crypto-assets, tokens, notified NFTs; excludes Indian/foreign currency, CBDC, gift cards/vouchers, reward points, subscriptions; s.115BBH 30% plus surcharge and cess, only cost of acquisition deductible, no set-off of any loss; s.194S 1% TDS on payments to residents; thresholds Rs 50,000 for specified individuals/HUFs (no business income, or turnover up to Rs 1 crore / professional receipts up to Rs 50 lakh), Rs 10,000 for others. incometaxindia.gov.in s.115BBH text: VDA loss not set off against any income and not carried forward. AAP Tax Law: 2025 Act mapping 2(47A)->2(111), 115BBH->194(1) Table Sl.4, 194S->393(1) Table Sl.8(vi) thresholds 393(4), 285BAA->509 (Form 167), gifts 56(2)(x)->92(2)(m); gifts from non-relatives taxed at slab if over Rs 50,000 in the year, relatives/marriage/inheritance exempt; Schedule VDA in ITR-2/ITR-3, each transfer separately; Form 167 for calendar 2026 due 31 May 2027. Calcguru/TaxGuru: rules same in substance from 1 Apr 2026, section numbers changed. Example computed by us; 4% health and education cess is the standard cess; surcharge not modelled. Not tax advice.",
  body: [
    { kind: "quote", text: "**In short:** profit from selling crypto (a **virtual digital asset**, or VDA) is taxed at a flat **30%**, plus surcharge where it applies and cess, whatever your income slab. Only the **cost of buying** the asset can be deducted. A **loss can't be set off** against any other income, not even another coin's gain, and **can't be carried forward**. When you sell, **1% TDS** is usually deducted from the sale value. From **1 April 2026** these rules sit in the **Income-tax Act, 2025**, with new section numbers but the same substance." },

    { kind: "h2", text: "What counts as a virtual digital asset" },
    { kind: "p", text: "The Income Tax Department's definition covers **crypto-assets** (value recorded on a cryptographically secured distributed ledger, such as bitcoin), other cryptographic tokens, and notified NFTs. It **excludes** Indian and foreign currency, the RBI's digital rupee (CBDC), gift cards and vouchers, reward points, and website or app subscriptions." },

    { kind: "h2", text: "The 30% tax" },
    { kind: "ul", items: [
      "**Rate:** a flat **30%** on the gain, plus surcharge (for higher incomes) and cess. Your income slab doesn't matter, and the basic exemption limit doesn't reduce it.",
      "**Only the purchase cost is deductible.** Exchange fees, internet costs, interest on borrowed money and other expenses can't be claimed.",
      "**Every transfer counts:** selling for rupees, swapping one coin for another, or spending crypto on something.",
    ] },

    { kind: "h2", text: "Losses: why they don't help" },
    { kind: "p", text: "A loss on a crypto transfer **cannot be set off against any other income**: not salary, not capital gains, not a gain on another coin. It also **cannot be carried forward** to later years. So you pay tax on each profitable sale even if your crypto holdings lost money overall in the year." },

    { kind: "h3", text: "A worked example" },
    { kind: "p", text: "Our calculation. In one year you sell two coins:" },
    { kind: "table", headers: ["Coin", "Bought for", "Sold for", "Result", "Tax treatment"], rows: [
      ["Coin A", "₹1,00,000", "₹1,50,000", "Gain ₹50,000", "Taxed at 30% = ₹15,000, plus 4% cess = ₹15,600"],
      ["Coin B", "₹80,000", "₹40,000", "Loss ₹40,000", "Ignored: no set-off, no carry forward"],
    ] },
    { kind: "p", text: "Overall you made just ₹10,000, but you owe about **₹15,600** (before any surcharge). The 1% TDS deducted on the sales (₹1,500 on coin A, ₹400 on coin B) counts towards your tax when you file." },

    { kind: "h2", text: "The 1% TDS" },
    { kind: "p", text: "Whoever pays for a crypto transfer to a resident must deduct **1% TDS** on the sale value. On Indian exchanges the exchange usually handles it. TDS doesn't apply when the year's payments by the buyer stay within these limits:" },
    { kind: "table", headers: ["Who pays", "No TDS up to"], rows: [
      ["An individual or HUF with no business income, or business turnover up to ₹1 crore (professional receipts up to ₹50 lakh)", "₹50,000 a year"],
      ["Anyone else", "₹10,000 a year"],
    ] },
    { kind: "p", text: "TDS is charged on the **sale value**, not the profit, so it's deducted even when you sell at a loss. You can claim it back against your tax, or as a refund, in your return." },

    { kind: "h2", text: "Gifts of crypto" },
    { kind: "p", text: "Crypto received from a **relative**, on **marriage** or by **inheritance** isn't taxed. Crypto gifts from others are taxed at your **slab rate** if their total value in the year is more than **₹50,000**. When you later sell gifted crypto, the 30% tax applies to the gain." },

    { kind: "h2", text: "Old and new section numbers" },
    { kind: "p", text: "Tax year 2026-27 is the first under the Income-tax Act, 2025. The crypto rules carried over unchanged in substance:" },
    { kind: "table", headers: ["Rule", "Income-tax Act, 1961", "Income-tax Act, 2025"], rows: [
      ["Definition of VDA", "Section 2(47A)", "Section 2(111)"],
      ["30% tax and no loss set-off", "Section 115BBH", "Section 194(1), Table S. No. 4"],
      ["1% TDS on transfer", "Section 194S", "Section 393(1), Table S. No. 8(vi)"],
      ["Exchanges' reporting", "Section 285BAA", "Section 509 (Form 167)"],
      ["Gifts", "Section 56(2)(x)", "Section 92(2)(m)"],
    ] },

    { kind: "h2", text: "Reporting in your return" },
    { kind: "ul", items: [
      "Report each transfer separately in **Schedule VDA** of ITR-2 or ITR-3, with the dates of buying and selling, the cost and the sale value. Don't net gains against losses.",
      "Match the TDS shown in your Form 26AS or AIS with your exchange's statements.",
      "Exchanges must also report users' crypto transactions to the tax department. The first annual reports under the new Form 167, for calendar year 2026, are due by **31 May 2027**.",
    ] },

    { kind: "faq", items: [
      { q: "What is the tax rate on crypto in India?", a: "A flat 30% on the gain from each transfer, plus surcharge where it applies and cess, regardless of your income slab. Only the cost of buying the asset can be deducted." },
      { q: "Can I set off crypto losses?", a: "No. A loss on a crypto transfer can't be set off against any other income, including gains on other crypto, and can't be carried forward to later years." },
      { q: "Is TDS deducted when I sell crypto at a loss?", a: "Yes, usually. The 1% TDS is on the sale value, not the profit. You can adjust it against your tax or claim a refund when you file your return." },
      { q: "Did the crypto tax change from April 2026?", a: "Only the section numbers changed, because the Income-tax Act, 2025 replaced the 1961 Act from tax year 2026-27. The 30% tax, the no-set-off rule and the 1% TDS continue." },
      { q: "Is crypto received as a gift taxed?", a: "Not if it comes from a relative, on marriage or by inheritance. From others, it's taxed at your slab rate if the year's total is more than ₹50,000." },
    ] },

    { kind: "sources", items: [
      { title: "Income Tax Department: Taxation of Virtual Digital Assets (PDF)", url: "https://www.incometaxindia.gov.in/documents/20117/42998/Taxation-of-Virtual-Digital-Asset-VDA_2026-01-06_06-43-57_cfe04a_en.pdf/153706c8-7b5c-77d4-fc56-624c50ece1b0", note: "Definition, 30% tax, deductions, TDS rate and thresholds" },
      { title: "Income Tax Department: Section 115BBH, tax on income from virtual digital asset", url: "https://www.incometaxindia.gov.in/w/section-115bbh-5", note: "No set-off or carry forward of VDA losses" },
      { title: "AAP Tax Law: Crypto and VDA tax under the Income-tax Act, 2025", url: "https://www.aaptaxlaw.com/income-tax-act-2025/crypto-vda-tax-income-tax-act-2025-section-194-tds-393-reporting-509.html", note: "New section numbers, gifts, Schedule VDA and Form 167 dates" },
      { title: "TaxGuru: Crypto tax for tax year 2026-27 under the Income-tax Act, 2025", url: "https://taxguru.in/?p=1108902", note: "Tax year 2026-27 is the first under the new Act; loss rules" },
    ] },
  ],
};
