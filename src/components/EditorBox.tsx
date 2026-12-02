import Link from "next/link";
import { EDITOR } from "@/lib/site";

export default function EditorBox({ date }: { date: string }) {
  return (
    <div className="my-6 flex gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand font-bold text-white">BV</span>
      <div>
      <p>
        <strong>Reviewed by {EDITOR.name}</strong>, {EDITOR.role} · {EDITOR.credentials}
      </p>
      <p className="mt-1 text-muted">
        Last updated {new Date(date + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })} ·{" "}
        <Link href="/editorial-policy" className="underline">How we write and check articles</Link>
      </p>
      </div>
    </div>
  );
}
