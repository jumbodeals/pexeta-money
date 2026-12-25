import type { Article } from "./types";

export const creditCardBillingCycleInterestFreePeriodMinimumDue: Article = {
  slug: "credit-card-billing-cycle-interest-free-period-minimum-due",
  title: "Credit Cards Explained: Billing Cycle, Interest-Free Period, Minimum Due and Interest",
  titleTag: "Credit Card Billing Cycle, Interest-Free Period & Minimum Amount Due (RBI Rules Explained)",
  metaDescription:
    "How a credit card bill works in India: the billing cycle and due date, when you get an interest-free period and when you lose it, what paying only the minimum amount due costs, and the RBI rules on interest, late fees and changing your billing date.",
  excerpt:
    "Pay the full bill by the due date and a credit card costs nothing in interest. Pay less, and the interest-free period goes. Here's how the billing cycle, minimum due and interest work, and what RBI's rules say.",
  topic: "loans",
  datePublished: "2026-12-25",
  dateModified: "2026-12-25",
  readMinutes: 5,
  image: {
    src: "https://images.unsplash.com/photo-1589758438368-0ad531db3366",
    alt: "A white and blue payment card",
    credit: "Avery Evans",
    creditUrl: "https://unsplash.com/photos/white-and-blue-magnetic-card-RJQE64NmC_o",
  },
  keywords: [
    "credit card billing cycle",
    "credit card interest free period",
    "minimum amount due credit card",
    "credit card interest calculation india",
    "credit card late payment charges rbi",
    "change credit card billing date",
  ],
  verifyNote:
    "Plan sheet row 45 (25 Dec 2026). RBI Master Direction - Credit Card and Debit Card - Issuance and Conduct Directions, 2022 (21 Apr 2022, updated 7 Mar 2024): billing cycle definition (para 3); option to modify billing cycle at least once (para 10(f)); interest-free credit period suspended if any balance of previous month's bill outstanding (MITC, 9(b)(iii)); minimum-payment warning legend; interest only on outstanding amount adjusted for payments/refunds/reversals (9(b)(vi)); late payment and related charges only on outstanding after due date, not total (9(b)(v)); past-due reporting/penal charges only after more than 3 days past due (9(b)(v)). Worked example uses an illustrative 3.5% a month and simple monthly interest; issuers' methods differ - readers told to check their MITC. Did not state typical interest-free period length.",
  body: [
    { kind: "quote", text: "**In short:** Each bill covers one **billing cycle**. Pay the **total amount due** by the due date and you pay no interest. Pay less, even if it's above the **minimum amount due**, and you lose the **interest-free period** while any balance is outstanding. RBI rules say interest and late fees apply only to the **outstanding amount**, late fees and credit bureau reporting only after you're **more than 3 days past due**, and you can **change your billing cycle** at least once." },

    { kind: "h2", text: "The billing cycle and due date" },
    { kind: "p", text: "RBI defines the **billing cycle** as the regular period between the closing dates of two bills. Everything you spend in that period appears on the next statement, along with:" },
    { kind: "ul", items: [
      "**Statement date:** the day the cycle closes and the bill is generated.",
      "**Total amount due:** everything you owe for the cycle.",
      "**Minimum amount due:** the smallest payment that keeps the account from being treated as unpaid.",
      "**Payment due date:** the last day to pay without late charges.",
    ] },
    { kind: "p", text: "Card issuers don't all use the same cycle. Under RBI's rules, you must be given the option to **change your billing cycle at least once**, for example to line it up with your salary date." },

    { kind: "h2", text: "The interest-free period, and how you lose it" },
    { kind: "p", text: "The time from a purchase to the payment due date is interest-free **only if you pay the full bill**. RBI requires your card's Most Important Terms and Conditions (MITC) to explain that the interest-free credit period is **suspended if any balance of the previous month's bill is outstanding**." },
    { kind: "p", text: "So paying ₹19,000 on a ₹20,000 bill doesn't just mean interest on ₹1,000. Until you clear the balance, new purchases may also attract interest from the start. Your MITC explains exactly how your issuer calculates it." },

    { kind: "h2", text: "What paying only the minimum costs" },
    { kind: "p", text: "Paying the minimum amount due avoids late charges and a 'past due' report, but the rest carries interest. RBI requires statements to carry a warning that making only the minimum payment every month means repayment stretching over months or years, with interest on the outstanding balance." },
    { kind: "p", text: "An illustration with an assumed rate of **3.5% a month** (check your own card's rate in the MITC):" },
    { kind: "table", headers: ["", "Pay in full", "Pay only part"], rows: [
      ["Bill", "₹20,000", "₹20,000"],
      ["You pay by the due date", "₹20,000", "₹5,000"],
      ["Carried forward", "₹0", "₹15,000"],
      ["Interest for one month on ₹15,000 at 3.5%", "₹0", "About ₹525"],
      ["New purchases next month", "Interest-free", "May attract interest until the balance is cleared"],
    ] },
    { kind: "p", text: "A monthly rate of 3.5% works out to **42% a year** before compounding, far more than a [personal loan or other EMI](/learn/how-much-loan-emi-is-safe-salary-foir) usually costs." },

    { kind: "h2", text: "Interest and late fees: RBI's limits" },
    { kind: "ul", items: [
      "**Interest only on what's outstanding:** interest must be charged only on the outstanding amount, adjusted for payments, refunds and reversed transactions.",
      "**Late fees on the unpaid part:** late payment and related charges apply only to the amount outstanding after the due date, **not the total amount due**.",
      "**Three-day grace:** a card can be reported as 'past due' to credit bureaus, or charged late fees, only if it stays past due for **more than three days**.",
    ] },
    { kind: "p", text: "Missed payments hurt your credit score, and lenders now report to bureaus every week. See [how your CIBIL score works](/learn/cibil-score-explained)." },

    { kind: "h2", text: "Habits that keep a card free" },
    { kind: "ol", items: [
      "Set up an autopay for the **total amount due**, not the minimum. See [RBI's e-mandate rules](/learn/rbi-e-mandate-rules-autopay-2026).",
      "Move your billing cycle so the due date falls just after payday.",
      "Avoid cash withdrawals on a credit card; check your MITC for the fees and interest that apply.",
      "If you can't clear a large balance, compare the cost of a lower-rate loan to pay it off.",
    ] },

    { kind: "faq", items: [
      { q: "What happens if I pay only the minimum amount due?", a: "You avoid late charges and a 'past due' report, but the unpaid balance carries interest and you lose the interest-free period on new purchases while any balance from the previous bill is outstanding." },
      { q: "Can I change my credit card billing date?", a: "Yes. RBI's rules require card issuers to give you the option to modify your billing cycle at least once." },
      { q: "Are late payment charges on the whole bill?", a: "No. RBI's rules say late payment and related charges apply only to the amount outstanding after the due date, not the total amount due." },
      { q: "When is a late credit card payment reported to CIBIL?", a: "Only if the account stays past due for more than three days. Card issuers can't report it, or charge late fees, before that." },
    ] },

    { kind: "sources", items: [
      { title: "RBI: Master Direction - Credit Card and Debit Card - Issuance and Conduct Directions, 2022", url: "https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?Id=12300", note: "Definitions incl. billing cycle; MITC; minimum-payment warning" },
      { title: "RBI: Amendment to the Master Direction on credit and debit cards (7 Mar 2024)", url: "https://www.rbi.org.in/Scripts/FS_Notification.aspx?Id=12620", note: "Billing cycle change at least once; interest only on outstanding; late fees only on outstanding after due date; 3-day rule" },
      { title: "RBI: Index to circulars, credit card amendments", url: "https://www.rbi.org.in/scripts/BS_CircularIndexDisplay.aspx?Id=12620", note: "Past due for more than three days before reporting or penal charges" },
    ] },
  ],
};
