import type { Article } from "./types";

export const esopTaxIndiaExerciseSaleStartups: Article = {
  slug: "esop-tax-india-exercise-sale-startups",
  title: "ESOP Tax in India: What You Pay at Exercise and at Sale",
  titleTag: "ESOP Tax in India (2026): Perquisite at Exercise, Capital Gains at Sale, Startup Deferral",
  metaDescription:
    "How employee stock options are taxed in India: no tax at grant or vesting, salary tax on the gain at exercise, capital gains when you sell, the startup deferral for eligible companies, and why courts disagree on payouts for unexercised options.",
  excerpt:
    "ESOPs are taxed twice: once as salary when you exercise, and again as capital gains when you sell. Here is how each stage is worked out, with an example, plus the startup deferral and the court cases on cash payouts.",
  topic: "equity",
  datePublished: "2026-12-23",
  dateModified: "2026-12-23",
  readMinutes: 5,
  image: {
    src: "https://images.unsplash.com/photo-1758876017801-f5a892ee460a",
    alt: "A woman working on a laptop in a modern office",
    credit: "Vitaly Gariev",
    creditUrl: "https://unsplash.com/photos/woman-working-on-a-laptop-in-a-modern-office-WrlIRaC9t-A",
  },
  keywords: [
    "esop tax india",
    "esop taxation perquisite",
    "esop capital gains",
    "startup esop tax deferral",
    "esop buyback tax",
    "how are esops taxed",
  ],
  verifyNote:
    "Primer chosen by Bala (23 Dec 2026). Two stages: perquisite at exercise = (FMV on exercise date − exercise price) × shares, added to salary at slab rates, TDS by employer (TaxGuru p=1066123, Finnovate, legalsuvidha); grant and vesting not taxed (aaptaxlaw). Sale: capital gain = sale price − FMV on exercise date (Chambers, KS&K, TaxGuru). Rates: listed equity with STT STCG 20% (≤12 months), LTCG 12.5% above ₹1.25 lakh (our capital-gains article); unlisted shares >24 months 12.5% (Chambers). Startup deferral: employees of DPIIT-recognised startups with Section 80-IAC (IMB) certificate; tax due at earliest of 48 months from end of the relevant assessment year/tax year, sale, or leaving (Income Tax India page; TaxGuru; equitylist; aaptaxlaw: within 14 days). Income-tax Act 2025 expressly incorporates the rule (KS&K Aug 2026). Unexercised-ESOP payouts: Delhi, Karnataka, Madras HCs conflicting (Inc42); Delhi and Karnataka: perquisite only on exercise/allotment (Trilegal); Madras: pre-exercise compensation taxable perquisite (TaxGuru ITAT Flipkart case). Example numbers are illustrative (KS&K's ₹20/₹120/₹200 example).",
  body: [
    { kind: "quote", text: "**In short:** There's **no tax when ESOPs are granted or vest**. When you **exercise**, the difference between the share's fair market value (FMV) and your exercise price is taxed as **salary** at your slab rate. When you **sell**, the gain above that FMV is taxed as **capital gains**. Employees of eligible startups can **defer** the exercise-stage tax." },

    { kind: "h2", text: "Stage 1: tax at exercise" },
    { kind: "formula", text: "Taxable perquisite = (FMV on exercise date − exercise price) × number of shares", note: "Added to your salary and taxed at your slab rate. Your employer deducts TDS." },
    { kind: "p", text: "Example: your exercise price is ₹20 a share and the FMV on the exercise date is ₹120. You are taxed on **₹100 a share** as salary that year, even though you haven't sold anything." },

    { kind: "h2", text: "Stage 2: tax at sale" },
    { kind: "formula", text: "Capital gain = sale price − FMV on exercise date", note: "The FMV already taxed as salary becomes your cost, so the same gain isn't taxed twice." },
    { kind: "p", text: "Continuing the example: you later sell at ₹200. The capital gain is **₹200 − ₹120 = ₹80 a share**, not ₹200 − ₹20." },
    { kind: "table", headers: ["Shares", "Short-term", "Long-term"], rows: [
      ["Listed in India (STT paid)", "Held 12 months or less: 20%", "Held over 12 months: 12.5% on gains above ₹1.25 lakh a year"],
      ["Unlisted", "Held 24 months or less: slab rate", "Held over 24 months: 12.5%"],
    ] },
    { kind: "p", text: "More on rates and set-offs in our guide to [capital gains tax on shares](/learn/capital-gains-tax-shares-mutual-funds)." },

    { kind: "h2", text: "Startup employees: deferring the tax" },
    { kind: "p", text: "If your employer is a **DPIIT-recognised startup** that also holds a **Section 80-IAC certificate** from the Inter-Ministerial Board, the tax on the exercise-stage perquisite can be deferred. It then becomes payable at the **earliest** of:" },
    { kind: "ul", items: [
      "48 months from the end of the relevant tax year,",
      "the date you sell the shares, or",
      "the date you leave the company.",
    ] },
    { kind: "p", text: "DPIIT recognition alone isn't enough; the company needs the 80-IAC certificate too. The tax is postponed, not waived." },

    { kind: "h2", text: "Payouts for unexercised options: courts disagree" },
    { kind: "p", text: "Some employees have received cash for options they never exercised, for example after a company restructuring or buyback. The Delhi and Karnataka High Courts have held that salary (perquisite) tax applies only when options are actually exercised and shares allotted. The Madras High Court has held that such pre-exercise compensation is a taxable perquisite. Because the rulings conflict, check how your employer has treated any such payout in your Form 16." },

    { kind: "h2", text: "What to keep track of" },
    { kind: "ul", items: [
      "**The FMV on each exercise date**, from your employer: it is both your salary perquisite and your future cost.",
      "**The TDS** your employer deducted on exercise, shown in Form 16 and Form 26AS.",
      "**Exercise and sale dates**, which decide short- or long-term treatment.",
      "**Foreign shares** (for example, a parent company's stock) also need reporting in your return.",
    ] },

    { kind: "faq", items: [
      { q: "Are ESOPs taxed when they are granted or vest?", a: "No. Tax arises when you exercise the options and again when you sell the shares." },
      { q: "How is ESOP tax calculated at exercise?", a: "The FMV on the exercise date minus your exercise price, multiplied by the number of shares, is added to your salary and taxed at your slab rate." },
      { q: "What is the cost of ESOP shares for capital gains?", a: "The FMV on the exercise date, the value already taxed as salary, not the exercise price you paid." },
      { q: "Can startup employees defer ESOP tax?", a: "Yes, if the employer is a DPIIT-recognised startup with a Section 80-IAC certificate. Tax is then due at the earliest of 48 months after the tax year, sale or leaving the company." },
      { q: "Is cash received for unexercised ESOPs taxable?", a: "Courts disagree. The Delhi and Karnataka High Courts have said salary tax applies only on exercise; the Madras High Court has treated such compensation as a taxable perquisite." },
    ] },

    { kind: "sources", items: [
      { title: "Income Tax Department: Taxation of ESOPs", url: "https://www.incometaxindia.gov.in/w/taxation-of-employee-stock-option-plan-esop-", note: "Startup deferral only for eligible 80-IAC startups" },
      { title: "TaxGuru: ESOP taxation guide", url: "https://taxguru.in/?p=1066123", note: "Perquisite at exercise; cost = FMV on exercise date" },
      { title: "KS&K: ESOP taxation in India and the Income-tax Act, 2025 (Aug 2026)", url: "https://ksandk.com/labour-employment/esop-taxation-in-india-understanding-the-two-stage-taxation-and-startup-tax-deferral/", note: "₹20 / ₹120 / ₹200 example" },
      { title: "Chambers: ESOPs as salary, capital gains or not taxed at all", url: "https://chambers.com/articles/esops-as-salary-capital-gains-or-not-taxed-at-all", note: "Unlisted shares over 24 months at 12.5%" },
      { title: "Equitylist: Perquisite tax on ESOPs", url: "https://www.equitylist.co/blog-post/perquisite-tax-esops-india", note: "DPIIT + IMB certificate; 48 months" },
      { title: "Finnovate: ESOP vs RSU taxation", url: "https://www.finnovate.in/learn/blog/esop-vs-rsu-taxation-india", note: "DPIIT recognition alone not enough" },
      { title: "Trilegal: Three employees, one ESOP plan, three tax outcomes", url: "https://trilegal.com/knowledge-repository/trilegal-update-three-employees-one-esop-plan-three-tax-outcomes-a-tale-of-divergent-judicial-interpretations/" },
      { title: "Inc42: Gains from unexercised ESOP buybacks taxable as capital gains, says ITAT", url: "https://inc42.com/buzz/gains-from-unexercised-esop-buybacks-taxable-as-capital-gains-itat/", note: "Conflicting High Court rulings" },
      { title: "TaxGuru: ITAT on Flipkart ESOP compensation", url: "https://taxguru.in/?p=1108370", note: "Madras High Court view on pre-exercise compensation" },
    ] },
  ],
};
