import { featuredExperience, earlierCareer } from "@/lib/data";
import { PageSection } from "@/components/ui";

export function Experience() {
  return (
    <PageSection id="experience" title="Experience">
      <div className="space-y-10">
        {featuredExperience.map((entry) => (
          <article
            key={entry.company}
            className="grid gap-x-12 gap-y-4 border-t-2 border-foreground pt-5 md:grid-cols-[2fr_5fr]"
          >
            <div>
              <h3 className="type-title text-2xl">{entry.company}</h3>
              <p className="mt-1 text-muted">{entry.location}</p>
              <ul className="mt-3 space-y-1">
                {entry.roles.map((role) => (
                  <li key={role.title}>
                    <span className="font-semibold">{role.title}</span>
                    <span className="block text-muted">{role.years}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-muted">{entry.blurb}</p>
              {entry.highlights.length > 0 && (
                <ul className="mt-4 list-disc space-y-3 pl-5 leading-relaxed">
                  {entry.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              )}
            </div>
          </article>
        ))}
      </div>

      <div className="mt-12 border-t-2 border-foreground pt-5">
        <h3 className="type-title text-2xl">Earlier career</h3>
        <ul className="mt-4">
          {earlierCareer.map((role) => (
            <li key={role.company} className="border-t border-border py-3">
              <div className="flex flex-wrap justify-between gap-x-4">
                <span>
                  <span className="font-semibold">{role.company}</span>, {role.title}
                </span>
                <span className="text-muted">{role.years}</span>
              </div>
              {role.detail && <p className="mt-0.5 text-muted">{role.detail}</p>}
            </li>
          ))}
        </ul>
      </div>
    </PageSection>
  );
}
