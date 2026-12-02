import Link from "next/link";
import { PILLARS } from "@/lib/topics";

export default function Header() {
  return (
    <header className="border-b border-line bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4">
        <Link href="/" className="text-xl font-extrabold tracking-tight text-ink">
          pexeta<span className="text-brand">.money</span>
        </Link>
        <nav className="flex flex-wrap gap-x-5 gap-y-1 text-sm font-medium text-muted">
          {PILLARS.map((p) => (
            <Link key={p.slug} href={`/${p.slug}`} className="hover:text-brand">{p.name}</Link>
          ))}
          <Link href="/calculators" className="hover:text-brand">Calculators</Link>
          <Link href="/about" className="hover:text-brand">About</Link>
        </nav>
      </div>
    </header>
  );
}
