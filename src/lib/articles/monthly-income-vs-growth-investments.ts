import type { Article } from "./types";

export const monthlyIncomeVsGrowthInvestments: Article = {
  slug: "monthly-income-vs-growth-investments",
  title: "Monthly Income Investments vs Growth Investments: How They Differ and Which Suits You",
  titleTag: "Monthly Income vs Growth Investments: POMIS, SCSS, FD Payouts, SWP Explained",
  metaDescription:
    "Investments that pay you every month or quarter (POMIS, SCSS, FD interest payouts, SWP) versus ones that reinvest and grow (cumulative deposits, growth funds): how each works, current small savings rates, tax, and a worked ₹9 lakh example.",
  excerpt:
    "Some investments put money in your account every month; others keep reinvesting it so the pot grows. Here's how the two kinds work in India, what the post office schemes pay now, how they're taxed, and what you give up with each.",
  topic: "cash-and-savings",
  datePublished: "2026-12-13",
  dateModified: "2026-12-13",
  readMinutes: 7,
  image: {
    src: "https://images.unsplash.com/photo-1565374392032-8007fb37c26e",
    alt: "Indian ₹500 banknotes",
    credit: "rupixen",
    creditUrl: "https://unsplash.com/photos/LGM0PPU9Q4U",
  },
  keywords: ["monthly income investment india", "pomis vs fd", "scss quarterly interest", "swp vs fd", "regular income vs growth investment", "cumulative vs payout fd"],
  verifyNote:
    "Small savings rates Oct-Dec 2026 unchanged (Finance Ministry, 30 Sep 2026; Angel One, TaxGuru, Free Press Journal): POMIS 7.4%, SCSS 8.2%, NSC 7.7%, PPF 7.1%, 5-yr TD 7.5% (Calcguru/Richify). Count of unchanged quarters differs between outlets (9th vs 10th) so not stated. Next rates due by 31 Dec 2026 (Richify). BusinessToday: rates follow an indicative G-Sec-linked formula that govt need not follow mechanically; rate declared for a quarter applies to outstanding balance for PPF-type schemes (not stated for POMIS/SCSS - those lock the rate at deposit, per Airtel/Bajaj 'fixed at time of deposit'). POMIS: Rs 9 lakh single / Rs 15 lakh joint (up to 3 adults), min Rs 1,000, 5 years, no closure in 1st year (Policybazaar, ClearTax); limits doubled in Budget 2023-24 from 4.5/9 lakh (Shriram Life, BankBazaar). SCSS: 60+ (55-60 VRS/superannuation, 50+ defence), max Rs 30 lakh from 1 Apr 2023 (was 15 lakh), interest paid quarterly on 1 Apr/Jul/Oct/Jan, 5 yrs extendable by 3 (Policybazaar, Business Standard, Bajaj). SWP: redemption of units; only capital gains portion taxed; no TDS on SWP (DSP, Groww, ClearTax). FD/small savings interest taxed at slab (Calcguru). Calculations by us: Rs 9 lakh POMIS at 7.4% = Rs 5,550/month, Rs 3,33,000 over 5 yrs; Rs 9 lakh 5-yr TD at 7.5% compounded quarterly = Rs 13,04,953 at maturity (interest Rs 4,04,953); Rs 30 lakh SCSS at 8.2% = Rs 61,500/quarter. RBI repo hike to 6.00% on 4 Dec 2026 from existing pexeta.money repo article (Topical sheet).",
  body: [
    { kind: "quote", text: "**In short:** **income investments** pay you a fixed amount every month or quarter and keep your capital the same, such as the Post Office Monthly Income Scheme (**7.4%**, paid monthly) or the Senior Citizens' Savings Scheme (**8.2%**, paid quarterly). **Growth investments** reinvest what they earn, so the pot itself grows, such as a cumulative deposit or a growth mutual fund. Income options suit people who need cash flow, like retirees; growth options suit money you won't need for years. Interest from both kinds of deposit is taxed at your slab rate." },

    { kind: "h2", text: "What happened" },
    { kind: "p", text: "The government kept small savings interest rates **unchanged for October to December 2026**, with the Monthly Income Scheme at 7.4% and the Senior Citizens' Savings Scheme at 8.2%. Rates for January to March 2027 are due by 31 December. Earlier, on **4 December 2026**, the RBI raised the repo rate to **6%**, which can push up bank deposit rates (see [the repo rate explained](/learn/repo-rate-explained-rbi-hike-emi-fd)). Both matter most to people who live on interest." },

    { kind: "h2", text: "What the two kinds are" },
    { kind: "table", headers: ["", "Income (payout) investments", "Growth (cumulative) investments"], rows: [
      ["What you get", "A fixed amount every month, quarter or year", "Nothing until you withdraw or the term ends"],
      ["What happens to earnings", "Paid out to you", "Reinvested, so they earn too"],
      ["Your capital", "Stays the same", "Grows over time"],
      ["Examples", "POMIS, SCSS, FD with monthly or quarterly interest payout, SWP from a mutual fund", "Cumulative FD or time deposit, NSC, PPF, growth option of mutual funds"],
      ["Best for", "Regular expenses: retirement, rent, school fees", "Goals years away: retirement saving, a child's education"],
    ] },

    { kind: "h2", text: "The main income options in India" },
    { kind: "table", headers: ["Option", "Payout", "Rate / return", "Limit", "Who can invest"], rows: [
      ["Post Office Monthly Income Scheme (POMIS)", "Monthly", "7.4% (Oct–Dec 2026)", "₹9 lakh single, ₹15 lakh joint", "Any resident adult; 5-year term"],
      ["Senior Citizens' Savings Scheme (SCSS)", "Quarterly (1 Apr, Jul, Oct, Jan)", "8.2% (Oct–Dec 2026)", "₹30 lakh per person", "60 and above (some retirees from 55, defence from 50); 5 years, extendable"],
      ["Bank FD with payout", "Monthly or quarterly", "Set by each bank", "No limit", "Anyone"],
      ["SWP from a mutual fund", "Monthly, quarterly or yearly (you choose)", "Not fixed: depends on the fund", "No limit", "Anyone with a fund holding"],
    ] },
    { kind: "p", text: "POMIS and SCSS are government-backed small savings schemes. An **SWP (systematic withdrawal plan)** sells a fixed amount of your mutual fund units on a set date, so the income comes from your own capital and its gains, and its value can fall." },

    { kind: "h2", text: "What moves the payouts" },
    { kind: "ul", items: [
      "**Small savings rates** are reviewed every quarter by the government, using a formula linked to government bond yields, though it doesn't have to follow the formula. POMIS and SCSS pay the rate fixed when you invest for the full term.",
      "**Bank FD rates** move with the RBI's policy rate and each bank's need for deposits.",
      "**SWP income** depends on how the fund performs: a fixed withdrawal from a falling fund eats into more units.",
    ] },

    { kind: "h2", text: "How they're taxed" },
    { kind: "ul", items: [
      "**Interest from POMIS, SCSS and FDs** is added to your income and taxed at your slab rate, every year, whether or not you spend it.",
      "**SWP:** each withdrawal is a sale of units, so only the **gain** in it is taxed as capital gains, not the part that's your original money. No TDS is deducted on an SWP.",
      "**Cumulative deposits:** the interest is still taxable each year as it accrues, even though you don't receive it.",
    ] },

    { kind: "h2", text: "A worked example: ₹9 lakh for 5 years" },
    { kind: "p", text: "Our calculations, at the October to December 2026 rates:" },
    { kind: "table", headers: ["Choice", "What you get", "After 5 years"], rows: [
      ["POMIS (income)", "₹5,550 every month", "₹3,33,000 received as income, plus your ₹9 lakh back"],
      ["5-year post office time deposit at 7.5%, compounded quarterly (growth)", "Nothing until maturity", "About ₹13.05 lakh: ₹4.05 lakh of interest"],
    ] },
    { kind: "p", text: "The growth option ends about **₹72,000 higher** because its interest earns interest. The income option gives you money to spend along the way. Neither is better in itself: it depends on whether you need the cash every month." },

    { kind: "h2", text: "History" },
    { kind: "ul", items: [
      "In the **2023-24 Budget**, the POMIS limit was doubled from ₹4.5 lakh to ₹9 lakh for a single account, and from ₹9 lakh to ₹15 lakh for a joint account.",
      "The SCSS limit was raised from ₹15 lakh to **₹30 lakh** from 1 April 2023.",
      "SCSS has paid 8.2% since April 2023.",
    ] },

    { kind: "h2", text: "What it means for you" },
    { kind: "ol", items: [
      "**Match the payout to a real expense.** Choose income options for money you need to live on; keep money for later goals in growth options.",
      "**Remember payouts stay fixed in rupees** while prices rise, so a monthly income that covers expenses today covers less over the years.",
      "**Check the tax.** If you're in a high slab, the full interest is taxed every year; an SWP taxes only the gain in each withdrawal.",
      "**Keep an emergency fund separately,** because POMIS can't be closed in its first year and SCSS charges for early closure. See [how much emergency fund to keep](/learn/emergency-fund-how-much-where).",
    ] },
    { kind: "calc", calc: "fd-calculator", text: "Compare deposit options in the FD calculator" },

    { kind: "faq", items: [
      { q: "What is the interest rate on the Post Office Monthly Income Scheme now?", a: "7.4% a year, paid monthly, for October to December 2026. A ₹9 lakh deposit pays ₹5,550 a month." },
      { q: "What is the difference between a cumulative and a payout investment?", a: "A payout investment pays its earnings to you regularly, so your capital stays the same. A cumulative one reinvests the earnings, so the capital grows and you receive everything at the end." },
      { q: "Is an SWP better than FD interest for monthly income?", a: "They work differently. FD interest is fixed and fully taxable at your slab. An SWP's income isn't guaranteed because it depends on the fund, but only the gain in each withdrawal is taxed." },
      { q: "How much can I invest in SCSS?", a: "Up to ₹30 lakh per person. Interest at 8.2% (October to December 2026) is paid quarterly; ₹30 lakh pays ₹61,500 a quarter before tax." },
    ] },

    { kind: "sources", items: [
      { title: "Angel One: Small savings rates for October–December 2026", url: "https://www.angelone.in/news/personal-finance/finance-minister-announces-small-savings-interest-rates-for-october-december-2026-quarter", note: "POMIS 7.4%, SCSS 8.2%, PPF 7.1%, NSC 7.7%" },
      { title: "TaxGuru: Small savings rates, 1 April to 31 December 2026", url: "https://taxguru.in/?p=1084242", note: "Rates unchanged from the previous quarter" },
      { title: "Richify: Post office interest rates Oct–Dec 2026", url: "https://www.richify.ai/in/small-savings-interest-rates", note: "5-year time deposit 7.5%; next rates due by 31 December 2026" },
      { title: "Business Today: Small savings rates review", url: "https://www.businesstoday.in/personal-finance/story/small-savings-interest-rates-today-ppf-ssy-and-scss-rates-face-september-30-review-what-investors-should-know-558796-2026-09-30", note: "G-Sec-linked formula" },
      { title: "ClearTax: Post Office Monthly Income Scheme", url: "https://cleartax.in/s/post-office-monthly-income-scheme-pomis", note: "Limits, minimum deposit and 5-year term" },
      { title: "Policybazaar: Post Office Monthly Income Scheme", url: "https://www.policybazaar.com/post-office/post-office-monthly-income-scheme/", note: "No premature closure in the first year" },
      { title: "Shriram Life: POMIS limits doubled in Budget 2023-24", url: "https://www.shriramlife.com/blog/advice/post-office-monthly-income-scheme-pomis", note: "Earlier limits of ₹4.5 lakh and ₹9 lakh" },
      { title: "Policybazaar: Post Office Senior Citizens' Savings Scheme", url: "https://www.policybazaar.com/financial-planning/retirement-planning/senior-citizens-savings-scheme/post-office/", note: "₹30 lakh limit from 1 April 2023, quarterly interest" },
      { title: "Business Standard: Key features of SCSS", url: "https://www.business-standard.com/finance/personal-finance/what-are-the-key-features-of-the-senior-citizen-savings-scheme-scss-124031800334_1.html", note: "Payout dates" },
      { title: "DSP Mutual Fund: How SWP is taxed", url: "https://www.dspim.com/knowledge-hub/personal-finance-guide/capital-gains-filing-in-india-what-to-report-where-and-how/how-swp-is-taxed-in-mutual-funds", note: "Only the capital gains portion is taxed" },
      { title: "Groww: Systematic withdrawal plan", url: "https://groww.in/blog/swp-systematic-withdrawal-plan/", note: "No TDS on SWP withdrawals" },
      { title: "Calcguru: Small savings rates Oct–Dec 2026", url: "https://calcguru.in/?p=9084", note: "Interest taxed at slab rate as income from other sources" },
    ] },
  ],
};
