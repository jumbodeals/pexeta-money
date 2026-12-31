import type { Article } from "./types";

export const debtFundsExplainedTaxation: Article = {
  slug: "debt-funds-explained-taxation",
  title: "Debt Mutual Funds Explained: The Types, the Risks, and How They Are Taxed Now",
  titleTag: "Debt Funds Explained: Types, Interest Rate Risk and Tax in 2026-27",
  metaDescription:
    "What debt mutual funds invest in, SEBI's debt fund categories from overnight to gilt funds, the two main risks (interest rates and credit), and how gains are taxed: slab rate for units bought from April 2023, 12.5% for older units held over 24 months.",
  excerpt:
    "Debt funds invest in bonds, government securities and money-market instruments. Here are SEBI's debt fund categories, the risks that move their returns, and how their gains are taxed today, which depends on when you bought the units.",
  topic: "mutual-funds",
  datePublished: "2026-12-17",
  dateModified: "2026-12-31",
  readMinutes: 10,
  image: {
    src: "https://images.unsplash.com/photo-1691643158804-d3f02eb456a3",
    alt: "A computer screen showing market data",
    credit: "Yashowardhan Singh",
    creditUrl: "https://unsplash.com/photos/a-computer-screen-with-a-bunch-of-data-on-it-cGot2jFpKIM",
  },
  keywords: [
    "debt funds explained",
    "debt mutual fund taxation 2026",
    "types of debt funds",
    "liquid fund vs ultra short duration",
    "specified mutual fund 50aa",
    "debt fund interest rate risk",
  ],
  verifyNote:
    "Expanded 31 Dec 2026 as editorial primer 8 (rate-rise section): repo 5.25->6% Oct/4 Dec 2026; 10-yr 6.59% end Dec 2025 (Axis MF), ~6.7% Feb 2026 (Trading Economics), 7.02% early May (Business Today), up to 7.39% 4 Dec (Univest); INDmoney rule of thumb and HDFC Oct 2026 factsheet figures, portfolio yields 8.44%/7.94%; May 2022 one-day falls (BS/Value Research); repo != liquid fund return (INDmoney). Plan-sheet article 17 Dec 2026 slot 2. Categories: AMFI knowledge centre (SEBI Oct 2017 circular): 16 categories with definitions. SEBI circular 26 Feb 2026 on categorisation (TaxGuru): 17 debt categories incl. sectoral debt funds (AA+ and above, 80%), existing schemes align within six months. Tax: specified MF = more than 65% in debt and money market instruments (ClearTax; TaxGuru; ICICI Pru tax reckoner FY 2026-27); units bought on/after 1 Apr 2023 deemed STCG at slab rate under s.50AA regardless of holding (ClearTax, Angel One, Tata MF, IIFL on Budget 2026 unchanged); units bought before 1 Apr 2023 sold on/after 23 Jul 2024: >24 months 12.5% without indexation, else slab (Business Standard 10 Jul 2025; Angel One; ClearTax); listed (ETF) units >12 months (Freefincal; ICICI reckoner '>12 months ^ listed'). Interest rate risk/credit risk explanation: general concept; duration definition from AMFI categories (Macaulay). Worked example: by us, illustrative bond price move not given as figure. No predictions.",
  body: [
    { kind: "quote", text: "**In short:** A **debt fund** is a mutual fund that invests in bonds, government securities and money-market instruments instead of shares. SEBI sorts debt funds into categories by how long their holdings run (from **overnight** to **long duration**) and by what they hold (such as **gilt**, **corporate bond** or **credit risk** funds). Their returns move with **interest rates** and with the **credit quality** of the borrowers. Gains on units bought **on or after 1 April 2023** are taxed at your **income-tax slab rate**, however long you hold them." },

    { kind: "h2", text: "What a debt fund invests in" },
    { kind: "p", text: "A debt fund lends your money by buying fixed-income securities: treasury bills and government securities issued by the Centre and states, bonds and debentures issued by companies, banks and PSUs, and short-term money-market instruments such as commercial paper and certificates of deposit. The fund earns the interest on these, and the value of its holdings also changes as market interest rates change." },
    { kind: "p", text: "Unlike a fixed deposit, a debt fund has no fixed return and no deposit insurance. Its value (NAV) can go down as well as up." },

    { kind: "h2", text: "SEBI's debt fund categories" },
    { kind: "p", text: "SEBI's categorisation rules, first issued in October 2017, set out these debt fund categories. **Duration** here means Macaulay duration: roughly, the average time the fund takes to get its money back from the bonds it holds." },
    { kind: "table", headers: ["Category", "What it must hold"], rows: [
      ["Overnight fund", "Securities maturing in 1 day"],
      ["Liquid fund", "Debt and money-market securities maturing within 91 days"],
      ["Ultra short duration fund", "Portfolio duration of 3 to 6 months"],
      ["Low duration fund", "Portfolio duration of 6 to 12 months"],
      ["Money market fund", "Money-market instruments maturing within 1 year"],
      ["Short duration fund", "Portfolio duration of 1 to 3 years"],
      ["Medium duration fund", "Portfolio duration of 3 to 4 years"],
      ["Medium to long duration fund", "Portfolio duration of 4 to 7 years"],
      ["Long duration fund", "Portfolio duration of more than 7 years"],
      ["Dynamic bond fund", "Any duration; the manager can change it"],
      ["Corporate bond fund", "At least 80% in corporate bonds rated AA+ and above"],
      ["Credit risk fund", "At least 65% in corporate bonds rated AA and below"],
      ["Banking and PSU fund", "At least 80% in debt of banks, PSUs, public financial institutions and municipal bonds"],
      ["Gilt fund", "At least 80% in government securities, any maturity"],
      ["Gilt fund with 10-year constant duration", "At least 80% in government securities, with a portfolio duration of 10 years"],
      ["Floater fund", "At least 65% in floating-rate instruments"],
    ] },
    { kind: "p", text: "A SEBI circular of **26 February 2026** updated these rules. It added **sectoral debt funds**, which must put at least 80% in bonds rated AA+ and above from a named sector such as financial services, energy or infrastructure, and gave existing schemes six months to align their names and portfolios." },

    { kind: "h2", text: "The two risks that move debt fund returns" },
    { kind: "h3", text: "Interest rate risk" },
    { kind: "p", text: "When market interest rates rise, existing bonds paying a lower rate become less valuable, so their prices fall. When rates fall, their prices rise. The **longer the duration** of a fund, the more its NAV moves when rates change. So overnight and liquid funds barely react to rate changes, while long duration and gilt funds can gain or lose noticeably. RBI's repo rate decisions are one big influence on market rates; see [what the repo rate is](/learn/repo-rate-explained-rbi-hike-emi-fd)." },
    { kind: "h3", text: "Credit risk" },
    { kind: "p", text: "A company whose bond the fund holds may pay late or default, or its rating may be cut, which lowers the bond's price. Funds holding lower-rated bonds (such as credit risk funds) pay more interest to compensate for this risk. Gilt funds hold government securities, which carry no credit risk but do carry interest rate risk. See [how debentures and credit ratings work](/learn/ncds-debentures-explained)." },

    { kind: "h2", text: "When rates rise: why debt funds fall, and who should still hold them" },
    { kind: "p", text: "2026 has tested this. RBI raised the repo rate from **5.25% to 6%** in two steps, in October and on 4 December 2026. Bond yields moved first: the 10-year government bond yield ended December 2025 at **6.59%**, was around 6.7% in February 2026, reached **7.02%** by early May, and rose as high as **7.39%** on the day of the December hike. Funds holding long bonds saw their NAVs dip as each move came." },
    { kind: "p", text: "The size of the fall depends on a fund's **modified duration**. As a rule of thumb, a bond portfolio's price changes by about minus its modified duration times the change in yield. A fund with a 5-year modified duration loses about **2.5%** when yields rise by half a percentage point, and about 5% when they rise by a full point." },
    { kind: "table", headers: ["HDFC scheme (October 2026 factsheet)", "Modified duration", "Estimated change if yields rise 0.50 points", "On ₹1 lakh"], rows: [
      ["Liquid", "30 days", "−0.04%", "−₹41"],
      ["Money Market", "114 days", "−0.16%", "−₹156"],
      ["Short Term", "2.29 years", "−1.15%", "−₹1,145"],
      ["Gilt", "4.54 years", "−2.27%", "−₹2,270"],
      ["Long Term", "10.90 years", "−5.45%", "−₹5,450"],
    ] },
    { kind: "p", text: "These are INDmoney's estimates. They assume all yields rise equally and ignore the interest the fund keeps earning, expenses and credit changes. The pattern has been seen before: after RBI's surprise 40-basis-point hike in May 2022, Value Research data showed medium-to-long duration funds falling 1.19% and 10-year constant-duration gilt funds 1.69% in a single day, with much smaller falls in shorter funds." },
    { kind: "p", text: "**The case for staying invested.** A price fall isn't the whole story. A fund that holds its bonds keeps collecting interest, and new money is invested at the higher yields. That's why analysts describe the effect of a hike on debt funds as a short-term fall in NAV with higher future returns. INDmoney's figures show HDFC's Short Term fund with a portfolio yield of 8.44% and its Long Term fund 7.94% in October 2026." },
    { kind: "p", text: "**The case for caution.** Those higher yields only help investors who can wait. Someone who needs the money in a year and holds a long duration fund may have to sell after a fall, before the extra interest has made it up. And a higher repo rate doesn't mean a liquid fund will return that rate." },
    { kind: "p", text: "The two views meet on one point: **match the fund's duration to when you need the money.** For money needed within months, overnight, liquid and money market funds barely move with rates. For a one- to three-year goal, short duration funds limit the swing. Long duration and gilt funds suit only money you can leave for years, and they're where rate moves show up most, up and down." },

    { kind: "h2", text: "How debt fund gains are taxed now" },
    { kind: "p", text: "For tax, a **specified mutual fund** (a debt fund) is one that invests **more than 65%** in debt and money-market instruments. Its tax depends on when you bought the units:" },
    { kind: "table", headers: ["When you bought the units", "Held for", "Tax on the gain"], rows: [
      ["On or after 1 April 2023", "Any period", "Your income-tax slab rate (treated as short-term under Section 50AA)"],
      ["Before 1 April 2023", "24 months or less", "Your slab rate"],
      ["Before 1 April 2023", "More than 24 months", "12.5%, without indexation"],
    ] },
    { kind: "ul", items: [
      "The 12.5% rate and the 24-month line apply to older units sold on or after **23 July 2024**. Before that date, long-term gains on debt funds were taxed at 20% with indexation after 36 months.",
      "For listed units, such as debt ETFs bought before April 2023, the long-term line is 12 months.",
      "Budget 2026 left these rules unchanged.",
      "Funds with less debt are treated differently. A hybrid fund with 35% to 65% equity is not a specified mutual fund, so its gains after 24 months are taxed at 12.5%. See our [capital gains tax guide](/learn/capital-gains-tax-shares-mutual-funds).",
    ] },
    { kind: "calc", calc: "capital-gains-calculator", text: "Work out the tax on your fund gains with the capital gains calculator" },

    { kind: "h2", text: "What it means for you" },
    { kind: "ul", items: [
      "**Match the fund to when you need the money.** Overnight and liquid funds suit money you may need within weeks; short duration funds suit a horizon of one to three years; long duration and gilt funds move most with interest rates.",
      "**Check the fund's credit quality** in its monthly portfolio: how much is in government securities and AAA bonds, and how much in lower-rated paper.",
      "**Plan for slab-rate tax.** For new investments, a debt fund's gains are taxed like FD interest, but only when you redeem, not every year.",
      "**Keep track of older units.** Units bought before April 2023 and held over 24 months still qualify for the 12.5% rate.",
    ] },

    { kind: "faq", items: [
      { q: "Are debt funds safe?", a: "They are not guaranteed. Their NAV can fall if interest rates rise or a bond in the portfolio is downgraded or defaults. Overnight, liquid and gilt funds avoid most credit risk, and very short-term funds carry little interest rate risk." },
      { q: "How are debt funds taxed in 2026-27?", a: "Gains on units bought on or after 1 April 2023 are taxed at your slab rate, however long you hold them. Units bought earlier are taxed at 12.5% if held over 24 months, or at your slab rate if held for less." },
      { q: "Why do debt funds fall when RBI raises rates?", a: "When interest rates rise, existing bonds paying lower rates are worth less, so their prices fall and the fund’s NAV dips. The fall is roughly the fund’s modified duration times the rise in yield: about 2.5% for a 5-year duration fund if yields rise half a point. Liquid and overnight funds barely move." },
      { q: "Do debt funds still get indexation benefit?", a: "No. Indexation was removed for sales on or after 23 July 2024." },
      { q: "What is the difference between a liquid fund and an overnight fund?", a: "An overnight fund holds securities maturing in one day. A liquid fund can hold securities maturing within 91 days." },
      { q: "What makes a fund a 'specified mutual fund' for tax?", a: "Investing more than 65% of its money in debt and money-market instruments." },
    ] },

    { kind: "p", text: "*This article explains how debt funds work and how they are taxed. It isn't a recommendation to buy any fund.*" },

    { kind: "sources", items: [
      { title: "AMFI: SEBI categorisation of mutual fund schemes", url: "https://amfiindia.com/investor-corner/knowledge-center/SEBI-categorization-of-mutual-fund-schemes.html", note: "The 16 debt fund categories and their definitions" },
      { title: "INDmoney: Which mutual funds could be affected most as RBI hikes the repo rate (December 2026)", url: "https://www.indmoney.com/blog/mutual-funds/which-mutual-funds-could-be-affected-the-most-rbi-hikes-repo-rate-", note: "Modified duration rule of thumb; HDFC scheme estimates; portfolio yields" },
      { title: "Axis Mutual Fund: Fixed income outlook, December 2025", url: "https://www.axismf.com/efactsheet/Dec-2025/Innerpage/fixed-income-outlook.html", note: "10-year yield ended December 2025 at 6.59%" },
      { title: "Trading Economics: India 10-year yield rises despite rate hold (6 February 2026)", url: "https://tradingeconomics.com/india/government-bond-yield/news/523739", note: "Around 6.7%; repo 5.25%" },
      { title: "Business Today: 10-year G-sec yield rises to 7.02% (6 May 2026)", url: "https://www.businesstoday.in/personal-finance/investment/story/10-year-g-sec-yield-rises-to-702-debt-fund-performance-mixed-amid-global-pressures-report-530052-2026-05-06", note: "Gilt and banking and PSU funds negative short-term returns" },
      { title: "Univest: Bond yields jump after RBI's 50 bps hike (4 December 2026)", url: "https://univest.in/blogs/india-bond-yields-jump-10-year-7-39-percent-rbi-50-bps-rate-hike-december-2026", note: "10-year yield up to 7.39%; short-term NAV fall, higher future returns" },
      { title: "Upstox: RBI repo rate hike, what it means for debt funds (4 December 2026)", url: "https://upstox.com/news/personal-finance/mutual-funds/rbi-repo-rate-hike-what-it-means-for-your-debt-mutual-fund-investments-now/article-204515/", note: "Dips mostly in funds holding long-term bonds" },
      { title: "Business Standard: Yield surge hits debt funds after RBI's surprise hike (May 2022)", url: "https://www.business-standard.com/article/markets/yield-surge-hits-debt-funds-after-rbi-hikes-lending-rate-in-surprise-move-122050501072_1.html", note: "One-day falls of 1.19% and 1.69% (Value Research)" },
      { title: "TaxGuru: SEBI overhauls mutual fund categorisation (circular of 26 February 2026)", url: "https://taxguru.in/sebi/sebi-overhauls-mutual-fund-categorization-curb-portfolio-overlap.html", note: "Sectoral debt funds; six months to align" },
      { title: "ClearTax: Taxation of debt mutual funds", url: "https://cleartax.in/s/tax-on-debt-funds", note: "More than 65% in debt; slab rate from 1 April 2023; 12.5% for older units" },
      { title: "ICICI Prudential AMC: Tax reckoner 2026-27", url: "https://www.icicipruamc.com/blob/knowledgecentre/tax_reckoner/Tax%20Reckoner%202026-27.pdf", note: "Rates for FY 2026-27 under Finance Act, 2026" },
      { title: "Angel One: Debt mutual fund taxation", url: "https://www.angelone.in/knowledge-center/mutual-funds/debt-mutual-fund-taxation", note: "Section 50AA; units sold after 23 July 2024" },
      { title: "Business Standard: How tax changes have transformed the debt MF landscape (10 July 2025)", url: "https://www.business-standard.com/amp/finance/personal-finance/how-tax-changes-have-transformed-debt-mf-landscape-altered-investor-choice-125071001281_1.html", note: "12.5% if held over 24 months for pre-April 2023 units" },
      { title: "Freefincal: Mutual fund taxation ready reckoner", url: "https://freefincal.com/?p=277102", note: "Earlier 20% with indexation after 36 months; 12-month line for ETFs" },
      { title: "IIFL: Budget 2026 keeps debt tax rules unchanged", url: "https://www.iifl.com/news/wealth/budget-2026-keeps-debt-tax-rules-unchanged-12-5-rate-qualifying-long-term-assets", note: "No change in Budget 2026" },
      { title: "TaxGuru: Which funds are specified mutual funds", url: "https://taxguru.in/?p=1057273", note: "Hybrid funds with 35% to 65% equity: 12.5% after 24 months" },
    ] },
  ],
};
