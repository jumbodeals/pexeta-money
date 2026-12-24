import type { Article } from "./types";

export const rbiEMandateRulesAutopay2026: Article = {
  slug: "rbi-e-mandate-rules-autopay-2026",
  title: "RBI E-mandate Rules for Autopay: Limits, Alerts and How to Stop a Debit",
  titleTag: "RBI E-mandate Framework 2026: ₹15,000 Autopay Limit, ₹1 Lakh for SIPs, 24-Hour Alerts",
  metaDescription:
    "How autopay works under RBI's Digital Payments – E-mandate Framework, 2026: one-time registration with OTP or PIN, auto-debits up to ₹15,000 (₹1 lakh for insurance, mutual funds and card bills), a pre-debit alert 24 hours ahead, and how to skip or cancel a mandate free of charge.",
  excerpt:
    "Subscriptions, SIPs, insurance premiums and card bills often go out by autopay. RBI's 2026 e-mandate rules set the limits, the alerts you get before each debit and how to stop one. Here's what they say.",
  topic: "money-basics",
  datePublished: "2026-12-24",
  dateModified: "2026-12-24",
  readMinutes: 4,
  image: {
    src: "https://images.unsplash.com/photo-1599050751795-6cdaafbc2319",
    alt: "A person holding a smartphone over a card reader for a contactless payment",
    credit: "CardMapr.nl",
    creditUrl: "https://unsplash.com/photos/person-using-smartphone-for-contactless-payment-XH2JFgT4Abc",
  },
  keywords: [
    "rbi e-mandate rules",
    "autopay limit 15000",
    "e-mandate 1 lakh mutual fund insurance",
    "pre debit notification 24 hours",
    "how to cancel autopay upi mandate",
    "recurring payment rules india",
  ],
  verifyNote:
    "Primer chosen by Bala (24 Dec 2026). RBI 'Digital Payments – E-mandate Framework, 2026', RBI/DPSS/2026-27/396, 21 Apr 2026, effective immediately (RBI directions page): cards, PPIs, UPI; one-time registration with AFA; first transaction AFA (can combine); validity period stated, modify/withdraw anytime with AFA; variable amount max; ₹15,000 without AFA; ₹1,00,000 for insurance premiums, MF subscriptions, credit card bills; pre-transaction notification ≥24h with merchant, amount, date/time, reference, reason; customer chooses channel; opt out of single transaction or whole mandate with AFA; post-transaction notification incl. grievance details; FASTag/NCMC exempt from pre-debit alert; no charges to customer; dispute redressal; limited liability rules apply; replaces 8 circulars (2019–2024). Business Today 21/22 Apr 2026 corroborates. Mandates on bank accounts via NACH are outside this framework — not stated beyond 'cards, PPIs, UPI'.",
  body: [
    { kind: "quote", text: "**In short:** Under RBI's **Digital Payments – E-mandate Framework, 2026** (21 April 2026), you approve an autopay once with an **OTP or PIN**. After that, debits up to **₹15,000** go through automatically, rising to **₹1 lakh** for **insurance premiums, mutual fund investments and credit card bills**. You get an alert **at least 24 hours** before each debit, and you can **skip one payment or cancel the mandate** at any time, free of charge." },

    { kind: "h2", text: "What it covers" },
    { kind: "p", text: "The framework applies to recurring payments set up on **cards, prepaid instruments (wallets) and UPI**, in India or across borders: streaming subscriptions, SIPs, insurance premiums, card bill payments and similar. It replaced eight earlier RBI circulars issued between 2019 and 2024." },

    { kind: "h2", text: "The limits" },
    { kind: "table", headers: ["Payment", "Auto-debit without OTP/PIN each time"], rows: [
      ["Most recurring payments", "Up to ₹15,000 per transaction"],
      ["Insurance premiums, mutual fund subscriptions, credit card bill payments", "Up to ₹1,00,000 per transaction"],
      ["Anything above the limit", "Needs extra authentication (OTP/PIN) for that debit"],
    ] },
    { kind: "p", text: "For mandates where the amount varies, such as utility bills, you can set a **maximum per transaction** within RBI's cap." },

    { kind: "h2", text: "How it works, step by step" },
    { kind: "ol", items: [
      "**Register once:** the mandate is set up only after an additional factor of authentication (OTP or PIN). The first debit also needs it, and can be done together with registration.",
      "**Validity:** every mandate states how long it runs. You can change that period or withdraw the mandate at any time.",
      "**Pre-debit alert:** at least **24 hours** before each debit you get a message with the merchant's name, amount, date and time, the mandate reference and the reason. You can choose SMS or email.",
      "**Debit:** the payment goes through if it's within the limit and you haven't opted out.",
      "**Post-debit alert:** you get a message with the merchant, amount, references and how to complain.",
    ] },
    { kind: "p", text: "FASTag and National Common Mobility Card top-ups are the exception: they don't need a pre-debit alert." },

    { kind: "h2", text: "Skipping or cancelling" },
    { kind: "ul", items: [
      "**Skip one debit:** you can opt out of a single transaction through the facility your bank, card issuer or UPI app provides.",
      "**Cancel the mandate:** you can withdraw it at any time. Both actions need an OTP or PIN, and you get a confirmation.",
      "**No charges:** banks can't charge you for e-mandates on recurring payments.",
    ] },

    { kind: "h2", text: "If something goes wrong" },
    { kind: "p", text: "Your card issuer or bank must have a system to handle disputes. RBI's rules limiting your liability for unauthorised transactions also apply to e-mandate debits; see [RBI's digital fraud liability rules](/learn/rbi-digital-fraud-liability-compensation-january-2027). If you run SIPs, read [how SIPs work](/learn/what-is-sip-how-it-works)." },

    { kind: "faq", items: [
      { q: "What is the autopay limit without OTP in India?", a: "₹15,000 per transaction for most recurring payments, and ₹1 lakh for insurance premiums, mutual fund subscriptions and credit card bill payments." },
      { q: "Will I be told before an autopay debit?", a: "Yes. The bank must send a pre-debit alert at least 24 hours before, except for FASTag and NCMC top-ups." },
      { q: "Can I stop a single autopay payment?", a: "Yes. You can opt out of one transaction or the whole mandate, confirmed with an OTP or PIN." },
      { q: "Do banks charge for e-mandates?", a: "No. RBI says no charges may be levied on customers for e-mandates for recurring transactions." },
      { q: "Which payments does the e-mandate framework cover?", a: "Recurring payments on cards, prepaid payment instruments and UPI." },
    ] },

    { kind: "sources", items: [
      { title: "RBI: Digital Payments – E-mandate Framework, 2026 (21 Apr 2026)", url: "https://rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=13374", note: "Limits, registration, alerts, opt-out, charges, disputes" },
      { title: "Business Today: RBI caps recurring payments at ₹15,000 without OTP (21 Apr 2026)", url: "https://www.businesstoday.in/personal-finance/news/story/rbi-caps-recurring-payments-at-rs15000-without-otp-under-new-e-mandate-framework-526759-2026-04-21" },
      { title: "Business Today: RBI auto-pay rules changed — SIPs, OTTs and other payments (22 Apr 2026)", url: "https://www.businesstoday.in/personal-finance/news/story/rbi-auto-pay-rules-changed-what-happens-to-your-sips-otts-and-other-payments-526829-2026-04-22", note: "₹1 lakh limit for insurance, mutual funds and card bills" },
      { title: "Khaitan & Co. via Legal500: E-mandate Framework (11 Jun 2026)", url: "https://www.legal500.com/intelligence/india/criminal-law/e-mandate-framework-%7C-digital-payments", note: "Consolidation of earlier circulars" },
    ] },
  ],
};
