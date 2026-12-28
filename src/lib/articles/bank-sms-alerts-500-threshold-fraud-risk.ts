import type { Article } from "./types";

export const bankSmsAlerts500ThresholdFraudRisk: Article = {
  slug: "bank-sms-alerts-500-threshold-fraud-risk",
  title: "No SMS for Payments Up to ₹500: Sensible Clean-Up or a Blind Spot for Fraud?",
  titleTag: "Bank SMS Alerts Only Above ₹500 From 1 January 2027: Convenience or Fraud Risk?",
  metaDescription:
    "From 1 January 2027, banks no longer have to send an SMS for electronic transactions of ₹500 or less. Why the rule changed, which banks are dropping small-value SMS and when, why alerts matter under RBI's fraud-liability rules, and how to keep track of small debits.",
  excerpt:
    "Most UPI payments are small, so the ₹500 cut-off will remove a large share of bank SMS alerts. That cuts clutter, but alerts are also how most people spot a fraud in time. Here's the trade-off, and how to cover the gap.",
  topic: "money-basics",
  datePublished: "2026-12-28",
  dateModified: "2026-12-28",
  readMinutes: 7,
  image: {
    src: "https://images.unsplash.com/photo-1526045612212-70caf35c14df",
    alt: "A person using a smartphone",
    credit: "freestocks",
    creditUrl: "https://unsplash.com/photos/selective-focus-photography-of-person-using-smartphone-mw6Onwg4frY",
  },
  keywords: [
    "sms alert 500 rupees rbi",
    "bank sms alerts january 2027",
    "upi sms alert stopped",
    "hdfc icici sms alert 500",
    "small upi transaction alert",
    "rbi transaction alert rules",
  ],
  verifyNote:
    "Editorial primer 2 of the 15-day plan (28 Dec 2026). RBI Third Amendment Directions 24 Jun 2026 (RBI/2026-27/167): SMS mandatory above ₹500, optional and free up to ₹500; email for all EBTs where registered; reply number in SMS; applies to EBTs on/after 1 Jan 2027 (RBI notification text via circular index; PSU Connect; Business Today). Bank dates: HDFC 1 Jan (UPI ≤₹500, email continues; 2024 thresholds ₹100 sent/₹500 received), ICICI 7 Jan (all EBTs ≤₹500 incl. ATM, cards; FASTag SMS continues), Axis 15 Jan (Business Today, PSU Connect). HDFC rationale: customers called low-value SMS redundant as UPI apps notify (PSU Connect). UPI Jan-Jun 2026: 13,300 crore txns, avg ₹1,297, 9.6% of value (newsonair/RBI). Merchant ATS ₹592 in 2025 (DT Next/IANS citing report). Liability rules from our RBI fraud article (notification 13543): zero liability for third-party breach if reported within 5 calendar days; customer bears loss till reporting if negligent; ₹25,000 / 85% compensation once. Did not claim share of txns below ₹500 (only secondary source). Reasoning about detection is analysis, no forecast.",
  body: [
    { kind: "quote", text: "**In short:** from **1 January 2027**, banks must send an instant SMS only for electronic transactions **above ₹500**. For smaller ones, each bank decides; if it sends one, it can't charge for it. HDFC Bank, ICICI Bank and Axis Bank are among those dropping small-value SMS in January. The change cuts clutter for heavy UPI users, but it removes the alert many people rely on to spot an unfamiliar debit, at a time when RBI's fraud rules make **reporting within 5 days** decisive. Email and app alerts can fill the gap, if you switch them on." },

    { kind: "h2", text: "The issue" },
    { kind: "p", text: "Every UPI payment has, until now, triggered an SMS from the bank. On 24 June 2026, RBI revised its directions on customer protection in electronic banking. One line changed the alert rule: banks must send an instant SMS for every electronic transaction of more than ₹500; for amounts up to ₹500, they may decide under their own policy, without charging the customer. The rule applies to transactions from 1 January 2027." },
    { kind: "p", text: "Banks have moved quickly. **HDFC Bank** stops SMS for UPI payments of ₹500 or less from 1 January, **ICICI Bank** for all electronic transactions of that size, including card payments and ATM withdrawals, from 7 January, and **Axis Bank** from 15 January. Others, including SBI, Kotak Mahindra, IndusInd and Canara Bank, are revising their policies." },

    { kind: "h2", text: "Background: why small payments dominate" },
    { kind: "p", text: "UPI has become a micro-payments system. In January-June 2026 it processed 13,300 crore transactions, with an average value of just ₹1,297, and accounted for only 9.6% of the value of all payments, according to RBI. Payments to merchants are smaller still, averaging ₹592 in 2025. The average hides a long tail of tea, auto and grocery payments well below ₹500. For a heavy user, that means dozens of SMS a week." },
    { kind: "p", text: "HDFC Bank says customers had called low-value SMS alerts redundant, because UPI apps already show a notification for every payment. The bank had already narrowed UPI alerts in 2024, to payments above ₹100 sent and ₹500 received." },

    { kind: "h2", text: "What the rules say about alerts and fraud" },
    { kind: "table", headers: ["Rule from 1 January 2027", "What it means"], rows: [
      ["SMS above ₹500", "Mandatory, instant, for every electronic banking transaction"],
      ["SMS up to ₹500", "Bank's choice; free if sent"],
      ["Email", "Mandatory for every electronic transaction, where you have registered an email address"],
      ["Reply number", "Each alert SMS must carry a number you can reply to, to object to a transaction"],
      ["Reporting a fraud", "If neither you nor the bank was at fault, you lose nothing if you report within 5 calendar days"],
      ["Small-fraud compensation", "85% of the loss or ₹25,000, whichever is lower, once in a lifetime, if reported within 5 days"],
    ] },
    { kind: "p", text: "The link between the two halves of this table is the point. RBI's liability rules reward **prompt reporting**, and an alert is usually how a customer learns that a transaction happened. Where the SMS disappears, the email and the app notification become the only prompts. See our explainer on [RBI's new digital fraud rules](/learn/rbi-digital-fraud-liability-compensation-january-2027)." },

    { kind: "h2", text: "The competing views" },
    { kind: "p", text: "**The case for the change.** SMS is an expensive, cluttered channel for payments the customer has just made and seen on screen. Banks still must email every transaction, the app shows them all, and SMS stays mandatory where most of the money is. Banks can keep sending small-value SMS if they choose, and RBI has barred them from charging for it." },
    { kind: "p", text: "**The case for concern.** Not every small debit is one the customer made: a fraudster with access to an account or a card can take money in small amounts, and those debits will now arrive without an SMS at banks that drop them. Email alerts land in inboxes many people don't watch, and app notifications depend on the app being installed and allowed to notify. Business Today's report on the change noted that checking statements and reporting suspicious payments will matter more under the new framework." },
    { kind: "p", text: "Both views can be true at once. For a user who keeps the bank app's notifications on and reads them, little changes. For one who relied on SMS alone, a whole class of transactions becomes silent." },

    { kind: "h2", text: "What it means for a household" },
    { kind: "ul", items: [
      "**Check the email address** your bank has on record, through its app, net banking or a branch, never through a link in a message.",
      "**Turn on notifications** in your bank's app, not only the UPI app.",
      "**Look at your statement weekly** for small debits you don't recognise.",
      "**Report quickly.** Use the reply number in an alert SMS, the bank's 24x7 channels, the cyber fraud helpline 1930 or cybercrime.gov.in. Zero liability and the ₹25,000 compensation both depend on reporting within 5 days.",
      "**Help older family members** who read SMS but not email to set this up.",
    ] },
    { kind: "p", text: "If you use UPI Lite, payments up to ₹1,000 already go through without a PIN; see [UPI limits and UPI Lite](/learn/upi-transaction-limits-upi-lite-explained). For common scams, see our [scam alert](/learn/whatsapp-scam-alert-sebi-investment-scams)." },

    { kind: "h2", text: "What to watch" },
    { kind: "ul", items: [
      "**1 January 2027:** the new rules take effect; HDFC Bank's change starts.",
      "**7 January 2027:** ICICI Bank stops SMS for transactions of ₹500 or less.",
      "**15 January 2027:** Axis Bank's change starts.",
      "Your own bank's notice: dates and thresholds differ from bank to bank.",
    ] },

    { kind: "faq", items: [
      { q: "Will I stop getting SMS for UPI payments under ₹500?", a: "Only if your bank chooses to stop. From 1 January 2027, banks must send an SMS for electronic transactions above ₹500; for ₹500 or less they decide. HDFC, ICICI and Axis Bank have announced they will stop." },
      { q: "Will I still get any alert for small payments?", a: "Yes. Banks must email you for every electronic transaction if you have registered an email address, and your bank and UPI apps can show notifications." },
      { q: "Can my bank charge for SMS alerts?", a: "No. Mandatory alerts above ₹500 and any SMS a bank chooses to send for ₹500 or less must be free." },
      { q: "Why does reporting time matter?", a: "Under RBI's rules from 1 January 2027, you lose nothing on a fraud that wasn't your or the bank's fault if you report it within 5 calendar days, and the one-time compensation of up to ₹25,000 also needs reporting within 5 days." },
    ] },

    { kind: "sources", items: [
      { title: "RBI: Commercial Banks – Responsible Business Conduct Third Amendment Directions, 2026 (24 June 2026)", url: "https://www.rbi.org.in/scripts/notificationuser.aspx?Id=13543", note: "Alert rules, reporting and liability, effective 1 January 2027" },
      { title: "RBI circular index: Local Area Banks directions, paragraph 16D", url: "https://rbi.org.in/scripts/BS_CircularIndexDisplay.aspx?Id=13546", note: "SMS mandatory above ₹500; optional and free up to ₹500" },
      { title: "PSU Connect: No mandatory SMS alerts for payments up to ₹500 from 1 January 2027", url: "https://www.psuconnect.in/bank-news/new-bank-rule-no-mandatory-sms-alerts-for-payments-up-to-500-from-jan-1-2027", note: "HDFC and ICICI changes; HDFC's stated reason; email and reply-number rules" },
      { title: "Business Today: Your bank may stop sending SMS alerts from January (22 Dec 2026)", url: "https://www.businesstoday.in/india/story/making-small-upi-payments-your-bank-may-stop-sending-sms-alerts-from-january-heres-why-574883-2026-12-22", note: "HDFC, ICICI and Axis dates; other banks revising" },
      { title: "News On AIR: UPI continues to dominate India's digital payments (RBI data)", url: "https://newsonair.gov.in/upi-continues-to-dominate-indias-digital-payment-ecosystem-rbi/", note: "13,300 crore transactions, ₹1,297 average, 9.6% of value, January-June 2026" },
      { title: "DT Next: UPI payments surge 33% to 228.5 billion transactions in 2025", url: "https://www.dtnext.in/amp/story/news/business/upi-payments-surge-33-pc-to-2285-billion-transactions-in-2025-bharat-billpay-up-40-pc", note: "Merchant payments average ₹592" },
      { title: "RBI press release: Review of framework of limiting customer liability in digital transactions (24 June 2026)", url: "https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=63011" },
    ] },
  ],
};
