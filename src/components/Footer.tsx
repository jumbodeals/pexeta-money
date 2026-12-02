import Link from "next/link";
import { DISCLAIMER_SHORT, SITE_NAME } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-line bg-paper">
      <div className="mx-auto max-w-6xl px-4 py-10 text-sm text-muted">
        <p className="max-w-3xl">{DISCLAIMER_SHORT}</p>
        <nav className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
          <Link href="/about">About</Link>
          <Link href="/editorial-policy">Editorial policy</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/disclaimer">Disclaimer</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </nav>
        <p className="mt-5">© {new Date().getFullYear()} {SITE_NAME}, a Pexeta Analytics Solutions website.</p>
      </div>
    </footer>
  );
}
