import type { Article } from "./types";

export const howMuchLoanEmiIsSafeSalaryFoir: Article = {
  slug: "how-much-loan-emi-is-safe-salary-foir",
  title: "How Much Loan Is Too Much on a Salary? EMI-to-Income (FOIR) Explained",
  titleTag: "How Much EMI Is Safe on Your Salary? FOIR Limits Lenders Use, With Examples",
  metaDescription:
    "How lenders judge whether your EMIs are a manageable share of your salary (FOIR), the ranges banks and NBFCs describe, what that means in rupees on an ₹80,000 take-home pay, and what RBI data shows about rising household borrowing.",
  excerpt:
    "Lenders don't ask how much you earn so much as how much of it already goes to EMIs. Here's the FOIR ratio they use, the ranges they call comfortable or risky, a worked example on an ₹80,000 salary, and why RBI is watching household debt.",
  topic: "loans",
  datePublished: "2026-12-13",
  dateModified: "2026-12-13",
  readMinutes: 7,
  image: {
    src: "https://images.unsplash.com/photo-1626266061368-46a8f578ddd6",
    alt: "A person using a calculator at a desk",
    credit: "Towfiqu barbhuiya",
    creditUrl: "https://unsplash.com/photos/JhevWHCbVyw",
  },
  keywords: ["how much emi is safe on salary", "foir meaning", "emi to income ratio", "fixed obligation to income ratio", "how much loan can i afford india", "household debt india rbi"],
  verifyNote:
    "FOIR = total monthly fixed obligations / net monthly income x 100 (DMI Finance; Bajaj Finserv uses net monthly take-home income). Obligations include home, personal, car/bike, education loan EMIs and credit card minimum due (DMI); Home Credit also includes rent. No single RBI-set FOIR limit; banks/NBFCs set their own (LoansJagat, GKToday). Ranges as described by lenders: IDFC FIRST 40-50% 'standard'; GKToday up to 40-50% acceptable for salaried; Paisabazaar lenders usually require <50-55%; Bajaj Finance 50-60% depending on assessment; IndusInd some banks up to 50-60% for high income/stable employment; Fibe 50-60% 'risky', above 60% 'high risk'. Note GoCredit/LoansJagat say gross income - lenders differ; we say 'usually take-home'. RBI FSR June 2026 (via Business Today 22 Jul 2026, India Forum): household debt 45.5% of GDP at Sept 2025; non-housing retail loans 58.4% of household debt (Mar 2026), up from 54.9% (Mar 2025) and ~50% in 2019-20; housing 26.3%. Business Today 10 Oct 2026 citing BofA: non-housing household borrowing ~16% of GDP (Mar 2019) to 27% (Mar 2026). Kotak Neo: delinquency in loans below Rs 50,000 at 6.4% for fintechs. Worked example by us: Rs 80,000 net; EMIs at 30/40/50% = 24,000/32,000/40,000; loan supported at 8.5% 20 yrs = Rs 27.66 / 36.87 / 46.09 lakh; at 12% 5 yrs = Rs 10.79 / 14.39 / 17.98 lakh. Illustrative rates only. 'Less burden' framed via lenders' bands and remaining income, no personal rule invented.",
  body: [
    { kind: "quote", text: "**In short:** lenders judge loan burden by **FOIR**, the share of your monthly take-home pay that already goes to EMIs and other fixed payments. There's no RBI limit; each lender sets its own. Lenders and lending guides commonly describe **up to about 40–50%** as acceptable for salaried borrowers, **50–60%** as allowed only for some profiles, and **above 60%** as high risk. On an ₹80,000 take-home salary, a 40% FOIR means EMIs of ₹32,000 and ₹48,000 left for everything else." },

    { kind: "h2", text: "What happened" },
    { kind: "p", text: "The RBI's June 2026 **Financial Stability Report** said household debt reached **45.5% of GDP** in September 2025. **Non-housing retail loans**, such as personal loans, credit cards and consumer loans, made up **58.4%** of household debt by March 2026, up from 54.9% a year earlier. Separately, Bank of America research cited by Business Today put non-housing household borrowing at about **27% of GDP** in March 2026, up from about 16% in March 2019. That's why how much EMI a salary can carry has become a common question." },

    { kind: "h2", text: "What FOIR is" },
    { kind: "formula", text: "FOIR = (total monthly fixed obligations ÷ net monthly income) × 100", note: "Most lenders use take-home pay after tax and PF. Some use gross pay, so the same EMIs can show a different FOIR with different lenders." },
    { kind: "p", text: "**Fixed obligations** usually include every EMI (home, personal, car, two-wheeler, education) and the **minimum due on credit cards**. Some lenders also count rent. When you apply for a new loan, the lender adds its proposed EMI to see what your FOIR would become." },

    { kind: "h2", text: "What lenders call comfortable, and what they call risky" },
    { kind: "p", text: "There's no single FOIR limit set by the RBI; banks and NBFCs set their own by product and borrower profile. The ranges they describe:" },
    { kind: "table", headers: ["FOIR (EMIs as % of take-home pay)", "How lenders describe it", "What usually happens"], rows: [
      ["Up to 40%", "Comfortable", "Best chance of approval and better terms"],
      ["40–50%", "Standard for salaried borrowers", "Usually approved"],
      ["50–60%", "Allowed by some lenders, often only for higher incomes or stable employers", "Lower amount, higher rate or a co-applicant may be asked for"],
      ["Above 60%", "High risk", "Likely rejection"],
    ] },

    { kind: "h2", text: "What it means in rupees" },
    { kind: "p", text: "Our calculations for a take-home salary of **₹80,000 a month**, with illustrative rates of 8.5% for a 20-year home loan and 12% for a 5-year personal loan:" },
    { kind: "table", headers: ["FOIR", "Total EMIs", "Left each month", "Home loan this EMI supports (8.5%, 20 yrs)", "Or personal loan (12%, 5 yrs)"], rows: [
      ["30%", "₹24,000", "₹56,000", "≈ ₹27.7 lakh", "≈ ₹10.8 lakh"],
      ["40%", "₹32,000", "₹48,000", "≈ ₹36.9 lakh", "≈ ₹14.4 lakh"],
      ["50%", "₹40,000", "₹40,000", "≈ ₹46.1 lakh", "≈ ₹18.0 lakh"],
    ] },
    { kind: "p", text: "The same EMI supports a far bigger home loan than personal loan because home loans run longer at lower rates. A personal loan uses up the same FOIR room for a much smaller amount." },
    { kind: "calc", calc: "home-loan-eligibility-calculator", text: "Check how much home loan your income supports" },

    { kind: "h2", text: "Why a lower share is less of a burden" },
    { kind: "ul", items: [
      "**What's left must cover everything else:** rent, food, school fees, insurance premiums, saving and emergencies. A lender's FOIR limit is its view of risk, not a measure of your own costs.",
      "**Floating rates can rise.** On a floating-rate loan, a rate rise lifts your EMI or lengthens your tenure (see [the repo rate explained](/learn/repo-rate-explained-rbi-hike-emi-fd)).",
      "**Income can fall** while EMIs stay fixed, so a lower FOIR leaves more room if pay drops.",
      "**Small, unsecured loans** have shown higher delinquencies: the RBI report put it at 6.4% for loans below ₹50,000 from fintech lenders.",
    ] },

    { kind: "h2", text: "How it works in India" },
    { kind: "ol", items: [
      "When you apply, the lender pulls your **credit report** to see existing EMIs and card dues (see [your CIBIL score explained](/learn/cibil-score-explained)).",
      "It works out your FOIR with the new EMI and checks it against its own limit for that product and your profile.",
      "If FOIR is too high, it may cut the loan amount, offer a longer tenure (a lower EMI), or ask for a co-applicant whose income is added.",
    ] },

    { kind: "h2", text: "What it means for you" },
    { kind: "ol", items: [
      "**Work out your own FOIR** before applying: add every EMI and card minimum, and divide by your take-home pay.",
      "**Close small loans first** if you plan a big one: a ₹5,000 EMI on a small personal loan takes FOIR room that could support a few lakh more of home loan.",
      "**Don't borrow up to the lender's limit just because it's offered.** Keep enough for your monthly costs and savings, and keep an emergency fund (see [how much to keep](/learn/emergency-fund-how-much-where)).",
      "**A longer tenure lowers FOIR but raises total interest,** so compare the total cost too (see [personal loans: interest and fees](/learn/personal-loans-interest-fees-prepayment)).",
    ] },
    { kind: "calc", calc: "emi-calculator", text: "Work out the EMI on any loan amount" },

    { kind: "faq", items: [
      { q: "What is a good FOIR for a salaried person?", a: "Lenders commonly describe up to about 40–50% of take-home pay as acceptable for salaried borrowers, with lower being better for approval and terms. Some lenders allow 50–60% for higher incomes or stable employers; above 60% is usually treated as high risk." },
      { q: "Does RBI set a maximum EMI-to-income ratio?", a: "No single FOIR limit is set by the RBI for retail loans. Banks and NBFCs set their own limits by product and borrower profile." },
      { q: "Is rent counted in FOIR?", a: "Some lenders include rent as a fixed obligation; many look mainly at EMIs and credit card dues. It varies by lender." },
      { q: "How can I reduce my FOIR?", a: "Pay off or close small loans and card balances, choose a longer tenure for the new loan (which costs more interest overall), or add a co-applicant whose income counts." },
    ] },

    { kind: "sources", items: [
      { title: "Business Today: Household debt rises to 45.5% of GDP (RBI FSR, June 2026)", url: "https://www.businesstoday.in/latest/economy/story/indias-household-debt-rises-to-45-5-of-gdp-non-housing-retail-loans-account-for-58-4-show-data-544604-2026-07-22", note: "Household debt and its mix" },
      { title: "The India Forum: The great borrowing boom", url: "https://www.theindiaforum.in/economy/great-borrowing-boom", note: "Non-housing retail share 58.4% (Mar 2026) vs 54.9% (Mar 2025)" },
      { title: "Business Today: India's bad loans are falling, but a bigger risk may be building", url: "https://www.businesstoday.in/latest/economy/story/indias-bad-loans-are-falling-but-a-bigger-banking-risk-may-be-building-beneath-the-surface-560765-2026-10-10", note: "Non-housing household borrowing as % of GDP, citing Bank of America" },
      { title: "Kotak Neo: RBI Financial Stability Report 2026", url: "https://www.kotakneo.com/news/regulations/rbi-financial-stability-report-bank-npas-below-2-percent-fy28/", note: "Delinquency in loans below ₹50,000" },
      { title: "DMI Finance: What is FOIR", url: "https://www.dmifinance.in/personal-loan/foir/", note: "Formula and what counts as an obligation" },
      { title: "IDFC FIRST Bank: What is FOIR", url: "https://www.idfcfirst.bank.in/finfirst-blogs/personal-loan/what-is-foir", note: "40–50% described as standard" },
      { title: "GKToday: Fixed Obligations to Income Ratio", url: "https://www.gktoday.in/fixed-obligations-to-income-ratio-foir", note: "No uniform statutory limit; 40–50% acceptable for salaried" },
      { title: "Bajaj Finserv: FOIR and personal loan approval", url: "https://www.bajajfinserv.in/telugu/what-is-foir-how-it-affect-personal-loan-approval", note: "Obligations within about 50–60% depending on assessment" },
      { title: "Fibe: What is FOIR", url: "https://www.fibe.in/blogs/all-you-needed-to-know-about-foir/", note: "50–60% risky, above 60% high risk" },
      { title: "Home Credit: What is FOIR", url: "https://www.homecredit.co.in/en/blog/borrowing/what-is-foir", note: "Rent counted by some lenders" },
    ] },
  ],
};
