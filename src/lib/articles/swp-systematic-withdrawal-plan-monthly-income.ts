import type { Article } from "./types";

export const swpSystematicWithdrawalPlanMonthlyIncome: Article = {
  slug: "swp-systematic-withdrawal-plan-monthly-income",
  title: "SWP Explained: How to Draw a Monthly Income From a Mutual Fund, and How It's Taxed",
  titleTag: "SWP Explained: Monthly Income From Mutual Funds and SWP Tax (2026)",
  metaDescription:
    "A systematic withdrawal plan (SWP) redeems mutual fund units at regular intervals to pay you a set amount. How it works, how only the gain in each withdrawal is taxed, the risk of running the corpus down, and how SWP compares with IDCW and FDs.",
  excerpt:
    "An SWP is the reverse of an SIP: instead of investing a fixed sum every month, the fund pays one out by selling some of your units. Here is how it works, why it can be tax-efficient, and the one risk to watch: withdrawing faster than the fund earns.",
  topic: "mutual-funds",
  datePublished: "2026-12-21",
  dateModified: "2026-12-21",
  readMinutes: 5,
  image: {
    src: "https://images.unsplash.com/photo-1709740066293-e9b3b4a0386b",
    alt: "Two people sitting on a wall looking out at the sea",
    credit: "Aakash Goel",
    creditUrl: "https://unsplash.com/photos/two-people-sitting-on-a-wall-looking-out-at-the-ocean-g9Twqx4LBWI",
  },
  keywords: [
    "swp mutual fund",
    "systematic withdrawal plan explained",
    "swp tax",
    "monthly income from mutual fund",
    "swp vs idcw",
    "swp vs fd",
  ],
  verifyNote:
    "Plan sheet row 37 (21 Dec 2026). SWP definition: redeems units at applicable NAV at regular intervals, proceeds to registered bank account (Bajaj AMC citing AMFI-hosted SAI; Groww; Nippon India MF). Fixed amount or units; monthly/quarterly/annual; may modify/stop; exit load may apply (Bajaj Finserv, FundsIndia). Corpus depletes if withdrawals exceed returns (Groww). SWP not assured return (distributor disclaimer — not used). Tax: only capital-gain portion taxed; equity funds STCG 20% (≤12 months), LTCG 12.5% above ₹1.25 lakh a year (>12 months); debt funds bought on/after 1 Apr 2023 at slab; IDCW taxed at slab as other income (DSP MF, ClearTax, Aditya Birla Capital, Tata MF). Units redeemed first-in-first-out not claimed. TDS not covered. Example is arithmetic (NAV 50 cost, 80 current). No return assumptions.",
  body: [
    { kind: "quote", text: "**In short:** A **systematic withdrawal plan (SWP)** tells a mutual fund to **redeem enough units** every month (or quarter) to pay you a set amount, while the rest stays invested. Because each payout is a **partial sale**, only the **gain** inside it is taxed, not the whole amount. The risk: if you withdraw faster than the fund earns, the corpus **shrinks** and can run out." },

    { kind: "h2", text: "How an SWP works" },
    { kind: "ol", items: [
      "You hold units in a mutual fund, usually a lump sum invested earlier.",
      "You set an amount (or number of units), a frequency (monthly, quarterly or yearly) and a date.",
      "On each date the fund sells units worth that amount at the day's NAV and pays the money to your registered bank account.",
      "The remaining units stay invested and move with the market. You can change or stop the SWP; an exit load may apply on early withdrawals, depending on the scheme.",
    ] },

    { kind: "h2", text: "How SWP is taxed" },
    { kind: "p", text: "Each withdrawal is a sale of units, so it is taxed as **capital gains**, and only on the **profit** in the units sold. The part that is your own money coming back is not taxed." },
    { kind: "table", headers: ["Fund type", "Held", "Tax on the gain"], rows: [
      ["Equity funds", "12 months or less", "20% short-term capital gains"],
      ["Equity funds", "More than 12 months", "12.5% long-term capital gains on gains above ₹1.25 lakh in a year"],
      ["Debt funds bought on or after 1 April 2023", "Any period", "Your income-tax slab rate"],
    ] },
    { kind: "p", text: "**Example:** you bought units at a NAV of ₹50 and the NAV is now ₹80. A ₹10,000 withdrawal sells ₹10,000 ÷ ₹80 = 125 units. Their cost was 125 × ₹50 = ₹6,250, so **₹3,750 is gain** and ₹6,250 is your own money back. Only the ₹3,750 counts as capital gain. In an equity fund held over a year, it is tax-free until your total long-term gains for the year cross ₹1.25 lakh." },

    { kind: "h2", text: "SWP compared with IDCW and FD interest" },
    { kind: "table", headers: ["", "SWP", "IDCW (dividend) option", "FD interest"], rows: [
      ["Who decides the amount", "You", "The fund", "Fixed by the bank"],
      ["What is taxed", "Only the gain in units sold", "The whole payout, at your slab rate", "The whole interest, at your slab rate"],
      ["Capital", "Falls as units are sold; rises or falls with the market", "Stays as units, NAV drops by the payout", "Stays intact"],
    ] },

    { kind: "h2", text: "The risk to watch" },
    { kind: "p", text: "An SWP pays the same amount whether the market is up or down. In a falling market, more units have to be sold for the same rupees, and if withdrawals keep running ahead of the fund's returns, the corpus **depletes** over time. The SWP itself doesn't guarantee any return." },

    { kind: "h2", text: "What it means for you" },
    { kind: "ul", items: [
      "**Pick the fund for the job.** Equity funds swing more; debt and hybrid funds are steadier but taxed differently.",
      "**Wait out exit loads** and, in equity funds, 12 months, so withdrawals fall under the lower long-term rate.",
      "**Keep the withdrawal rate modest** relative to the corpus, and review it each year.",
      "**Track your yearly long-term gains** against the ₹1.25 lakh exemption.",
    ] },

    { kind: "faq", items: [
      { q: "What is an SWP in mutual funds?", a: "A facility that redeems a set amount or number of units from your mutual fund at regular intervals and pays the money to your bank account, while the rest stays invested." },
      { q: "Is SWP income taxable?", a: "Only the capital gain in each withdrawal is taxed. In equity funds held over 12 months, long-term gains are taxed at 12.5% above ₹1.25 lakh a year; under 12 months, 20%. Debt funds bought on or after 1 April 2023 are taxed at your slab rate." },
      { q: "Is SWP better than the dividend (IDCW) option?", a: "With IDCW the whole payout is taxed at your slab rate and the fund decides the amount. With SWP you choose the amount and only the gain portion is taxed." },
      { q: "Can my money run out with an SWP?", a: "Yes, if withdrawals are larger than what the fund earns over time, the corpus falls and can be used up." },
    ] },

    { kind: "sources", items: [
      { title: "Bajaj Finserv AMC: What is SWP in mutual funds", url: "https://www.bajajamc.com/knowledge-centre/what-is-systematic-withdrawal-plan-swp", note: "Units redeemed at applicable NAV (citing AMFI-hosted SAI provisions)" },
      { title: "Groww: SWP meaning and how it works", url: "https://groww.in/blog/swp-systematic-withdrawal-plan/", note: "Corpus depletion risk" },
      { title: "Bajaj Finserv: Systematic Withdrawal Plan", url: "https://www.bajajfinserv.in/investments/systematic-withdrawal-plan", note: "Fixed amount or units; exit load" },
      { title: "DSP Mutual Fund: How SWP is taxed in mutual funds", url: "https://www.dspim.com/knowledge-hub/personal-finance-guide/capital-gains-filing-in-india-what-to-report-where-and-how/how-swp-is-taxed-in-mutual-funds", note: "Only gains taxed; rates by fund type" },
      { title: "Aditya Birla Capital: Capital gains tax on mutual funds", url: "https://www.adityabirlacapital.com/abc-of-money/know-how-to-calculate-capital-gains-tax-on-your-mutual-fund-investments", note: "Rates for units sold on or after 23 July 2024; IDCW at slab" },
      { title: "ClearTax: How mutual funds are taxed", url: "https://cleartax.in/s/different-mutual-funds-taxed" },
    ] },
  ],
};
