import Image from "next/image";
import { profile } from "@/lib/data";
import { PuttingGreen } from "@/components/putting-green";
import { buttonClass, linkClass, pageClass, turfClass } from "@/components/ui";

export function Hero() {
  return (
    <section id="top" aria-label="Introduction">
      {/* Phones: small portrait beside the eyebrow. Wider: tall portrait standing on the green. */}
      <div
        className={`${pageClass} grid grid-cols-[minmax(0,1fr)_7rem] gap-x-4 pt-5 sm:grid-cols-[minmax(0,1fr)_clamp(13.75rem,27vw,21.875rem)] sm:grid-rows-[auto_auto_auto_auto_1fr] sm:gap-x-[5vw] sm:pt-[3.4vw] xl:pt-12`}
      >
        <p className="self-end leading-snug text-muted sm:self-start">
          {profile.eyebrow}
          <br />
          {profile.location}
        </p>
        <Image
          src="/images/headshot.png"
          alt={`Portrait of ${profile.name}`}
          width={1023}
          height={1537}
          preload
          sizes="(min-width: 640px) 350px, 112px"
          className="h-32 w-full object-cover object-[50%_24%] sm:col-start-2 sm:row-span-5 sm:row-start-1 sm:h-[clamp(20rem,32vw,27rem)] sm:self-end"
        />
        <h1 className="type-display col-span-2 mt-4 -ml-[0.04em] text-[clamp(2.5rem,13.2vw,4rem)] whitespace-nowrap sm:col-span-1 sm:text-name">
          {profile.name}
        </h1>
        <p className="col-span-2 mt-3 text-lead leading-tight font-semibold tracking-tight sm:col-span-1 sm:mt-5">
          {profile.headline}
        </p>
        <p className="col-span-2 mt-3 max-w-[58ch] leading-normal sm:col-span-1">{profile.tagline}</p>
        <div className="col-span-2 mt-4 mb-6 flex flex-wrap items-center gap-x-7 gap-y-2 self-start sm:col-span-1 sm:mt-5 sm:mb-10">
          <a href={profile.resumeUrl} download className={buttonClass}>
            Download résumé
          </a>
          <a href="#projects" className={linkClass}>
            See my work
          </a>
        </div>
      </div>

      <div className={turfClass}>
        <div className={pageClass}>
          <ul className="grid gap-x-[4vw] gap-y-4 pt-7 sm:grid-cols-3">
            {profile.proof.map((item) => (
              <li
                key={item.value}
                className="grid grid-cols-[8.25rem_minmax(0,1fr)] items-center gap-x-4 sm:block"
              >
                <p className="type-figure text-figure">{item.value}</p>
                <p className="max-w-[32ch] leading-snug sm:mt-2">
                  {item.label}
                  <span className="block text-sm opacity-85">{item.source}</span>
                </p>
              </li>
            ))}
          </ul>
          <PuttingGreen />
        </div>
      </div>
    </section>
  );
}
