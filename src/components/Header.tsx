import Link from "next/link";
import { BookOpen, Calculator, ShieldCheck } from "lucide-react";
import { PILLARS, TOPICS } from "@/lib/topics";
import { PILLAR_TONE } from "@/lib/theme";

export default function Header() {
  const today = new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" });
  return (
    <header>
      {/* Utility bar */}
      <div className="bg-navy text-xs text-slate-300">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-2">
          <span>{today}</span>
          <span className="flex items-center gap-1.5"><ShieldCheck size={14} className="text-emerald-400" /> Education only · Every article sourced and editor-reviewed</span>
        </div>
      </div>

      {/* Masthead */}
      <div className="bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-5">
          <Link href="/" className="flex items-center gap-2">
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-gradient-to-br from-emerald-600 to-teal-500 text-xl font-black text-white">₹</span>
            <span className="text-3xl font-black tracking-tight text-navy">pexeta<span className="text-brand">.money</span></span>
          </Link>
          <div className="flex gap-2 text-sm">
            <Link href="/calculators" className="flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 font-semibold text-navy hover:brightness-95">
              <Calculator size={16} /> Free calculators
            </Link>
            <Link href="/editorial-policy" className="hidden items-center gap-1.5 rounded-full border border-line px-4 py-2 font-medium text-muted hover:text-brand sm:flex">
              <BookOpen size={16} /> How we write
            </Link>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <nav className="bg-brand-dark">
        <div className="mx-auto flex max-w-6xl flex-wrap gap-x-1 px-2 text-sm font-semibold text-white">
          <Link href="/" className="px-3 py-3 hover:bg-white/10">Home</Link>
          {PILLARS.map((p) => (
            <Link key={p.slug} href={`/${p.slug}`} className="px-3 py-3 hover:bg-white/10">{p.name}</Link>
          ))}
          <Link href="/calculators" className="px-3 py-3 hover:bg-white/10">Calculators</Link>
          <Link href="/about" className="px-3 py-3 hover:bg-white/10">About</Link>
        </div>
      </nav>

      {/* Topic strip */}
      <div className="border-b border-line bg-white">
        <div className="mx-auto flex max-w-6xl gap-x-4 overflow-x-auto whitespace-nowrap px-4 py-2 text-[13px]">
          {TOPICS.map((t) => (
            <Link key={t.slug} href={`/topics/${t.slug}`} className={`font-medium ${PILLAR_TONE[t.pillar].text} hover:underline`}>{t.name}</Link>
          ))}
        </div>
      </div>
    </header>
  );
}
