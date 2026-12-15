import Link from "next/link";
import { featuredExperience, earlierCareer } from "@/lib/data";
import { PageSection, linkClass } from "@/components/ui";

const columns = "md:grid-cols-[3.2fr_3.2fr_1.6fr_4.2fr_1.75rem] md:gap-x-6";

export function Experience() {
  return (
    <PageSection id="experience" title="Experience">
      <div className="border-t-2 border-foreground">
        <div
          aria-hidden="true"
          className={`hidden border-b border-rule py-2.5 text-sm font-semibold text-muted md:grid ${columns}`}
        >
          <span>Company</span>
          <span>Role</span>
          <span>Years</span>
          <span>Key result</span>
        </div>

        {featuredExperience.map((entry) => (
          <details key={entry.company} className="group border-b border-rule">
            <summary
              className={`grid cursor-pointer list-none grid-cols-[minmax(0,1fr)_auto_1.75rem] items-center gap-x-4 gap-y-1.5 py-4 [&::-webkit-details-marker]:hidden ${columns}`}
            >
              <h3 className="type-title text-xl underline-offset-4 group-hover:underline">{entry.company}</h3>
              <span className="max-md:order-4 max-md:col-span-3">
                {entry.roles.map((role) => role.title).join(", ")}
              </span>
              <span className="max-md:order-2">{entry.years}</span>
              <span className="flex items-center gap-4 leading-snug max-md:order-5 max-md:col-span-3">
                <span className="type-figure w-31 shrink-0 text-[2.875rem]">{entry.result.value}</span>
                <span>{entry.result.label}</span>
              </span>
              <span
                aria-hidden="true"
                className="text-center text-3xl leading-none font-light transition-transform motion-reduce:transition-none group-open:rotate-45 max-md:order-3 motion-reduce:transition-none"
              >
                +
              </span>
            </summary>

            <div className="grid gap-x-12 gap-y-4 pt-1 pb-8 md:grid-cols-[3.2fr_10.8fr]">
              <div className="text-muted">
                <p>{entry.blurb}</p>
                <p className="mt-3">{entry.location}</p>
                {entry.roles.length > 1 && (
                  <ul className="mt-3">
                    {entry.roles.map((role) => (
                      <li key={role.title}>
                        {role.title}, {role.years}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <div>
                <ul className="grid gap-x-10 gap-y-5 leading-relaxed lg:grid-cols-2">
                  {entry.highlights.map((point) => (
                    <li key={point} className="border-t border-border pt-3">
                      {point}
                    </li>
                  ))}
                </ul>
                {entry.caseStudySlug && (
                  <Link href={`/projects/${entry.caseStudySlug}`} className={`${linkClass} mt-4`}>
                    Read the launch case study
                  </Link>
                )}
              </div>
            </div>
          </details>
        ))}
      </div>

      <h3 className="type-title mt-12 text-xl">Earlier career</h3>
      <ul className="mt-4 grid gap-x-10 gap-y-5 md:grid-cols-3">
        {earlierCareer.map((role) => (
          <li key={role.company} className="border-t border-border pt-3 leading-snug">
            <p className="font-semibold">{role.company}</p>
            <p className="mt-1">{role.title}</p>
            <p className="mt-1 text-muted">{role.years}</p>
            {role.detail && <p className="mt-1 text-muted">{role.detail}</p>}
          </li>
        ))}
      </ul>
    </PageSection>
  );
}
