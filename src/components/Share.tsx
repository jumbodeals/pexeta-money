"use client";
import { useState } from "react";
import { Check, Link, MessageCircle } from "lucide-react";

const Txt = (t: string) => function TxtIcon() { return <span className="text-[13px] font-black leading-none">{t}</span>; };

export default function Share({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const u = encodeURIComponent(url), t = encodeURIComponent(title);
  const links = [
    { name: "WhatsApp", href: `https://wa.me/?text=${t}%20${u}`, I: () => <MessageCircle size={14} />, cls: "bg-[#25D366]" },
    { name: "X", href: `https://twitter.com/intent/tweet?url=${u}&text=${t}`, I: Txt("𝕏"), cls: "bg-black" },
    { name: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`, I: Txt("in"), cls: "bg-[#0A66C2]" },
  ];
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-sm font-semibold text-muted">Share</span>
      {links.map(({ name, href, I, cls }) => (
        <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={`Share on ${name}`}
          className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold text-white ${cls} hover:opacity-90`}>
          <I /> {name}
        </a>
      ))}
      <button type="button" onClick={async () => { try { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch {} }}
        className="flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 text-xs font-semibold hover:border-brand">
        {copied ? <Check size={14} className="text-brand" /> : <Link size={14} />} {copied ? "Copied" : "Copy link"}
      </button>
    </div>
  );
}
