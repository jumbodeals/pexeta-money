import type { Article } from "./types";

export const ncdsDebenturesExplained: Article = {
  slug: "ncds-debentures-explained",
  title: "Debentures and NCDs Explained: Coupons, Credit Ratings and Risks",
  titleTag: "NCDs Explained: Secured vs Unsecured, Credit Ratings, Tax (India 2026)",
  metaDescription:
    "How non-convertible debentures (NCDs) work in India: coupons, secured vs unsecured issues, what AAA to D credit ratings mean, public issues vs private placement, ₹10,000 face value, and how interest and gains are taxed.",
  excerpt:
    "An NCD is a loan you give a company for a fixed period, in return for a fixed interest rate. Here's how NCDs are issued and traded, what the credit rating tells you, how secured and unsecured issues differ, and how the interest is taxed.",
  topic: "debentures-and-bonds",
  datePublished: "2026-12-11",
  dateModified: "2026-12-11",
  readMinutes: 6,
  image: {
    src: "https://images.unsplash.com/photo-1565514158740-064f34bd6cfd",
    alt: "A pen beside coins on Indian rupee banknotes",
    credit: "rupixen",
    creditUrl: "https://unsplash.com/photos/gray-pen-beside-coins-on-indian-rupee-banknotes-pbgYcq3_Zx0",
  },
  keywords: ["ncd meaning", "non convertible debentures", "secured vs unsecured ncd", "ncd credit rating", "ncd taxation", "how to buy ncd"],
  verifyNote:
    "NCD definition, cannot convert to shares, public issue vs private placement, listed and tradable (Chittorgarh; Angel One; Fyers). Secured vs unsecured (5paisa; ICICI Direct; IIFL). Credit ratings by SEBI-registered agencies; AAA highest safety to D default; BBB and above investment grade (Chittorgarh; CRISIL; Bajaj Finserv; Upstox). Coupon inversely linked to rating (Business Standard 2020). Interest taxed at slab as income from other sources; no TDS on listed demat securities per s.193 (IIFL; Chittorgarh) - section reference omitted in body because Income-tax Act 2025 renumbered sections from Apr 2026. Budget 2024: listed debentures LTCG 12.5% after 12 months; unlisted debentures taxed at slab regardless of holding (Deloitte; Taxmann; TaxGuru). SEBI 3 Jul 2024: face value Rs 10,000 for privately placed listed debt (was Rs 1 lakh), conditions incl. merchant banker and plain vanilla (Taxmann; Khaitan; PTI/Udayavani); 18 Dec 2025 extended to zero-coupon (TaxGuru). DICGC cover is for bank deposits (5paisa comparison). IL&FS 2018 and DHFL 2019 defaults with investment-grade ratings (Upstox). No buy/sell advice; no current yields quoted.",
  body: [
    { kind: "quote", text: "**In short:** a **non-convertible debenture (NCD)** is a loan you give a company for a fixed period. The company pays a fixed **coupon** (interest) and returns your money at maturity; the debenture can't be turned into shares. NCDs are **secured** (backed by the company's assets) or **unsecured**, and each issue carries a **credit rating** from AAA (highest safety) to D (default). Interest is taxed at your **income-tax slab rate**. Unlike bank deposits, NCDs have no deposit insurance." },

    { kind: "h2", text: "How an NCD works" },
    { kind: "ul", items: [
      "**Coupon:** the interest rate the company promises, paid monthly, yearly or cumulatively at maturity, depending on the option you choose.",
      "**Tenure:** fixed at issue, commonly from 1 to 10 years.",
      "**Maturity:** you get the face value back at the end, plus any interest still due.",
      "**Non-convertible:** unlike convertible debentures, it can't be exchanged for the company's shares.",
    ] },

    { kind: "h2", text: "How NCDs are issued" },
    { kind: "table", headers: ["Route", "Who can buy", "What to know"], rows: [
      ["Public issue (\"NCD IPO\")", "Anyone, through a broker or the bank's ASBA facility", "Open for a set period, then listed on NSE or BSE"],
      ["Private placement", "Mainly institutions; individuals through bond platforms once listed", "Since 3 July 2024, SEBI lets listed privately placed debt be issued at a face value of ₹10,000, down from ₹1 lakh"],
      ["Buying on the exchange", "Anyone with a demat and trading account", "Listed NCDs trade like shares; the price can be above or below face value, and some trade thinly"],
    ] },
    { kind: "p", text: "You need a [demat account](/learn/demat-account-explained) to hold listed NCDs." },

    { kind: "h2", text: "Secured vs unsecured" },
    { kind: "table", headers: ["", "Secured NCD", "Unsecured NCD"], rows: [
      ["Backed by", "Specific assets of the company", "Only the company's promise to pay"],
      ["If the company fails", "Holders have a claim on the assets backing the issue", "No collateral: holders rely on the company's ability to pay"],
      ["Coupon", "Usually a little lower", "Usually higher, to pay for the extra risk"],
    ] },

    { kind: "h2", text: "What the credit rating tells you" },
    { kind: "p", text: "Every NCD issue is rated by a SEBI-registered agency such as CRISIL, ICRA or CARE. SEBI's standard long-term scale runs:" },
    { kind: "table", headers: ["Rating", "Meaning"], rows: [
      ["AAA", "Highest safety for timely payment; lowest credit risk"],
      ["AA", "High safety"],
      ["A", "Adequate safety"],
      ["BBB", "Moderate safety (lowest investment grade)"],
      ["BB", "Moderate risk of default"],
      ["B", "High risk of default"],
      ["C", "Very high risk of default"],
      ["D", "In default or expected to default"],
    ] },
    { kind: "p", text: "Ratings from AA to B carry a plus or minus to show finer differences. A higher coupon usually means a lower rating: the extra interest is payment for taking more risk. Ratings can change after issue, and investment-grade ratings are not a guarantee; IL&FS (2018) and DHFL (2019) both defaulted on bonds that were rated investment grade." },

    { kind: "h2", text: "The risks" },
    { kind: "ul", items: [
      "**Credit risk:** the company may delay or miss interest or repayment.",
      "**No deposit insurance:** DICGC insures bank deposits up to ₹5 lakh; NCDs aren't covered.",
      "**Liquidity:** listed NCDs can be sold before maturity, but some trade rarely, so you may have to accept a lower price.",
    ] },
    { kind: "p", text: "Compare with [fixed deposits](/learn/fixed-deposit-interest-tds-insurance), which carry deposit insurance up to ₹5 lakh per bank." },

    { kind: "h2", text: "How NCDs are taxed" },
    { kind: "table", headers: ["Income", "How it's taxed"], rows: [
      ["Interest (coupon)", "Added to your income and taxed at your slab rate. No TDS on listed NCDs held in demat form, but the interest is still taxable"],
      ["Gain on selling a listed NCD held more than 12 months", "Long-term capital gain at 12.5% (from 23 July 2024)"],
      ["Gain on selling a listed NCD held 12 months or less", "Short-term capital gain at your slab rate"],
      ["Gain on an unlisted debenture", "Taxed at your slab rate, however long you held it (from 23 July 2024)"],
    ] },
    { kind: "calc", calc: "capital-gains-calculator", text: "Work out tax on selling listed debentures with the capital gains calculator" },

    { kind: "faq", items: [
      { q: "What is an NCD?", a: "A non-convertible debenture: a fixed-income security through which a company borrows from investors for a fixed period at a fixed interest rate. It can't be converted into shares." },
      { q: "Are NCDs safe?", a: "It depends on the issuer. Secured NCDs have a claim on the company's assets, and higher ratings indicate lower credit risk, but NCDs carry no deposit insurance and rated issuers have defaulted in the past." },
      { q: "Is TDS deducted on NCD interest?", a: "Not on listed NCDs held in demat form. The interest is still taxable at your slab rate." },
      { q: "What is the minimum investment in an NCD?", a: "It depends on the issue's face value and minimum application. For listed privately placed debt, SEBI has allowed a face value of ₹10,000 since July 2024." },
      { q: "Can I sell an NCD before maturity?", a: "Yes, if it is listed, by selling on the stock exchange, but trading in some NCDs is thin, so you may not get the price you want." },
    ] },

    { kind: "p", text: "*This article explains how NCDs work. It isn't a recommendation to buy or sell any NCD.*" },

    { kind: "sources", items: [
      { title: "Chittorgarh: NCD public issue explained / Introduction to NCD", url: "https://chittorgarh.com/article/ncd-public-issue-explained-with-examples/399", note: "Definition, public issue and private placement, secured and unsecured, slab-rate tax" },
      { title: "Chittorgarh: NCD credit rating and TDS", url: "https://www.chittorgarh.com/keyword/ncds-non-convertible-debentures/6/", note: "Rated by SEBI-registered agencies; no TDS, interest taxed at slab" },
      { title: "IIFL: Non-convertible debentures", url: "https://www.indiainfoline.com/personal-finance/ncd", note: "No TDS on listed demat securities; interest under 'other sources'" },
      { title: "5paisa Finschool: NCDs explained", url: "https://www.5paisa.com/finschool/non-convertible-debentures/", note: "Secured and unsecured NCDs; regulated by SEBI" },
      { title: "ICICI Direct: What are NCDs", url: "https://www.icicidirect.com/ilearn/personal-finance/articles/what-are-ncds", note: "Unsecured NCDs rely on credit ratings" },
      { title: "Fyers: Non-convertible debentures", url: "https://fyers.in/blog/non-convertible-debentures/", note: "Most NCDs listed on NSE and BSE" },
      { title: "IndiaBonds: What are NCDs", url: "https://www.indiabonds.com/bonduni/blogs/what-are-non-convertible-debentures-ncds/", note: "Tenure typically 1 to 10 years" },
      { title: "CRISIL: Rating scale", url: "https://crisil.com/en/home/our-businesses/ratings/new-products/insurance-hybrids/rating-scale.html", note: "AAA highest safety; scale definitions" },
      { title: "Bajaj Finserv: What is a CRISIL rating", url: "https://bajajfinserv.in/investments/what-is-crisil-rating", note: "SEBI's standard definitions from AAA to D" },
      { title: "Upstox: Credit ratings in debt mutual funds", url: "https://upstox.com/learning-center/mutual-funds/credit-ratings-in-debt-mutual-funds/article-1646/", note: "Plus and minus modifiers; BBB and above investment grade; IL&FS and DHFL defaults" },
      { title: "Business Standard: NCDs provide interest income, but look at the credit rating (2020)", url: "https://www.business-standard.com/article/finance/ncds-provide-interest-income-but-look-at-credit-rating-before-investing-120010901272_1.html", note: "Coupon inversely linked to rating" },
      { title: "Taxmann: SEBI reduces face value for private placement of debt securities to ₹10,000 (July 2024)", url: "https://www.taxmann.com/post/blog/sebi-reduces-face-value-for-private-placement-of-debt-securities-non-convertible-preference-shares-to-rs-10000/", note: "From ₹1 lakh to ₹10,000" },
      { title: "Khaitan & Co: Listed debt instruments, reduction in denomination", url: "https://khaitanco.com/thought-leaderships/Listed-Debt-Instruments-Reduction-in-Denomination-Permitted", note: "SEBI circular of 3 July 2024" },
      { title: "Deloitte: Budget 2024 changes to capital gains", url: "https://www2.deloitte.com/content/dam/Deloitte/in/Documents/tax/in-tax-m-n-a-proposals-union-budget-2024-noexp.pdf", note: "Listed debentures 12.5% LTCG after 12 months; unlisted debentures at normal rates" },
      { title: "Taxmann: Key amendments to capital gains under the Finance (No. 2) Act 2024", url: "https://www.taxmann.com/post/blog/key-amendments-to-capital-gains-provisions-under-the-finance-no-2-act", note: "Unlisted bonds and debentures taxed at applicable rates" },
      { title: "5paisa: NCD vs fixed deposit", url: "https://www.5paisa.com/marathi/stock-market-guide/generic/non-convertible-debenture", note: "Deposit insurance up to ₹5 lakh applies to deposits, not NCDs" },
    ] },
  ],
};
