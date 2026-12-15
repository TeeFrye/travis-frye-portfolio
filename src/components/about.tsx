import Link from "next/link";
import { profile, education, skillGroups } from "@/lib/data";
import { PageSection, inlineLinkClass } from "@/components/ui";

/** Renders [text](/path) as a link. */
function WithLinks({ text }: { text: string }) {
  return text.split(/(\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!match) return part;
    return (
      <Link key={i} href={match[2]} className={inlineLinkClass}>
        {match[1]}
      </Link>
    );
  });
}

export function About() {
  return (
    <PageSection id="about" title="About" band>
      <div className="grid gap-12 md:grid-cols-[7fr_5fr] md:gap-20">
        <div className="max-w-prose space-y-4 leading-relaxed">
          {profile.bio.map((paragraph) => (
            <p key={paragraph} className="first:text-lead first:leading-snug first:font-semibold first:tracking-tight">
              <WithLinks text={paragraph} />
            </p>
          ))}
        </div>

        <div className="space-y-5">
          {skillGroups.map((group) => (
            <div key={group.title} className="border-t border-rule pt-3">
              <h3 className="type-title">{group.title}</h3>
              <p className="mt-1 leading-relaxed">{group.skills.join(", ")}</p>
            </div>
          ))}
          <div className="border-t border-rule pt-3">
            <h3 className="type-title">Education</h3>
            <ul className="mt-1 space-y-1 leading-relaxed">
              {education.map((item) => (
                <li key={item.degree}>
                  {item.degree}, {item.school}, {item.year}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </PageSection>
  );
}
