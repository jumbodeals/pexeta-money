import Link from "next/link";
import { BookOpen, Calculator, Search, ShieldCheck } from "lucide-react";
import { PILLARS, TOPICS } from "@/lib/topics";
import { PILLAR_TONE } from "@/lib/theme";

export default function Header() {
  return (
    <header>
      {/* Utility bar */}
      <div className="bg-navy text-xs text-slate-300">
        <div className="mx-auto flex max-w-6xl items-center justify-center px-4 py-2 text-center">
          <span className="flex items-center gap-1.5"><ShieldCheck size={14} className="text-emerald-400" /> Education only · Every article sourced and editor-reviewed</span>
        </div>
      </div>

      {/* Masthead */}
      <div className="bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4 sm:py-5">
          <Link href="/" className="flex items-center gap-2">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg sm:h-10 sm:w-10 bg-gradient-to-br from-emerald-600 to-teal-500 text-xl font-black text-white">₹</span>
            <span className="text-xl font-black tracking-tight text-navy sm:text-3xl">pexeta<span className="text-brand">.money</span></span>
          </Link>
          <div className="flex items-center gap-2 text-sm">
            <Link href="/search" aria-label="Search" className="grid h-10 w-10 place-items-center rounded-full border border-line text-muted hover:border-brand hover:text-brand"><Search size={18} /></Link>
            <Link href="/calculators" aria-label="Free calculators" className="flex items-center gap-1.5 rounded-full bg-accent px-3 py-2 sm:px-4 font-semibold text-navy hover:brightness-95">
              <Calculator size={16} /> <span className="hidden sm:inline">Free calculators</span>
            </Link>
            <Link href="/editorial-policy" className="hidden items-center gap-1.5 rounded-full border border-line px-4 py-2 font-medium text-muted hover:text-brand sm:flex">
              <BookOpen size={16} /> How we write
            </Link>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <nav className="bg-brand-dark">
        <div className="mx-auto flex max-w-6xl gap-x-1 overflow-x-auto whitespace-nowrap px-2 text-sm font-semibold text-white">
          <Link href="/" className="px-3 py-3 hover:bg-white/10">Home</Link>
          {PILLARS.map((p) => (
            <Link key={p.slug} href={`/${p.slug}`} className="px-3 py-3 hover:bg-white/10">{p.name}</Link>
          ))}
          <Link href="/calculators" className="px-3 py-3 hover:bg-white/10">Calculators</Link>
          <Link href="/glossary" className="px-3 py-3 hover:bg-white/10">Glossary</Link>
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
