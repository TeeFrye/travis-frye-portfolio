import Image from "next/image";
import { profile } from "@/lib/data";
import { PuttingGreen } from "@/components/putting-green";
import { StatRow, buttonClass, linkClass, pageClass } from "@/components/ui";

export function Hero() {
  return (
    <section id="top" className={`${pageClass} pt-8 pb-12 sm:pt-16`}>
      <div className="flex flex-col-reverse items-center gap-5 sm:flex-row sm:items-center sm:justify-between sm:gap-12">
        <div className="max-w-3xl text-center sm:text-left">
          <p className="mb-3 text-muted">
            {profile.eyebrow} · {profile.location}
          </p>
          <h1 className="type-display text-name">
            {profile.name}
          </h1>
          <p className="mt-5 text-lg">{profile.tagline}</p>
          <div className="mt-8 text-left">
            <StatRow stats={profile.proof} />
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-2 sm:justify-start">
            <a href={profile.resumeUrl} download className={buttonClass}>
              Download résumé
            </a>
            <a href="#projects" className={linkClass}>
              See my work
            </a>
          </div>
        </div>
        <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full ring-4 ring-accent-soft sm:h-44 sm:w-44">
          <Image
            src="/images/headshot.png"
            alt={`Portrait of ${profile.name}`}
            fill
            priority
            sizes="(min-width: 640px) 176px, 96px"
            className="object-cover"
          />
        </div>
      </div>
      <PuttingGreen />
    </section>
  );
}
