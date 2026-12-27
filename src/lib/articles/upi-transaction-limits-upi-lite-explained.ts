import type { Article } from "./types";

export const upiTransactionLimitsUpiLiteExplained: Article = {
  slug: "upi-transaction-limits-upi-lite-explained",
  title: "UPI Limits Explained: How Much You Can Send, Higher-Limit Payments and UPI Lite",
  titleTag: "UPI Transaction Limits 2026: ₹1 Lakh Standard, ₹5 Lakh Categories, UPI Lite ₹1,000",
  metaDescription:
    "How much you can pay through UPI: the standard ₹1 lakh limit, categories allowed up to ₹5 lakh a transaction, the limit for new users, biometric and UPI 123Pay limits, why your bank may allow less, and how UPI Lite works with its ₹1,000 and ₹5,000 limits.",
  excerpt:
    "Most UPI payments are capped at ₹1 lakh, but some categories allow up to ₹5 lakh, and banks can set lower limits. Here's what applies to you, and how UPI Lite handles small payments without a PIN.",
  topic: "everyday-money",
  datePublished: "2026-12-27",
  dateModified: "2026-12-27",
  readMinutes: 4,
  image: {
    src: "https://images.unsplash.com/photo-1595079676339-1534801ad6cf",
    alt: "A smartphone showing a QR code",
    credit: "Markus Winkler",
    creditUrl: "https://unsplash.com/photos/black-android-smartphone-displaying-qr-code-Q6uqw_Hjye8",
  },
  keywords: [
    "upi transaction limit",
    "upi limit per day",
    "upi lite limit",
    "upi 5 lakh limit categories",
    "upi limit new user",
    "upi lite how it works",
  ],
  verifyNote:
    "Topical primer (picked by Bala, 27 Dec 2026). Standard limit up to ₹1 lakh (NPCI FAQ via Equentis; ClearTax; DBS). Higher categories up to ₹5 lakh per txn and ₹10 lakh a day from 15 Sep 2025 (ClearTax, Paytm); P2P stays at existing limits (Business Today Sep 2025). New user ₹5,000 first 24 hrs; UPI 123Pay ₹10,000 per txn (ClearTax; RBI Oct 2024 via Paytm). On-device biometric limit raised to ₹10,000 from 7 Aug 2026 (TeamLease, NPCI 3 Jul 2026). UPI Lite ₹1,000 per txn, ₹5,000 total, replenishment online with AFA, transfer-out facility (NPCI circular 27 Feb 2025 via Outlook Money; Business Standard on RBI Dec 2024). Some sites quote UPI Lite ₹4,000/₹50,000 (Razorpay) - not supported by NPCI/RBI sources, not used. Daily UPI Lite usage cap ₹10,000 quoted by some banks/PhonePe; left out as not in NPCI text seen. Bank-specific counts (20/day) described as 'many banks'.",
  body: [
    { kind: "quote", text: "**In short:** a normal UPI payment can be up to **₹1 lakh**, and that's also the usual daily total. Some categories, such as capital markets, insurance, tax, education and healthcare payments, are allowed **up to ₹5 lakh a transaction**. New users can send only **₹5,000 in the first 24 hours**. Your bank can set lower limits. **UPI Lite** handles small payments without a PIN: up to **₹1,000 a payment**, with up to **₹5,000** in the Lite balance." },

    { kind: "h2", text: "UPI limits at a glance" },
    { kind: "table", headers: ["Type of payment", "Limit"], rows: [
      ["Standard UPI payment (person to person or to a shop)", "Up to ₹1 lakh"],
      ["Higher-limit categories (for example capital markets, insurance, tax, education, healthcare, some verified merchants)", "Up to ₹5 lakh a transaction, up to ₹10 lakh a day in many categories"],
      ["New UPI user, first 24 hours", "₹5,000"],
      ["Payment approved with fingerprint or face on your phone", "Up to ₹10,000 a transaction (from 7 August 2026)"],
      ["UPI 123Pay (feature phones)", "₹10,000 a transaction"],
      ["UPI Lite", "₹1,000 a payment; ₹5,000 balance"],
    ] },
    { kind: "p", text: "The higher category limits started on **15 September 2025**. Person-to-person transfers stayed at the standard limit." },

    { kind: "h2", text: "Why your limit may be lower" },
    { kind: "ul", items: [
      "NPCI's limits are ceilings. Your bank can set a lower per-transaction or daily limit, and many banks also cap the number of UPI payments a day.",
      "The limit is usually per bank account across all UPI apps, not per app.",
      "A higher category limit applies only when the merchant is registered in that category; paying a person never gets the higher limit.",
    ] },

    { kind: "h2", text: "How UPI Lite works" },
    { kind: "ul", items: [
      "UPI Lite is a small balance on your phone, loaded from your bank account, for quick low-value payments **without entering your UPI PIN**.",
      "Each payment can be up to **₹1,000**, and the balance can be up to **₹5,000**.",
      "Topping up happens online with your PIN, and you can set an automatic top-up.",
      "You can move unused Lite balance back to your bank account.",
      "Lite payments don't flood your bank statement with small entries, since they're paid from the Lite balance.",
    ] },
    { kind: "p", text: "Because Lite payments need no PIN, anyone holding your unlocked phone can spend the Lite balance. Keep it modest and lock your phone." },

    { kind: "h2", text: "Staying safe on UPI" },
    { kind: "ul", items: [
      "You never need your PIN to **receive** money. A request asking for your PIN is a payment out.",
      "Check the name shown before you confirm.",
      "Report a fraudulent debit to your bank at once; how quickly you report affects what you can get back. See [RBI's rules on digital fraud compensation](/learn/rbi-digital-fraud-liability-compensation-january-2027).",
    ] },

    { kind: "faq", items: [
      { q: "What is the UPI limit per day?", a: "The standard UPI limit is ₹1 lakh, which most banks apply as the daily total too. Some categories, such as capital markets, insurance, tax and education, allow up to ₹5 lakh a transaction. Your bank may set lower limits." },
      { q: "Can I send ₹5 lakh to a friend on UPI?", a: "No. The ₹5 lakh limit applies only to payments to merchants in notified categories. Person-to-person transfers stay at the standard limit." },
      { q: "What is the UPI Lite limit?", a: "Up to ₹1,000 a payment, with up to ₹5,000 in the UPI Lite balance at a time. Payments don't need a PIN." },
      { q: "Why can I send only ₹5,000 on UPI?", a: "New UPI users are limited to ₹5,000 in the first 24 hours. After that, the normal limits apply." },
    ] },

    { kind: "sources", items: [
      { title: "Outlook Money: NPCI enhances UPI Lite limits (circular of 27 February 2025)", url: "https://www.outlookmoney.com/banking/upi-lite-is-here-with-enhanced-featurescan-you-use-it-online-know-the-details", note: "₹1,000 per transaction, ₹5,000 total; transfer-out facility" },
      { title: "Business Standard: RBI enhances UPI Lite wallet limits", url: "https://www.business-standard.com/finance/news/rbi-enhances-upi-lite-wallet-limits-updates-offline-payments-framework-124120401144_1.html", note: "From ₹500/₹2,000 to ₹1,000/₹5,000" },
      { title: "ClearTax: UPI transaction limit per day, month and transaction (2026)", url: "https://cleartax.in/s/upi-transaction-limit", note: "₹1 lakh standard; new user ₹5,000; 123Pay; higher categories" },
      { title: "Paytm: UPI limits get a boost, ₹5–10 lakh from 15 September", url: "https://paytm.com/blog/news/upi-higher-transaction-limits-sep-2025", note: "Up to ₹5 lakh per transaction, ₹10 lakh daily" },
      { title: "Business Today: NPCI to increase UPI limits for high-value payments", url: "https://www.businesstoday.in/personal-finance/banking/story/npci-to-increase-upi-transaction-limits-for-high-value-payments-from-sept-15-check-updated-limits-493278-2025-09-09", note: "P2P stays at existing limits" },
      { title: "TeamLease RegTech: NPCI raises limit for on-device biometric authentication", url: "https://teamleaseregtech.com/updates/article/57522/npci-notified-regarding-the-enhancement-of-transaction-limit-for-on-de/", note: "₹5,000 to ₹10,000 from 7 August 2026" },
    ] },
  ],
};
