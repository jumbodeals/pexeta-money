import type { Article } from "./types";

export const directVsRegularMutualFundPlans: Article = {
  slug: "direct-vs-regular-mutual-fund-plans",
  title: "Direct vs Regular Mutual Fund Plans: Same Fund, Different Cost",
  titleTag: "Direct vs Regular Mutual Fund Plans: Expense Ratio, NAV & Switching (2026)",
  metaDescription:
    "Every mutual fund scheme has a direct plan and a regular plan. How they differ in commission, expense ratio and NAV, what a 1 percentage point cost gap does over 10 and 20 years, the 2026 SEBI changes, and what switching costs in tax and exit load.",
  excerpt:
    "Direct and regular plans hold the same portfolio, run by the same fund manager. The difference is the distributor's commission, and over 20 years it adds up. Here's how it works.",
  topic: "mutual-funds",
  datePublished: "2026-12-04",
  dateModified: "2026-12-04",
  readMinutes: 6,
  image: {
    src: "https://images.unsplash.com/photo-1772588627327-1eeddcf73c11",
    alt: "A person reviewing documents with a calculator and laptop",
    credit: "Kelly Sikkema",
    creditUrl: "https://unsplash.com/photos/0oZpRxG5Hkk",
  },
  keywords: ["direct vs regular mutual fund", "direct plan vs regular plan", "mutual fund expense ratio", "switch regular to direct", "direct plan default sebi", "base expense ratio"],
  verifyNote:
    "Direct plans: SEBI circular CIR/IMD/DF/21/2012 dated 13 Sep 2012, para D effective 1 Jan 2013 — separate plan, lower expense ratio excluding distribution expenses and commission, no commission paid, separate NAV (NISM copy of SEBI circular). Same scheme, same managers and portfolio: Groww. TER = BER + brokerage + regulatory and statutory levies from 1 Apr 2026, BER limits cut: Business Standard (Dec 2025), Business Today, Upstox. Direct plan default on AMC digital platforms from 1 Nov 2026, regular plan buyers told of higher expense ratio, announced by SEBI chairman 28 Oct 2026: Business Today, Moneylife, 5paisa. Existing regular holdings/SIPs not converted; switching = redemption, capital gains and exit load: DSIJ, Univest. 70% of retail and HNI assets in regular plans: The Ken (Nov 2026). Illustration computed: Rs 10 lakh, 12% assumed gross, 0.7% vs 1.7% costs, annual compounding, Python 4 Dec 2026.",
  body: [
    { kind: "quote", text: "**In short:** every mutual fund scheme comes in two plans. A **regular plan** is bought through a distributor, and the fund pays that distributor a commission out of the scheme's expenses. A **direct plan** is bought straight from the fund house, pays no commission, and so has a **lower expense ratio** and a **higher NAV**. The portfolio and fund manager are the same. The difference is cost, and it compounds over time." },

    { kind: "h2", text: "How the two plans differ" },
    { kind: "p", text: "SEBI required every fund house to offer a separate plan for direct investments from **1 January 2013**. Its circular said this plan must have a lower expense ratio that excludes distribution expenses and commission, that no commission may be paid from it, and that it must have its own NAV." },
    { kind: "table", headers: ["", "Direct plan", "Regular plan"], rows: [
      ["How you buy", "From the fund house's website or app, or other direct channels", "Through a distributor: a mutual fund agent, bank or broker"],
      ["Distributor commission", "None", "Paid by the fund from the scheme's expenses"],
      ["Expense ratio", "Lower", "Higher, because it includes the commission"],
      ["NAV", "Higher, because less is deducted each day", "Lower"],
      ["Portfolio and fund manager", "Same", "Same"],
    ] },
    { kind: "p", text: "You can tell which plan you hold from the scheme name on your statement: it says **Direct** or **Regular**." },

    { kind: "h2", text: "What the cost gap does over time" },
    { kind: "p", text: "The expense ratio is deducted from the fund every day, so a direct plan's NAV grows a little faster than the regular plan's. Here is an **illustration only**, using assumed numbers: ₹10 lakh invested as a lump sum, a 12% a year return before costs, and costs of 0.7% a year in the direct plan and 1.7% in the regular plan (a 1 percentage point gap)." },
    { kind: "table", headers: ["After", "Direct plan (11.3% net)", "Regular plan (10.3% net)", "Difference"], rows: [
      ["10 years", "₹29.17 lakh", "₹26.65 lakh", "₹2.52 lakh"],
      ["20 years", "₹85.09 lakh", "₹71.04 lakh", "₹14.05 lakh"],
    ] },
    { kind: "p", text: "These are not forecasts. Real returns vary year to year, and the actual gap between the two plans differs from scheme to scheme, so check both plans' expense ratios in the scheme's factsheet. The point is the shape: a fixed yearly cost difference grows into a large rupee difference over long periods." },

    { kind: "h2", text: "What changed in 2026" },
    { kind: "ul", items: [
      "**New cost structure from 1 April 2026.** Under the SEBI (Mutual Funds) Regulations, 2026, the expense ratio is now split into a **base expense ratio (BER)** for running the fund, plus brokerage and regulatory and statutory levies. SEBI also lowered the base expense limits across categories.",
      "**Direct plans are the default on fund house platforms from 1 November 2026.** When you buy on a fund house's own website or app, the direct plan is pre-selected. If you choose the regular plan instead, you must be told that it has a higher expense ratio. Regular plans remain available through distributors.",
    ] },
    { kind: "p", text: "Even so, The Ken reported in November 2026 that about 70% of retail and high-net-worth investors' assets were still in regular plans." },

    { kind: "h2", text: "Switching from regular to direct" },
    { kind: "p", text: "The new default does not move existing regular-plan investments or SIPs. To switch, you redeem units in the regular plan and buy the direct plan of the same scheme. Because that counts as a sale:" },
    { kind: "ul", items: [
      "**Capital gains tax** applies to the gains on the units you redeem, based on how long each unit was held. See our guide to [how SIP instalments are taxed](/learn/what-is-sip-how-it-works).",
      "**Exit load** applies if units are redeemed within the scheme's exit-load period.",
      "A new SIP has to be registered in the direct plan, and the old SIP stopped.",
    ] },

    { kind: "h2", text: "What you get, and give up, with each" },
    { kind: "p", text: "In a **regular plan**, part of your cost pays for the distributor's service: help choosing schemes, paperwork and staying in touch. In a **direct plan**, you choose the schemes, track them and make changes yourself, or pay separately for advice. Neither plan changes how the fund itself invests." },

    { kind: "calc", calc: "sip-calculator", text: "Try different return and cost assumptions in the SIP calculator" },

    { kind: "faq", items: [
      { q: "Is a direct plan a different fund from the regular plan?", a: "No. Both are plans of the same scheme, with the same portfolio and fund manager. They differ in expense ratio and NAV because the regular plan pays a distributor commission." },
      { q: "Why is the direct plan's NAV higher?", a: "Because its expense ratio is lower, less is deducted from its assets every day. Over time, that makes its NAV grow faster than the regular plan's." },
      { q: "Do I pay tax when I switch from regular to direct?", a: "Yes. A switch is a redemption from the regular plan and a fresh purchase in the direct plan, so capital gains tax applies to the gains on the units redeemed, and exit load applies if you are within the exit-load period." },
      { q: "What changed on 1 November 2026?", a: "Direct plans became the default option on fund houses' own websites and apps. Investors who choose a regular plan there must be told that it has a higher expense ratio. Regular plans were not discontinued." },
    ] },

    { kind: "sources", items: [
      { title: "SEBI circular CIR/IMD/DF/21/2012, Steps to re-energise the mutual fund industry (13 Sep 2012), as reproduced by NISM", url: "https://www.nism.ac.in/wp-content/uploads/2020/10/6th-nov-2013-sebi-circulra-on-mf.pdf", note: "Separate direct plan from 1 Jan 2013, no commission, lower expense ratio, separate NAV" },
      { title: "Business Standard: Sebi cuts mutual fund fees, base expense ratio framework (Dec 2025)", url: "https://www.business-standard.com/finance/personal-finance/sebi-cuts-mutual-fund-fees-how-10-15-bps-can-add-rs-5-lakh-to-wealth-125121900968_1.html" },
      { title: "Business Today: SEBI overhauls mutual fund rules, changes to TER framework (Dec 2025)", url: "https://www.businesstoday.in/mutual-funds/story/sebi-overhauls-mutual-fund-rules-changes-made-to-ter-framework-check-details-507113-2025-12-17", note: "TER = BER + brokerage + levies, from 1 April 2026" },
      { title: "Business Today: Direct plans to become default on AMC apps from November 1 (Oct 2026)", url: "https://www.businesstoday.in/mutual-funds/story/bt-explainer-mutual-fund-direct-plans-to-become-default-on-amc-apps-from-november-1-what-investors-need-to-know-564461-2026-10-29" },
      { title: "Moneylife: SEBI to make direct plans the default on AMC digital platforms from November 1 (Oct 2026)", url: "https://www.moneylife.in/article/sebi-to-make-direct-plans-the-default-on-amc-digital-platforms-from-november-1/82076.html" },
      { title: "DSIJ: SEBI's new default rule (Nov 2026)", url: "https://insights.dsij.in/appmindshare/sebis-new-default-rule-are-you-aware-60417", note: "Existing investments not converted; switching triggers capital gains and exit load" },
      { title: "The Ken: The costlier mutual fund plan is still called regular (Nov 2026)", url: "https://the-ken.com/kaching/the-costlier-mutual-fund-plan-is-still-called-regular-and-most-investors-are-in-it/", note: "70% of retail and HNI assets in regular plans" },
      { title: "Groww: Facts about mutual fund plans", url: "https://groww.in/blog/5-shocking-facts-you-didnt-know-mutual-funds", note: "Both plans are the same scheme with the same fund managers and portfolio" },
    ] },
  ],
};
