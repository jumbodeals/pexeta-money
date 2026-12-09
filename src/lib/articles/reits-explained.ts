import type { Article } from "./types";

export const reitsExplained: Article = {
  slug: "reits-explained",
  title: "REITs Explained: How They Work, What They Pay and How Payouts Are Taxed",
  titleTag: "REITs in India Explained: Rules, Payouts & Tax on Distributions (2026-27)",
  metaDescription:
    "What a REIT is, the SEBI rules on what it can own and how much it must pay out, how a REIT payout is split into dividend, interest, rent and repayment of capital, and how each part and your capital gains are taxed in 2026-27.",
  excerpt:
    "A REIT lets you own a slice of rent-earning buildings through units that trade on the stock exchange. Here's what SEBI requires a REIT to own and pay out, why each payout comes in several parts, and how each part is taxed from tax year 2026-27.",
  topic: "real-estate-investment",
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  readMinutes: 6,
  image: {
    src: "https://images.unsplash.com/photo-1763887427912-18fc57f4cb88",
    alt: "A modern building with large windows surrounded by trees",
    credit: "Murphy Fang",
    creditUrl: "https://unsplash.com/photos/modern-building-with-large-windows-and-trees-b2CVNv3gqUc",
  },
  keywords: ["what is reit", "reit taxation india", "reit dividend tax", "tds on reit dividend", "reit distribution components", "sm reit", "reit capital gains tax"],
  verifyNote:
    "SEBI REIT Regulations 2014, Reg 18: min 80% of value in completed rent/income-generating properties, min 90% of NDCF distributed, asset value at least Rs 500 crore (AZB & Partners Q&A; SEBI circular 6 Dec 2023 on NDCF at trust and HoldCo/SPV level; IBEF). SM REITs Rs 50 crore to under Rs 500 crore, min investment Rs 10 lakh, and minimum lot of one unit for REITs: reused from alternatives.ts sources (SEBI investor education, Deloitte, Zerodha Varsity). Tax for TY 2026-27: TaxGuru, Dr Suresh Surana, 24 Nov 2026 (Schedule V Table Sl. 5 ITA 2025 dividend exemption via Taxation and Other Laws (Amendment) Act 2026; interest and rent at slab; repayment of capital not taxable up to issue price, reduces cost, excess taxable; STCG 20% s.196, LTCG 12.5% above Rs 1.25 lakh s.198). No TDS on qualifying dividends: CBDT Notification 157/2026 dated 30 Nov 2026 under s.393(1) (Business Today 1 Dec 2026; TaxGuru; Angel One), conditional on SPV tax option. TDS rates on interest/rent not stated: no reliable 2026-27 source found, so left out.",
  body: [
    { kind: "quote", text: "**In short:** a **REIT (Real Estate Investment Trust)** owns rent-earning buildings, mostly offices, and its units trade on the stock exchange like shares. SEBI requires a REIT to keep at least **80%** of its assets in completed, income-generating property and to pay out at least **90%** of its distributable cash. Each payout is split into **dividend, interest, rent and repayment of capital**, and each part is taxed differently: from tax year 2026-27, qualifying dividends are **tax-free with no TDS**, while interest and rent are **taxed at your slab rate**." },

    { kind: "h2", text: "What a REIT is" },
    { kind: "p", text: "A REIT is a trust that pools investors' money to own large, finished commercial properties. The properties are usually held through companies called **special purpose vehicles (SPVs)**. Tenants pay rent to the SPVs, and the cash flows up to the REIT and then to unitholders. REITs are regulated by SEBI under the **SEBI (Real Estate Investment Trusts) Regulations, 2014**." },
    { kind: "p", text: "Listed REIT units are bought and sold through a demat and trading account, and the minimum you can buy is **one unit**. SEBI also allows **Small and Medium REITs (SM REITs)** for smaller properties worth **₹50 crore to under ₹500 crore**; these need a minimum investment of **₹10 lakh**. See our [demat account guide](/learn/demat-account-explained) if you don't have one yet." },

    { kind: "h2", text: "The SEBI rules that shape a REIT" },
    { kind: "table", headers: ["Rule", "What it requires"], rows: [
      ["What it owns", "At least 80% of the REIT's asset value in completed, rent- or income-generating properties"],
      ["What it pays out", "At least 90% of net distributable cash flow to unitholders, worked out at both the trust and the SPV level"],
      ["Size", "Assets worth at least ₹500 crore (SM REITs: ₹50 crore to under ₹500 crore)"],
      ["Minimum investment", "One unit for listed REITs; ₹10 lakh for SM REITs"],
    ] },
    { kind: "p", text: "Because most of the cash has to be paid out, a REIT behaves more like an income investment than a growth stock. The payout depends on the rents the buildings earn, so occupancy and lease renewals matter." },

    { kind: "h2", text: "Why a REIT payout comes in parts" },
    { kind: "p", text: "A REIT does not pay one kind of income. Each distribution statement splits the payout into components, and you are taxed on each one separately:" },
    { kind: "ul", items: [
      "**Dividend:** profit paid by the SPVs as dividend and passed on to you.",
      "**Interest:** interest the SPVs pay the REIT on loans it has given them.",
      "**Rental income:** rent from properties the REIT holds directly.",
      "**Repayment of capital (or debt):** part of your invested money being returned, not income.",
    ] },
    { kind: "p", text: "The split changes from payout to payout and from REIT to REIT, so check the distribution statement each time instead of assuming the whole amount is taxed one way." },

    { kind: "h2", text: "How each part is taxed (tax year 2026-27)" },
    { kind: "table", headers: ["Component", "Tax for a resident individual", "TDS"], rows: [
      ["Dividend", "Exempt, for qualifying dividends from the SPVs", "None on qualifying dividends from 30 November 2026"],
      ["Interest", "Taxed at your slab rate", "May be deducted by the REIT"],
      ["Rental income", "Taxed at your slab rate", "May be deducted by the REIT"],
      ["Repayment of capital", "Not taxed up to the units' original issue price; it reduces your cost of the units. Any excess is taxed as income.", "—"],
    ] },
    { kind: "p", text: "The dividend exemption comes from the **Taxation and Other Laws (Amendment) Act, 2026**, which amended Schedule V of the **Income-tax Act, 2025** so that SPV dividends stay exempt even when the SPV has opted for the lower corporate tax rate. CBDT then issued **Notification No. 157/2026 dated 30 November 2026**, removing TDS under Section 393(1) on such dividends from tax year 2026-27, provided the SPV meets the specified tax condition." },

    { kind: "h2", text: "Tax when you sell REIT units" },
    { kind: "table", headers: ["Holding period", "Tax"], rows: [
      ["12 months or less", "Short-term capital gain, taxed at **20%**"],
      ["More than 12 months", "Long-term capital gain, taxed at **12.5%** on gains above **₹1.25 lakh** a year, without indexation"],
    ] },
    { kind: "p", text: "These rates apply to listed units sold on the exchange where securities transaction tax is paid. Because repayment of capital lowers your cost of the units, it also raises the capital gain when you sell." },
    { kind: "p", text: "For how REITs compare with buying property directly, including stamp duty and capital gains on land and buildings, see our [real estate investment quick facts](/topics/real-estate-investment)." },

    { kind: "faq", items: [
      { q: "Is REIT dividend taxable in India?", a: "From tax year 2026-27, qualifying dividends a REIT passes on from its SPVs are exempt for unitholders, and CBDT has removed TDS on them from 30 November 2026. The interest and rent parts of the same payout are still taxed at your slab rate." },
      { q: "How much do REITs have to pay out?", a: "SEBI rules require a REIT to distribute at least 90% of its net distributable cash flow to unitholders." },
      { q: "What is the minimum investment in a REIT?", a: "One unit for a listed REIT, bought through a demat account. Small and Medium REITs need a minimum of ₹10 lakh." },
      { q: "Is repayment of capital from a REIT taxable?", a: "Not up to the original issue price of the units; it reduces your cost of acquisition instead. Any amount above that is taxed as income." },
      { q: "How are gains on selling REIT units taxed?", a: "Units held for 12 months or less: 20%. Units held longer: 12.5% on gains above ₹1.25 lakh a year." },
    ] },

    { kind: "sources", items: [
      { title: "TaxGuru: REIT taxation for tax year 2026-27 (Dr Suresh Surana, 24 November 2026)", url: "https://taxguru.in/?p=1104979", note: "Tax on each distribution component and on capital gains" },
      { title: "TaxGuru: CBDT notifies no TDS on eligible business trust dividend income for tax year 2026-27", url: "https://taxguru.in/?p=1107794", note: "Notification No. 157/2026 dated 30 November 2026" },
      { title: "Business Today: REIT, InvIT investors get TDS relief on dividend income (1 December 2026)", url: "https://www.businesstoday.in/personal-finance/tax/story/reit-invit-investors-get-tds-relief-on-dividend-income-who-qualifies-for-the-tax-exemption-570463-2026-12-01", note: "No TDS from tax year 2026-27, subject to SPV conditions" },
      { title: "Angel One: Government exempts specified REIT and InvIT dividend distributions from TDS (1 December 2026)", url: "https://www.angelone.in/news/personal-finance/government-exempts-specified-reit-and-invit-dividend-distributions-from-tds" },
      { title: "AZB & Partners: Key regulatory requirements for a REIT in India", url: "https://www.azbpartners.com/bank/qa-key-requirements-for-a-real-estate-investment-trust-in-india-key-regulatory-requirements/", note: "80% investment rule, 90% distribution, ₹500 crore asset value" },
      { title: "SEBI circular (6 December 2023): REIT net distributable cash flow", url: "https://nsearchives.nseindia.com/web/sites/default/files/inline-files/SEBI%20Circular_06122023_REITs.PDF", note: "90% distribution at trust and HoldCo/SPV level" },
      { title: "SEBI investor education: REITs", url: "https://investor.sebi.gov.in/pdf/reference-material/ppt/PPT-10%20Updated%20PPT%20on%20REITs_approved%2030%20Sep%202022.pdf" },
      { title: "Deloitte: Regulations for Small and Medium REITs notified (March 2024)", url: "https://www2.deloitte.com/content/dam/Deloitte/in/Documents/tax/in-tax-gbt-regulations-for-small-and-medium-real-estate-investment-trusts-noexp.pdf" },
      { title: "Zerodha Varsity: Small and Medium REITs explained", url: "https://zerodha.com/z-connect/varsity/small-and-medium-reits-explained-a-new-investment-option-for-indian-investors" },
    ] },
  ],
};
