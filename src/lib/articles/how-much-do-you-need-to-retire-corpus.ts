import type { Article } from "./types";

export const howMuchDoYouNeedToRetireCorpus: Article = {
  slug: "how-much-do-you-need-to-retire-corpus",
  title: "How Much Do You Need to Retire? Working Out Your Corpus, Step by Step",
  titleTag: "How Much Money Do You Need to Retire in India? Corpus Calculation Step by Step",
  metaDescription:
    "A step-by-step way to work out your retirement corpus: today's expenses, inflation up to retirement, how many years the money must last, the return after retirement, and the monthly saving needed. With a worked example and the formulas behind our retirement calculator.",
  excerpt:
    "The retirement number isn't a guess. It comes from four inputs you can write down today: what you spend, how long until you retire, how long retirement lasts, and the inflation and returns you assume. Here is the method, with a worked example.",
  topic: "money-basics",
  datePublished: "2026-12-22",
  dateModified: "2026-12-22",
  readMinutes: 6,
  image: {
    src: "https://images.unsplash.com/photo-1533444273691-ebf51af8fd9c",
    alt: "A man and a woman sitting on a bench facing the beach",
    credit: "James Hose Jr",
    creditUrl: "https://unsplash.com/photos/man-and-woman-sitting-on-bench-in-front-of-beach-6D58t6uZT5M",
  },
  keywords: [
    "how much do i need to retire",
    "retirement corpus calculation",
    "retirement planning india",
    "retirement corpus formula",
    "how much to save for retirement",
  ],
  verifyNote:
    "Plan sheet row 39 (22 Dec 2026). Method mirrors lib/calculators.ts retirementPlan(): first-year expense = monthly x 12 x (1+inf)^years-to-retire; corpus = sum over retirement years of expense growing at inflation discounted at post-retirement return, paid at start of each year; existing savings grown at pre-retirement return; monthly saving = gap / SIP factor (monthly compounding, start of month). Worked example uses the calculator defaults (age 35, retire 60, plan to 85, Rs 50,000/month, 6% inflation, 10% pre, 7% post, Rs 10 lakh saved) computed in Python 22 Dec: first-year expense Rs 25,75,122 (Rs 2,14,594/month), corpus Rs 5,76,49,831, savings FV Rs 1,08,34,706, gap Rs 4,68,15,125, monthly saving Rs 34,992; inflation 5% -> Rs 4,08,79,220; 7% -> Rs 8,14,11,490; to age 90 -> Rs 6,76,42,984. Facts: RBI 4% CPI target with 2-6% band for April 2026-March 2031 (Trading Economics report of government notification); CPI Nov 2026 6.17% provisional (MoSPI/PIB 14 Dec 2026); life expectancy at 60 is 18.3 years for 2016-20 (SRS Abridged Life Tables 2016-20, ORGI). Returns are assumptions, labelled as such; no forecasts.",
  body: [
    { kind: "quote", text: "**In short:** Your retirement corpus is the amount that, invested after you retire, can pay your expenses every year until the end of retirement while those expenses keep rising with inflation. Work it out in four steps: **today's expenses → expenses at retirement → corpus needed → monthly saving**. Every number depends on the inflation and returns you assume, so test a few." },

    { kind: "h2", text: "Step 1: Start from what you spend today" },
    { kind: "p", text: "Add up your monthly household spending, leaving out costs that will end by retirement, such as a home loan EMI or children's school fees, and adding ones that may grow, such as health costs. This is the base for everything else." },

    { kind: "h2", text: "Step 2: Grow it to your retirement year" },
    { kind: "formula", text: "Expense at retirement = Monthly expense today × 12 × (1 + inflation) ^ years to retirement", note: "Inflation is an assumption. RBI's target for consumer price inflation is 4%, within a band of 2% to 6%, for April 2026 to March 2031. Actual CPI inflation was 6.17% in November 2026." },

    { kind: "h2", text: "Step 3: Work out the corpus" },
    { kind: "p", text: "The corpus has to pay the first year's expenses, then a slightly bigger amount every year after that, for as many years as retirement lasts. Meanwhile, the money not yet spent keeps earning a return. The corpus is the **present value, at retirement, of all those yearly expenses**." },
    { kind: "formula", text: "Corpus = Σ (Expense at retirement × (1 + inflation)^t ÷ (1 + return after retirement)^t), for t = 0 to (years in retirement − 1)", note: "Expenses are taken at the start of each year. This is the formula our retirement calculator uses." },
    { kind: "p", text: "How long should retirement last? Official life tables put the average life expectancy at 60 in India at **18.3 years** (2016–20). That is an average: many people live much longer, so planning to 85 or 90 is common." },

    { kind: "h2", text: "Step 4: Find the monthly saving" },
    { kind: "p", text: "Subtract what your existing retirement savings will grow to by then. The gap is what new monthly savings must build, at the return you assume before retirement." },
    { kind: "formula", text: "Monthly saving = (Corpus − existing savings grown to retirement) ÷ SIP factor", note: "SIP factor = ((1 + i)^n − 1) ÷ i × (1 + i), where i is the monthly return and n the number of months." },

    { kind: "h2", text: "A worked example" },
    { kind: "p", text: "These inputs are assumptions chosen for illustration, not forecasts:" },
    { kind: "table", headers: ["Input", "Value"], rows: [
      ["Age now / retirement age / plan until", "35 / 60 / 85"],
      ["Monthly expenses today", "₹50,000"],
      ["Inflation assumed", "6% a year"],
      ["Return assumed before / after retirement", "10% / 7% a year"],
      ["Retirement savings already built", "₹10 lakh"],
    ] },
    { kind: "table", headers: ["Result", "Amount"], rows: [
      ["Monthly expenses at 60", "₹2,14,594"],
      ["Corpus needed at 60", "₹5.76 crore"],
      ["₹10 lakh grown to 60", "₹1.08 crore"],
      ["Gap to fill", "₹4.68 crore"],
      ["Monthly saving needed from now", "₹34,992"],
    ] },
    { kind: "calc", calc: "retirement-calculator", text: "Change the inputs to your own numbers in the retirement calculator." },

    { kind: "h2", text: "How much the assumptions matter" },
    { kind: "table", headers: ["Change one input (others as above)", "Corpus needed at 60"], rows: [
      ["Inflation 5% instead of 6%", "₹4.09 crore"],
      ["Inflation 7% instead of 6%", "₹8.14 crore"],
      ["Plan until 90 instead of 85", "₹6.76 crore"],
    ] },
    { kind: "p", text: "A 1-point change in inflation moves the answer by crores, because it compounds for 25 years before retirement and 25 years during it." },

    { kind: "h2", text: "What it means for you" },
    { kind: "ul", items: [
      "**Write down your own expenses** rather than using a rule of thumb; it is the input you know best.",
      "**Run more than one scenario**, with higher inflation and a longer retirement, and plan for the bigger number.",
      "**Count what is already building:** EPF, [NPS](/learn/nps-explained-tier-1-tier-2-withdrawals-tax) and [PPF](/learn/ppf-explained) all count towards the corpus.",
      "**Recheck every year,** as your income, expenses and savings change.",
    ] },

    { kind: "faq", items: [
      { q: "How do I calculate my retirement corpus?", a: "Project your yearly expenses to the year you retire using an inflation rate, then work out the present value of those expenses, growing with inflation, over the years of retirement, discounted at the return you expect after retiring." },
      { q: "What inflation rate should I use for retirement planning?", a: "It is an assumption. RBI's target for consumer price inflation is 4% within a 2–6% band, and actual CPI inflation was 6.17% in November 2026. Running the numbers at more than one rate shows how sensitive your plan is." },
      { q: "How many years should my retirement money last?", a: "The average life expectancy at age 60 in India is 18.3 years (2016–20 life tables), but that is an average; many plans run to 85 or 90." },
      { q: "Does the corpus include my EPF and NPS?", a: "Yes. Whatever you have already saved for retirement, grown to your retirement age, reduces the amount you still need to save." },
    ] },

    { kind: "sources", items: [
      { title: "MoSPI / PIB: CPI press release for November 2026", url: "https://pib.gov.in/PressReleasePage.aspx?PRID=2349348", note: "Retail inflation 6.17% (provisional)" },
      { title: "Trading Economics: India keeps 4% inflation target with 2–6% band to March 2031", url: "https://tradingeconomics.com/india/inflation-cpi/news/509577" },
      { title: "Office of the Registrar General: SRS Abridged Life Tables 2016–20", url: "https://censusindia.gov.in/nada/index.php/catalog/44377/download/48050/SRS-Abridged_Life_Tables_2016-2020.pdf", note: "Life expectancy at age 60: 18.3 years" },
      { title: "pexeta.money retirement calculator (method used in this article)", url: "https://www.pexeta.money/calculators/retirement-calculator" },
    ] },
  ],
};
