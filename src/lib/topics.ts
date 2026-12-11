// lib/topics.ts: the three pillars and sixteen topics that make up the site's menu.
export type Pillar = { slug: string; name: string; intro: string };
export type Topic = { slug: string; name: string; pillar: string; intro: string; explainerOnly?: boolean };

export const PILLARS: Pillar[] = [
  { slug: "everyday-money", name: "Everyday Money", intro: "Saving, borrowing, insuring and handling foreign currency: the money decisions most families make every year." },
  { slug: "investing", name: "Investing", intro: "How mutual funds, shares, debentures and derivatives work, what they cost and how they are taxed." },
  { slug: "alternatives", name: "Alternatives", intro: "Gold, silver, real estate, crypto, peer-to-peer lending and startup investing, explained with their risks and rules." },
];

export const TOPICS: Topic[] = [
  { slug: "cash-and-savings", name: "Cash & Savings", pillar: "everyday-money", intro: "Savings accounts, fixed and recurring deposits, and small-savings schemes." },
  { slug: "loans", name: "Loans", pillar: "everyday-money", intro: "Home, personal, gold, vehicle and education loans: interest, EMIs and eligibility." },
  { slug: "insurance", name: "Insurance", pillar: "everyday-money", intro: "Term, health, motor and other cover: how policies work and what to compare." },
  { slug: "forex", name: "Dollars & Euro", pillar: "everyday-money", intro: "Exchange rates, sending money abroad and the rules for foreign currency." },
  { slug: "mutual-funds", name: "Mutual Funds", pillar: "investing", intro: "Fund types, SIPs, expense ratios and how mutual fund gains are taxed." },
  { slug: "equity", name: "Equity", pillar: "investing", intro: "How the stock market works, demat accounts, IPOs and taxes on shares." },
  { slug: "debentures-and-bonds", name: "Debentures & Bonds", pillar: "investing", intro: "Corporate debentures, government bonds, ratings and interest." },
  { slug: "futures-and-options", name: "Futures & Options", pillar: "investing", intro: "What derivatives are, how they work and the risks SEBI warns about.", explainerOnly: true },
  { slug: "gold", name: "Gold", pillar: "alternatives", intro: "Physical gold, gold ETFs and funds, and how each is taxed." },
  { slug: "silver", name: "Silver", pillar: "alternatives", intro: "Physical silver and silver ETFs." },
  { slug: "real-estate-investment", name: "Real Estate Investment", pillar: "alternatives", intro: "Property as an investment, REITs and the costs of owning." },
  { slug: "bitcoin-and-crypto", name: "Bitcoin & Crypto", pillar: "alternatives", intro: "How crypto is taxed and regulated in India, and its risks.", explainerOnly: true },
  { slug: "peer-to-peer-lending", name: "Peer-to-Peer Lending", pillar: "alternatives", intro: "RBI-regulated P2P platforms: how lending works and the limits.", explainerOnly: true },
  { slug: "angel-investment", name: "Angel Investment", pillar: "alternatives", intro: "Investing in early-stage startups as an individual.", explainerOnly: true },
  { slug: "venture-capital", name: "Venture Capital", pillar: "alternatives", intro: "How VC funds work and who can invest in them.", explainerOnly: true },
  { slug: "business-and-schemes", name: "Business & Govt Schemes", pillar: "everyday-money", intro: "Government schemes for businesses and entrepreneurs: who qualifies, what support they offer and how to apply." },
  { slug: "money-basics", name: "Money Basics", pillar: "everyday-money", intro: "Budgeting, emergency funds, credit scores and income tax basics." },
];

export const topicBySlug = (s: string) => TOPICS.find((t) => t.slug === s);
export const pillarBySlug = (s: string) => PILLARS.find((p) => p.slug === s);
export const topicsInPillar = (p: string) => TOPICS.filter((t) => t.pillar === p);
