import { profile } from "@/lib/data";
import { ogSize, renderOgCard } from "@/lib/og-card";

export const alt = `${profile.name}, Product Manager, AI Products`;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgCard({
    eyebrow: profile.eyebrow,
    title: profile.name,
    body: "Product manager who ships AI-powered features and builds with AI. Case studies, results, and resume.",
  });
}
