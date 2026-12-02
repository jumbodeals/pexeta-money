// lib/articles/index.ts: register every article here.
import type { Article } from "./types";
import { howHomeLoanEmiIsCalculated } from "./how-home-loan-emi-is-calculated";
import { fixedDepositInterestTdsInsurance } from "./fixed-deposit-interest-tds-insurance";

export const ARTICLES: Article[] = [
  howHomeLoanEmiIsCalculated,
  fixedDepositInterestTdsInsurance,
];

export const articleBySlug = (s: string) => ARTICLES.find((a) => a.slug === s);
export const articlesInTopic = (t: string) =>
  ARTICLES.filter((a) => a.topic === t).sort((a, b) => b.datePublished.localeCompare(a.datePublished));
export const latestArticles = (n: number) =>
  [...ARTICLES].sort((a, b) => b.datePublished.localeCompare(a.datePublished)).slice(0, n);
