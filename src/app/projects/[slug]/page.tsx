import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { LiveDemo } from "@/components/live-demo";
import { RuledColumns, StatRow, Subheading, buttonClass, linkClass } from "@/components/ui";
import { projects, type CaseStudyBrief, type CaseStudySection, type Project } from "@/lib/data";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};

  const title = `${project.title} · Travis Frye`;
  return {
    title,
    description: project.summary,
    openGraph: { title, description: project.summary, type: "article" },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const { caseStudy } = project;
  const others = projects.filter((p) => p.slug !== slug);

  return (
    <>
      <Nav />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        {caseStudy.brief ? (
          <BriefArticle project={project} brief={caseStudy.brief} />
        ) : (
          <article className="mx-auto max-w-3xl px-gutter pt-8 pb-section sm:pt-12">
            <Link
              href="/#projects"
              className={`${linkClass} gap-1`}
            >
              <span aria-hidden="true">←</span> All projects
            </Link>

            <p className="mt-6 text-muted">{project.tag}</p>
            <h1 className="type-display mt-3 text-section">
              {project.title}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-muted">{caseStudy.lede}</p>

            <a
              href={project.url}
              target="_blank"
              rel="noreferrer"
              className={`${buttonClass} mt-8`}
            >
              {project.linkLabel} ↗
            </a>

            <dl className="mt-10 grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {caseStudy.facts.map((fact) => (
                <div key={fact.label} className="border-t border-rule pt-3">
                  <dt className="type-title">{fact.label}</dt>
                  <dd className="mt-1 leading-relaxed">{fact.value}</dd>
                </div>
              ))}
            </dl>

            {caseStudy.sections.map((section) => (
              <Section key={section.heading} section={section} />
            ))}
          </article>
        )}

        {others.length > 0 && (
          <section className="mx-auto max-w-5xl px-gutter pb-section">
            <Subheading>More projects</Subheading>
            <ul className="mt-6">
              {others.map((other) => (
                <li key={other.slug} className="border-t border-border last:border-b">
                  <Link
                    href={`/projects/${other.slug}`}
                    className="group flex flex-col justify-between gap-x-8 py-4 sm:flex-row sm:items-baseline"
                  >
                    <span className="type-title text-xl underline-offset-4 group-hover:underline">{other.title}</span>
                    <span className="text-muted">{other.tag}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}

/* ---------- Exec-summary layout ---------- */

function BriefArticle({ project, brief }: { project: Project; brief: CaseStudyBrief }) {
  const { caseStudy } = project;
  const bleed = Boolean(brief.image);
  const showcase =
    brief.image ??
    (brief.showcaseImageFrom !== undefined ? caseStudy.sections[brief.showcaseImageFrom]?.image : undefined);
  const showcaseHeading = brief.image?.heading ?? "The real output";

  return (
    <article className="mx-auto max-w-5xl px-gutter pt-8 pb-section sm:pt-12">
      <Link
        href="/#projects"
        className={`${linkClass} gap-1`}
      >
        <span aria-hidden="true">←</span> All projects
      </Link>

      {/* Header */}
      <header className="mt-6">
        <p className="text-muted">{project.tag}</p>
        <h1 className="type-display mt-3 text-section">{project.title}</h1>
        <p className="mt-5 max-w-3xl text-xl leading-snug text-foreground/90 sm:text-2xl">
          {brief.headline}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a
            href={project.url}
            target="_blank"
            rel="noreferrer"
            className={buttonClass}
          >
            {project.linkLabel} ↗
          </a>
          <a href="#full-story" className={linkClass}>
            Read the full story ↓
          </a>
        </div>

        <dl className="mt-10 grid gap-x-8 gap-y-4 sm:grid-cols-2">
          {caseStudy.facts.map((fact) => (
            <div key={fact.label} className="border-t border-border pt-3">
              <dt className="text-muted">{fact.label}</dt>
              <dd className="font-medium">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </header>

      {/* Stats */}
      <section aria-label="Results" className="mt-14">
        <StatRow stats={brief.stats} />
      </section>

      {/* Problem / Solution / Impact */}
      <section aria-label="Summary" className="mt-14">
        <RuledColumns
          items={[
            { title: "Problem", detail: brief.problem },
            { title: "Solution", detail: brief.solution },
            { title: "Impact", detail: brief.impact },
          ]}
        />
      </section>

      {/* Flow diagram */}
      {brief.flow && (
        <section className="mt-14">
          <Subheading>How it works</Subheading>
          <div className="mt-6">
            <RuledColumns ordered items={brief.flow.map((step) => ({ title: step.label, detail: step.detail }))} />
          </div>
        </section>
      )}

      {/* Bar chart */}
      {brief.bars && (
        <section className="mt-14">
          <Subheading>{brief.bars.title}</Subheading>
          <ul className="mt-6 space-y-6">
            {brief.bars.rows.map((row) => (
              <li key={row.label}>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="type-title text-lg">{row.label}</span>
                  <span className="tabular-nums text-muted">
                    <span className="font-bold text-foreground">{row.value}</span> / {brief.bars!.max}
                  </span>
                </div>
                <div
                  className="mt-2 h-3 bg-accent-soft"
                  role="img"
                  aria-label={`${row.label}: ${row.value} out of ${brief.bars!.max}`}
                >
                  <div
                    className="h-full bg-accent"
                    style={{ width: `${(row.value / brief.bars!.max) * 100}%` }}
                  />
                </div>
                <p className="mt-2 text-muted">{row.note}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Showcase image */}
      {showcase && (
        <section className="mt-14">
          <Subheading>{showcaseHeading}</Subheading>
          <figure className="mt-5">
            <div
              className={
                brief.image?.frameless
                  ? ""
                  : `border border-border ${bleed ? "" : "bg-white p-3 sm:p-5"}`
              }
            >
              <Image
                src={showcase.src}
                alt={showcase.alt}
                width={showcase.width}
                height={showcase.height}
                quality={brief.image?.quality}
                sizes="(min-width: 1024px) 848px, 100vw"
                className={`h-auto w-full ${brief.image?.darkSrc ? "dark:hidden" : ""}`}
              />
              {brief.image?.darkSrc && (
                <Image
                  src={brief.image.darkSrc}
                  alt={showcase.alt}
                  width={showcase.width}
                  height={showcase.height}
                  quality={brief.image.quality}
                  sizes="(min-width: 1024px) 848px, 100vw"
                  className="hidden h-auto w-full dark:block"
                />
              )}
            </div>
            {showcase.caption && (
              <figcaption className="mt-3 text-sm text-muted">{showcase.caption}</figcaption>
            )}
          </figure>
        </section>
      )}

      {/* Live demo (wide screens only; phones use the project link) */}
      {brief.demo && (
        <section className="mt-14 hidden md:grid md:grid-cols-[1fr_auto] md:items-center md:gap-12">
          <div>
            <Subheading>Try it here</Subheading>
            <h3 className="type-title mt-3 text-xl">{brief.demo.heading}</h3>
            <p className="mt-3 leading-relaxed text-muted">{brief.demo.body}</p>
          </div>
          <LiveDemo src={brief.demo.src} title={brief.demo.title} />
        </section>
      )}

      {/* Before / after */}
      {brief.shift && (
        <section className="mt-14">
          <Subheading>{brief.shift.title}</Subheading>
          <ul className="mt-6">
            {brief.shift.rows.map((row) => (
              <li
                key={row.before}
                className="grid gap-x-8 gap-y-1 border-t border-border py-4 last:border-b sm:grid-cols-[2fr_3fr]"
              >
                <p className="text-muted line-through decoration-1">{row.before}</p>
                <p className="font-semibold">{row.after}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* How I work */}
      {brief.highlights && (
        <section className="mt-14">
          <Subheading>{brief.highlightsTitle ?? "How I worked"}</Subheading>
          <div className="mt-6">
            <RuledColumns items={brief.highlights} />
          </div>
        </section>
      )}

      {/* Skills */}
      <section className="mt-14">
        <Subheading>Skills on display</Subheading>
        <p className="mt-3 text-lg leading-relaxed">{brief.skills.join(", ")}</p>
      </section>

      {/* Full story, collapsed */}
      <section id="full-story" className="mt-16 border-t-2 border-foreground pt-8">
        <Subheading>The full story</Subheading>
        <p className="mt-2 text-muted">The details behind the summary. Open any section.</p>
        <div className="mt-6 divide-y divide-border border-y border-border">
          {caseStudy.sections.map((section) => (
            <details key={section.heading} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-semibold underline-offset-4 hover:underline [&::-webkit-details-marker]:hidden">
                {section.heading}
                <span
                  aria-hidden="true"
                  className="text-xl leading-none text-muted transition-transform motion-reduce:transition-none group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <div className="max-w-3xl pb-8">
                <Section section={section} nested />
              </div>
            </details>
          ))}
        </div>
      </section>
    </article>
  );
}

/* ---------- Long-form section ---------- */

function Section({ section, nested = false }: { section: CaseStudySection; nested?: boolean }) {
  return (
    <section className={nested ? "" : "mt-14"}>
      {!nested && <Subheading>{section.heading}</Subheading>}

      {section.paragraphs?.map((paragraph) => (
        <p key={paragraph} className="mt-4 text-base leading-relaxed text-foreground/90">
          {paragraph}
        </p>
      ))}

      {section.image && (
        <figure className="mt-6">
          <div className="border border-border bg-white p-3 sm:p-5">
            <Image
              src={section.image.src}
              alt={section.image.alt}
              width={section.image.width}
              height={section.image.height}
              sizes="(min-width: 768px) 720px, 100vw"
              className="h-auto w-full"
            />
          </div>
          {section.image.caption && (
            <figcaption className="mt-3 text-sm text-muted">
              {section.image.caption}
            </figcaption>
          )}
        </figure>
      )}

      {section.table && (
        <div className="mt-6">
          <table className="w-full text-left">
            <thead>
              <tr>
                {section.table.columns.map((column) => (
                  <th
                    key={column}
                    scope="col"
                    className="border-t-2 border-foreground py-3 pr-5 align-bottom font-bold last:pr-0"
                  >
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {section.table.rows.map(([first, second]) => (
                <tr key={`${first}|${second}`} className="border-t border-border align-top">
                  <td className="w-2/5 py-3 pr-5 font-medium">{first}</td>
                  <td className="py-3 leading-relaxed">{second}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {section.items && (
        <ul className="mt-6 space-y-4">
          {section.items.map((item) => (
            <li key={item.label} className="border-t border-border pt-4">
              <p className="font-bold">{item.label}</p>
              <p className="mt-1 leading-relaxed">{item.detail}</p>
            </li>
          ))}
        </ul>
      )}

      {section.callout && (
        <div className="mt-6 bg-band p-6 text-lg leading-relaxed">
          <p className="type-title mb-2">
            {section.calloutLabel ?? "Problem statement"}
          </p>
          {section.callout}
        </div>
      )}
    </section>
  );
}
