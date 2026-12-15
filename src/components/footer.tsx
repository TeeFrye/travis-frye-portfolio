import { profile } from "@/lib/data";
import { ExternalLink } from "./external-link";
import { linkClass, pageClass, turfButtonClass, turfClass } from "./ui";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="contact">
      <div className={turfClass}>
        <div className={`${pageClass} py-section`}>
          <h2 className="type-display max-w-[17ch] text-section">
            Let&apos;s talk product, golf, or building with AI.
          </h2>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-2">
            <a href={`mailto:${profile.email}`} className={turfButtonClass}>
              {profile.email}
            </a>
            <ExternalLink href={profile.linkedin} className={linkClass}>
              LinkedIn
            </ExternalLink>
            <a href={profile.resumeUrl} download className={linkClass}>
              Download résumé
            </a>
          </div>
        </div>
      </div>
      <div
        className={`${pageClass} flex flex-col gap-1 py-5 text-sm text-muted sm:flex-row sm:items-center sm:justify-between`}
      >
        <span>
          © {year} {profile.name}. {profile.location}.
        </span>
        <span>Built with Claude Code · Next.js · Vercel</span>
      </div>
    </footer>
  );
}
