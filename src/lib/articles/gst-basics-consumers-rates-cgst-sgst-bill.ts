import type { Article } from "./types";

export const gstBasicsConsumersRatesCgstSgstBill: Article = {
  slug: "gst-basics-consumers-rates-cgst-sgst-bill",
  title: "GST Basics for Consumers: Rates, CGST/SGST/IGST and How to Read Your Bill",
  titleTag: "GST Basics for Consumers: 5%, 18%, 40% Rates and Reading Your Bill (2026)",
  metaDescription:
    "How GST works for shoppers in India: the 5%, 18% and 40% rates since 22 September 2025, why your bill shows CGST and SGST or IGST, how to work out GST on a price, and how to check a GSTIN.",
  excerpt:
    "Since 22 September 2025, GST has two main rates, 5% and 18%, plus a 40% rate for a few luxury and sin goods. Here is how those rates show up on your bill as CGST, SGST or IGST, how to work out the tax yourself and what to check on an invoice.",
  topic: "money-basics",
  datePublished: "2026-12-20",
  dateModified: "2026-12-20",
  readMinutes: 6,
  image: {
    src: "https://images.unsplash.com/photo-1731686602391-7484df33a03c",
    alt: "A shop receipt on a wooden table",
    credit: "Annie Spratt",
    creditUrl: "https://unsplash.com/photos/a-receipt-sitting-on-top-of-a-wooden-table-recgFWxDO1Y",
  },
  keywords: [
    "gst basics for consumers",
    "gst rates 2026 india",
    "cgst sgst igst difference",
    "how to read gst bill",
    "gst calculation on price",
    "verify gstin",
  ],
  verifyNote:
    "Plan sheet row 34 (20 Dec 2026). 56th GST Council, 3 Sep 2025: four slabs (5/12/18/28) to 5% merit and 18% standard, plus 40% special rate; effective 22 Sep 2025 except cigarettes, chewing tobacco, unmanufactured tobacco, beedi (PIB; GST Council FAQ). Item examples (butter/ghee/paneer 12→5; individual life & health insurance exempt; small cars and ≤350cc two-wheelers 28→18; >350cc motorcycles and other non-alcoholic beverages to 40%) from PIB/West Bengal CT summary/Vyapar/TaxGuru. CGST+SGST halves intra-state; IGST full rate inter-state and on imports (ClearTax, BankBazaar). Rule 46 invoice particulars incl. supplier GSTIN (CBIC). Worked examples are arithmetic only. Calculator /calculators/gst-calculator.",
  body: [
    { kind: "quote", text: "**In short:** Since **22 September 2025**, GST has two main rates, **5%** (merit rate) and **18%** (standard rate), plus a special **40%** rate for a few luxury and sin goods. Some essentials are **nil-rated**. When you buy within your state, the bill splits GST into equal **CGST + SGST**; when the seller is in another state, it shows **IGST** at the full rate. The total tax is the same either way." },

    { kind: "h2", text: "What GST is" },
    { kind: "p", text: "The Goods and Services Tax is the tax added to most goods and services you buy in India. The seller collects it from you and pays it to the government. The **GST Council**, made up of the Union Finance Minister and state finance ministers, decides the rates." },

    { kind: "h2", text: "The rates since 22 September 2025" },
    { kind: "p", text: "At its 56th meeting on **3 September 2025**, the GST Council cut the structure from four slabs (5%, 12%, 18%, 28%) to two main rates plus a special rate. The new rates took effect on 22 September 2025 for all goods and services except cigarettes, chewing tobacco products such as zarda, unmanufactured tobacco and beedi." },
    { kind: "table", headers: ["Rate", "What it covers", "Examples of changes from 22 Sep 2025"], rows: [
      ["**Nil / exempt**", "Selected essentials and services", "Individual life and health insurance (from 18%); notebooks, pencils, erasers"],
      ["**5%** (merit rate)", "Essentials and everyday goods", "Butter, ghee, paneer, packaged namkeen (from 12%); chocolates, biscuits, ice cream (from 18%)"],
      ["**18%** (standard rate)", "Most goods and services", "Small cars and two-wheelers up to 350cc (from 28%); air conditioners (from 28%)"],
      ["**40%** (special rate)", "Select luxury and sin goods", "Pan masala, aerated drinks and other non-alcoholic beverages; motorcycles above 350cc"],
    ] },
    { kind: "p", text: "Some goods, such as gold and jewellery, have their own separate rates. For any single product, the rate depends on its HSN classification, so check the item's line on the bill." },

    { kind: "h2", text: "CGST, SGST and IGST on your bill" },
    { kind: "table", headers: ["Where the seller is", "What the bill shows", "₹1,000 item at 18%"], rows: [
      ["**Same state as you**", "CGST (to the Centre) + SGST (to your state), each half the rate", "CGST ₹90 + SGST ₹90 = ₹180"],
      ["**Union territory without a legislature**", "CGST + UTGST, each half the rate", "CGST ₹90 + UTGST ₹90 = ₹180"],
      ["**Another state, or an import**", "IGST at the full rate", "IGST ₹180"],
    ] },
    { kind: "p", text: "You pay the same total in every case. The split only decides which government gets the money." },

    { kind: "h2", text: "How to work out GST yourself" },
    { kind: "formula", text: "GST = Price before tax × Rate ÷ 100", note: "₹2,000 at 5% → GST ₹100 → total ₹2,100" },
    { kind: "formula", text: "Price before tax = Price including GST ÷ (1 + Rate ÷ 100)", note: "₹1,180 including 18% GST → ₹1,180 ÷ 1.18 = ₹1,000 before tax; GST ₹180" },
    { kind: "calc", calc: "gst-calculator", text: "Add GST to a price or take it out with the GST calculator" },

    { kind: "h2", text: "What a proper GST invoice shows" },
    { kind: "p", text: "Under Rule 46 of the CGST Rules, a registered seller's tax invoice must carry, among other things:" },
    { kind: "ul", items: [
      "The seller's **name, address and GSTIN** (a 15-character GST number).",
      "A **serial number** and **date**.",
      "The **HSN code** (goods) or **SAC code** (services) where required.",
      "A **description, quantity and taxable value** of each item, with any discount.",
      "The **rate and amount** of CGST, SGST/UTGST or IGST.",
      "The **place of supply**, which decides whether CGST + SGST or IGST applies.",
    ] },

    { kind: "h2", text: "What it means for you" },
    { kind: "ul", items: [
      "**Check the GSTIN** on a bill that charges GST using **Search Taxpayer** on the GST portal. It should show an active registration in the seller's name.",
      "**Look at the rate on each line,** especially after a rate change, and compare it with the item's current rate.",
      "**Ask for a proper invoice** for large purchases. It is your record of the price and tax you paid.",
      "**A business can claim GST back as input tax credit; you usually can't.** For a household buyer, GST is part of the final cost.",
    ] },

    { kind: "faq", items: [
      { q: "What are the GST rates in India now?", a: "Since 22 September 2025, the main rates are 5% and 18%, with a special 40% rate for select luxury and sin goods. Some items are nil-rated or exempt, and a few, such as gold, have separate rates." },
      { q: "Why does my bill show both CGST and SGST?", a: "The seller is in your state, so GST is split equally between the Centre (CGST) and the state (SGST). At 18%, that is 9% each." },
      { q: "Why does an online order show IGST?", a: "The seller is shipping from another state, so the full rate is charged as IGST. The total tax is the same as CGST + SGST." },
      { q: "How do I remove GST from a price?", a: "Divide the price by 1 plus the rate. ₹1,180 including 18% GST is ₹1,180 ÷ 1.18 = ₹1,000 before tax." },
      { q: "How can I check a seller's GSTIN?", a: "Use Search Taxpayer on the GST portal (gst.gov.in) and enter the GSTIN to see the registered name and status." },
    ] },

    { kind: "sources", items: [
      { title: "PIB: GST Council reduces slabs to 5% and 18% with a 40% special rate (56th meeting, 3 September 2025)", url: "https://pib.gov.in/PressReleasePage.aspx?PRID=2164586", note: "Rate structure" },
      { title: "GST Council / PIB: FAQs on the decisions of the 56th GST Council", url: "https://gstcouncil.gov.in/sites/default/files/2025-09/faq.pdf", note: "Effective date and exceptions" },
      { title: "Commercial Taxes Directorate, West Bengal: Major recommendations of the 56th GST Council (Part B)", url: "https://comtax.wb.gov.in/GST/GST_PPU/Major%20recommendations_56th%20GSTCM%20Part%20B_20250909.pdf", note: "Item-wise rate changes" },
      { title: "PIB factsheet: GST reforms on consumer electronics and durables (September 2025)", url: "https://pib.gov.in/FactsheetDetails.aspx?Id=149274", note: "ACs, TVs, dishwashers 28% to 18%" },
      { title: "CBIC: Invoice Rules (Rule 46, tax invoice particulars)", url: "https://cbic-gst.gov.in/gst-invoice-rules.html" },
      { title: "GST portal: Search Taxpayer", url: "https://services.gst.gov.in/services/searchtp", note: "Check a GSTIN" },
      { title: "ClearTax: GST rates in India 2026", url: "https://cleartax.in/s/gst-rates", note: "CGST and SGST are each half the IGST rate" },
      { title: "Vyapar: GST rates in India 2026-27", url: "https://vyaparapp.in/blog/new-gst-rates/", note: "Insurance exemption and examples" },
    ] },
  ],
};
