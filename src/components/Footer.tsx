import Link from "next/link";
import { DISCLAIMER_SHORT, SITE_NAME, SITE_TAGLINE } from "@/lib/site";
import { PILLARS, topicsInPillar } from "@/lib/topics";
import { CALCULATORS } from "@/lib/calculators";

export default function Footer() {
  return (
    <footer className="mt-16 bg-navy text-sm text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-5">
        <div className="md:col-span-1">
          <p className="text-xl font-black text-white">pexeta<span className="text-emerald-400">.money</span></p>
          <p className="mt-2 font-semibold text-slate-200">{SITE_TAGLINE}</p>
          <p className="mt-1 text-slate-400">Sourced guides to saving, borrowing and investing in India.</p>
        </div>
        {PILLARS.map((p) => (
          <div key={p.slug}>
            <Link href={`/${p.slug}`} className="font-semibold text-white">{p.name}</Link>
            <ul className="mt-2 space-y-1">
              {topicsInPillar(p.slug).map((t) => <li key={t.slug}><Link href={`/topics/${t.slug}`} className="hover:text-white">{t.name}</Link></li>)}
            </ul>
          </div>
        ))}
        <div>
          <Link href="/calculators" className="font-semibold text-white">Calculators</Link>
          <ul className="mt-2 space-y-1">
            {CALCULATORS.map((c) => <li key={c.slug}><Link href={`/calculators/${c.slug}`} className="hover:text-white">{c.name}</Link></li>)}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-6 text-xs text-slate-400">
          <p className="max-w-4xl">{DISCLAIMER_SHORT}</p>
          <nav className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-slate-300">
            <Link href="/about">About</Link>
            <Link href="/editorial-policy">Editorial policy</Link>
            <Link href="/author/balasubramanian-va">Our editor</Link>
            <Link href="/glossary">Glossary</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/disclaimer">Disclaimer</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </nav>
          <p className="mt-4">© {new Date().getFullYear()} {SITE_NAME}, a Pexeta Analytics Solutions website.</p>
        </div>
      </div>
    </footer>
  );
}
