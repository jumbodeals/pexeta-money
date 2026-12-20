import type { Article } from "./types";

export const p2pLendingRbiRulesLenders: Article = {
  slug: "p2p-lending-rbi-rules-lenders",
  title: "How P2P Lending Works in India, and RBI's Limits for Lenders",
  titleTag: "P2P Lending in India Explained: RBI Rules, ₹50 Lakh Cap and Risks (2026)",
  metaDescription:
    "How peer-to-peer lending works on RBI-registered NBFC-P2P platforms: the ₹50 lakh lender cap, ₹50,000 per borrower, 36-month loans, escrow and T+1 rules, why returns aren't assured and how interest is taxed.",
  excerpt:
    "P2P platforms let you lend directly to individual borrowers through an RBI-registered NBFC-P2P. The rules cap how much you can lend, keep money in escrow, and bar platforms from promising returns. Here is how it works and what you carry as the lender.",
  topic: "peer-to-peer-lending",
  datePublished: "2026-12-20",
  dateModified: "2026-12-20",
  readMinutes: 6,
  image: {
    src: "https://images.unsplash.com/photo-1729077537326-91749c1c9197",
    alt: "A person holding Indian rupee notes",
    credit: "Dileesh Kumar",
    creditUrl: "https://unsplash.com/photos/a-person-holding-a-bunch-of-money-in-their-hand-dBpPQnKhC7U",
  },
  keywords: [
    "p2p lending india",
    "rbi p2p lending rules",
    "p2p lending limit 50 lakh",
    "is p2p lending safe",
    "nbfc p2p",
    "p2p lending tax",
  ],
  verifyNote:
    "Plan sheet row 35 (20 Dec 2026). RBI (NBFC – P2P Lending Platform) Directions, 2025 (RBI/DOR/2025-26/370, 28 Nov 2025): lender cap ₹50 lakh across platforms consistent with net worth, CA net-worth certificate ≥₹50 lakh above ₹10 lakh (¶26); borrower cap ₹10 lakh (¶27); ₹50,000 per lender per borrower (¶28); max tenure 36 months (¶29); no credit enhancement/guarantee, lender bears entire loss (¶22(4)); unsecured loans only (¶22(5)); ≥2 escrow accounts via bank-promoted trustee, no cash (¶37); T+1 (¶38); lender approves each borrower, no closed-user-group matching (¶34, ¶36); fees fixed, not linked to repayment (¶35); disclosures incl. NPA, APR (¶40, ¶43); risk declaration, no assured returns or liquidity options (¶46); NOF ₹2 cr (¶13). 2024 review background (Business Standard). Interest taxed at slab (ClearTax). No return figures quoted.",
  body: [
    { kind: "quote", text: "**In short:** On a P2P platform you lend your own money to individual borrowers. The platform is only a **marketplace**: it **cannot guarantee** your money or **promise a return**, and **you bear any loss** if a borrower doesn't repay. RBI caps a lender at **₹50 lakh** across all platforms, **₹50,000** to any one borrower, and loans run for **up to 36 months**." },

    { kind: "h2", text: "What P2P lending is" },
    { kind: "p", text: "Peer-to-peer (P2P) lending matches people who want to lend with people who want to borrow, without a bank in between. In India, only a company registered with the RBI as a **Non-Banking Financial Company – Peer to Peer Lending Platform (NBFC-P2P)** may run such a platform. RBI's current rules are the **NBFC – P2P Lending Platform Directions, 2025**, issued on **28 November 2025**." },

    { kind: "h2", text: "How a P2P loan works" },
    { kind: "ol", items: [
      "**Borrowers list a request** with the amount and interest rate they seek. The platform shows lenders the borrower's details (with consent) and credit score.",
      "**You choose.** Each loan needs your approval of the borrower; the platform cannot match loans within a closed group.",
      "**Money moves through escrow,** held by a bank-promoted trustee. There must be separate escrow accounts for lenders' funds and borrowers' repayments, and no cash.",
      "**Funds don't sit idle:** money may stay in escrow for no more than one working day (T+1).",
      "**Borrowers repay** in instalments into escrow, which is passed on to you, minus the platform's fees.",
    ] },

    { kind: "h2", text: "RBI's limits" },
    { kind: "table", headers: ["Rule", "Limit"], rows: [
      ["Your total lending across all P2P platforms", "**₹50 lakh**, consistent with your net worth"],
      ["Lending above ₹10 lakh across platforms", "Needs a CA certificate showing net worth of at least **₹50 lakh**"],
      ["Your lending to any one borrower", "**₹50,000** across all platforms"],
      ["A borrower's total P2P loans", "**₹10 lakh** across all platforms"],
      ["Maximum loan tenure", "**36 months**"],
      ["Type of loan", "Unsecured (clean) loans only"],
    ] },

    { kind: "h2", text: "What a platform may not do" },
    { kind: "ul", items: [
      "**No guarantees.** It cannot provide or arrange credit enhancement or a guarantee, or take on credit risk itself. **Lenders bear the entire loss** of principal and interest.",
      "**No promised returns.** It cannot assure returns or recovery, or market P2P lending as an investment with **tenure-linked assured minimum returns** or **liquidity options**.",
      "**Fees can't depend on repayment.** Fees must be a fixed amount or a fixed share of the loan, disclosed upfront.",
      "**No lending its own money** through the platform, and no deposits.",
    ] },
    { kind: "p", text: "RBI tightened these rules in **August 2024** after finding some platforms acting more like deposit-takers, offering assured returns and early exits. The 2025 Directions carry those rules forward." },

    { kind: "h2", text: "What you must be told" },
    { kind: "ul", items: [
      "Before you lend: the borrower's details, amount and rate sought, credit score, and the loan's terms, including likely return, fees and taxes.",
      "You sign a **risk declaration** accepting that you could lose your entire principal.",
      "Platforms publish their **NPAs** (loans not being repaid) monthly, by age, and show interest rates as an **annual percentage rate (APR)**.",
    ] },

    { kind: "h2", text: "Tax on P2P interest" },
    { kind: "p", text: "Interest you earn is taxed as **income from other sources** at your income-tax slab rate. There is no special rate." },

    { kind: "h2", text: "What it means for you" },
    { kind: "ul", items: [
      "**Check the platform is an RBI-registered NBFC-P2P** before you sign up.",
      "**Read the NPA disclosures.** They show how often borrowers on that platform stop paying.",
      "**Treat any \"assured\" or \"fixed\" return or \"withdraw anytime\" offer as a warning sign.** RBI bars platforms from promoting these.",
      "**Money is locked in until borrowers repay,** for up to 36 months. Lend only what you won't need in that time.",
      "**Spread small amounts across many borrowers;** the ₹50,000 per-borrower cap is a limit, not a target.",
    ] },

    { kind: "faq", items: [
      { q: "Is P2P lending legal in India?", a: "Yes, through RBI-registered NBFC-P2P platforms, under the NBFC – P2P Lending Platform Directions, 2025." },
      { q: "How much can I lend on P2P platforms?", a: "Up to ₹50 lakh in total across all platforms, consistent with your net worth. Above ₹10 lakh you need a CA certificate showing a net worth of at least ₹50 lakh. You can lend at most ₹50,000 to any one borrower." },
      { q: "Does the platform guarantee my money?", a: "No. RBI bars platforms from giving guarantees or assuring returns. The lender bears the whole loss if a borrower defaults." },
      { q: "Can I withdraw my money early?", a: "Platforms may not offer liquidity options as an investment feature. Your money comes back as borrowers repay, over loans of up to 36 months." },
      { q: "How is P2P interest taxed?", a: "As income from other sources, at your slab rate." },
    ] },

    { kind: "p", text: "For a one-page summary of P2P rules and tax, see our [peer-to-peer lending quick facts](/topics/peer-to-peer-lending)." },

    { kind: "sources", items: [
      { title: "RBI: Reserve Bank of India (Non-Banking Financial Companies – Peer to Peer Lending Platform) Directions, 2025 (28 November 2025)", url: "https://rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=12934", note: "Limits, escrow, T+1, conduct and disclosure rules" },
      { title: "RBI: Review of Master Direction, NBFC-P2P Lending Platform (16 August 2024)", url: "https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12721" },
      { title: "Business Standard: RBI flags breach of regulations by some P2P platforms (August 2024)", url: "https://www.business-standard.com/finance/news/following-violations-in-nbfc-p2p-lending-platforms-rbi-revises-norms-124081601649_1.html" },
      { title: "ClearTax: Tax on peer-to-peer lending", url: "https://cleartax.in/s/tax-on-peer-to-peer-lending", note: "Interest taxed at slab rate" },
    ] },
  ],
};
