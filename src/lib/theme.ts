// lib/theme.ts: colours and icons per pillar and topic (static class strings so Tailwind keeps them).
import {
  Banknote, Bitcoin, ChartCandlestick, ChartColumn, ChartLine, Coins, Gem, Globe, HandCoins, House,
  Landmark, PiggyBank, Rocket, ShieldCheck, Users, Wallet, Calculator, Percent, Receipt, Sprout, Repeat, Armchair, TrendingUp, KeyRound, Award, type LucideIcon,
} from "lucide-react";

export type Tone = { text: string; bg: string; soft: string; border: string; bar: string; grad: string };

export const PILLAR_TONE: Record<string, Tone> = {
  "everyday-money": { text: "text-emerald-700", bg: "bg-emerald-600", soft: "bg-emerald-50", border: "border-emerald-500", bar: "bg-emerald-600", grad: "from-emerald-600 to-teal-500" },
  investing: { text: "text-blue-700", bg: "bg-blue-600", soft: "bg-blue-50", border: "border-blue-500", bar: "bg-blue-600", grad: "from-blue-700 to-indigo-500" },
  alternatives: { text: "text-amber-700", bg: "bg-amber-500", soft: "bg-amber-50", border: "border-amber-500", bar: "bg-amber-500", grad: "from-amber-500 to-orange-500" },
};

export const TOPIC_ICON: Record<string, LucideIcon> = {
  "cash-and-savings": PiggyBank,
  loans: House,
  insurance: ShieldCheck,
  forex: Globe,
  "money-basics": Wallet,
  "business-and-schemes": Landmark,
  "mutual-funds": ChartColumn,
  equity: ChartLine,
  "debentures-and-bonds": Landmark,
  "futures-and-options": ChartCandlestick,
  gold: Coins,
  silver: Gem,
  "real-estate-investment": House,
  "bitcoin-and-crypto": Bitcoin,
  "peer-to-peer-lending": HandCoins,
  "angel-investment": Rocket,
  "venture-capital": Users,
};

export const CALC_ICON: Record<string, LucideIcon> = {
  "emi-calculator": House,
  "sip-calculator": ChartColumn,
  "fd-calculator": PiggyBank,
  "home-loan-eligibility-calculator": Calculator,
  "income-tax-calculator": Receipt,
  "ppf-calculator": Sprout,
  "rd-calculator": Repeat,
  "retirement-calculator": Armchair,
  "capital-gains-calculator": TrendingUp,
  "hra-calculator": KeyRound,
  "gratuity-calculator": Award,
  "gst-calculator": Percent,
};

export const CALC_TONE: Record<string, string> = {
  "emi-calculator": "from-emerald-600 to-teal-500",
  "sip-calculator": "from-blue-700 to-indigo-500",
  "fd-calculator": "from-fuchsia-600 to-pink-500",
  "home-loan-eligibility-calculator": "from-amber-500 to-orange-500",
  "income-tax-calculator": "from-rose-600 to-red-500",
  "ppf-calculator": "from-green-600 to-lime-500",
  "rd-calculator": "from-cyan-600 to-sky-500",
  "retirement-calculator": "from-violet-600 to-purple-500",
  "capital-gains-calculator": "from-indigo-700 to-blue-500",
  "hra-calculator": "from-teal-600 to-emerald-500",
  "gratuity-calculator": "from-orange-600 to-amber-500",
  "gst-calculator": "from-slate-700 to-slate-500",
};

export { Banknote, Percent };
