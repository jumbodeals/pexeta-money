// Shared layout for share-preview images (1200×630).
import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };

export function ogCard({ kicker, title, footer, accent = "#047857" }: { kicker: string; title: string; footer: string; accent?: string }) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0b1730", padding: 64, color: "white" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 64, height: 64, borderRadius: 14, background: accent, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40, fontWeight: 900 }}>₹</div>
          <div style={{ fontSize: 40, fontWeight: 900, display: "flex" }}>pexeta<span style={{ color: "#34d399" }}>.money</span></div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 26, fontWeight: 700, color: "#f59e0b", textTransform: "uppercase", letterSpacing: 2 }}>{kicker}</div>
          <div style={{ display: "flex", fontSize: title.length > 70 ? 54 : 64, fontWeight: 800, lineHeight: 1.12, marginTop: 14 }}>{title}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#cbd5e1" }}>
          <span>{footer}</span>
          <span>Understand money. Decide better.</span>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
