import { ogCard, OG_SIZE } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Pexeta Money: Understand money. Decide better.";

export default function Image() {
  return ogCard({ kicker: "Guides and free calculators", title: "Saving, borrowing, insurance and investing in India, explained", footer: "Sourced and editor-reviewed" });
}
