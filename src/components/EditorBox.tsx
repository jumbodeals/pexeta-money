import Link from "next/link";
import { EDITOR } from "@/lib/site";

export default function EditorBox({ date }: { date: string }) {
  return (
    <div className="my-6 rounded-lg border border-line bg-paper p-4 text-sm">
      <p>
        <strong>Reviewed by {EDITOR.name}</strong>, {EDITOR.role} · {EDITOR.credentials}
      </p>
      <p className="mt-1 text-muted">
        Last updated {new Date(date + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })} ·{" "}
        <Link href="/editorial-policy" className="underline">How we write and check articles</Link>
      </p>
    </div>
  );
}
