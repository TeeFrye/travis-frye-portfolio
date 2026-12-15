import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { LiveDemo } from "@/components/live-demo";
import {
  RuledColumns,
  StatRow,
  Subheading,
  buttonClass,
  linkClass,
  pageClass,
  turfClass,
} from "@/components/ui";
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
          <section className={`${pageClass} pb-section`}>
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

/*
 * Reading order: what it is, the results, the thing itself, then how and why.
 * Every section lines up with the header, and each kind of content has its own shape.
 */
function BriefArticle({ project, brief }: { project: Project; brief: CaseStudyBrief }) {
  const { caseStudy } = project;

  return (
    <article>
      <header className={`${pageClass} pt-6 pb-10 sm:pt-8 sm:pb-14`}>
        <Link href="/#projects" className={`${linkClass} gap-1`}>
          <span aria-hidden="true">←</span> All projects
        </Link>
        <div className="mt-4 grid gap-x-[6vw] gap-y-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-end">
          <div>
            <p className="text-muted">{project.tag}</p>
            <h1 className="type-display mt-2 -ml-[0.03em] text-[clamp(2.5rem,6.4vw,5.25rem)]">{project.title}</h1>
            <p className="mt-5 max-w-[34em] text-lead leading-snug font-semibold tracking-tight">{brief.headline}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-2">
              <a href={project.url} target="_blank" rel="noreferrer" className={buttonClass}>
                {project.linkLabel} ↗
              </a>
              <a href="#full-story" className={linkClass}>
                Read the full story ↓
              </a>
            </div>
          </div>
          <dl className="grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-1">
            {caseStudy.facts.map((fact) => (
              <div key={fact.label} className="border-t border-rule pt-2.5">
                <dt className="text-sm text-muted">{fact.label}</dt>
                <dd className="leading-snug font-medium">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <section aria-label="Results" className={turfClass}>
        <div className={`${pageClass} py-10 sm:py-14`}>
          <StatRow stats={brief.stats} />
        </div>
      </section>

      <div className={`${pageClass} space-y-section py-section`}>
        <Showcase project={project} brief={brief} />

        {/* Live demo (wide screens only; phones use the project link) */}
        {brief.demo && (
          <section className="hidden md:grid md:grid-cols-[1fr_auto] md:items-center md:gap-16">
            <div className="max-w-lg">
              <Subheading>Try it here</Subheading>
              <p className="type-title mt-4 text-xl">{brief.demo.heading}</p>
              <p className="mt-2 text-lg leading-relaxed">{brief.demo.body}</p>
            </div>
            <LiveDemo src={brief.demo.src} title={brief.demo.title} />
          </section>
        )}

        {/* Problem and solution side by side, then the impact in large type */}
        <section aria-label="Summary">
          <div className="grid gap-x-[6vw] gap-y-8 md:grid-cols-2">
            <div>
              <Subheading>Problem</Subheading>
              <p className="mt-4 text-lg leading-relaxed">{brief.problem}</p>
            </div>
            <div>
              <Subheading>Solution</Subheading>
              <p className="mt-4 text-lg leading-relaxed">{brief.solution}</p>
            </div>
          </div>
          <div className="mt-10 grid gap-x-[6vw] gap-y-3 border-t-2 border-foreground pt-6 md:grid-cols-[1fr_3fr]">
            <Subheading>Impact</Subheading>
            <p className="max-w-[32em] text-lead leading-snug font-semibold tracking-tight">{brief.impact}</p>
          </div>
        </section>

        {brief.flow && (
          <section>
            <Subheading>How it works</Subheading>
            <Steps steps={brief.flow} />
          </section>
        )}

        {brief.bars && <Bars {...brief.bars} />}
      </div>

      {brief.shift && (
        <section className="bg-band">
          <div className={`${pageClass} py-section`}>
            <Subheading>{brief.shift.title}</Subheading>
            <ul className="mt-6">
              {brief.shift.rows.map((row) => (
                <li
                  key={row.before}
                  className="grid items-baseline gap-x-[6vw] gap-y-1.5 border-t border-rule py-5 md:grid-cols-[2fr_3fr]"
                >
                  <p className="text-muted line-through decoration-1">
                    <span className="sr-only">Before: </span>
                    {row.before}
                  </p>
                  <p className="type-title text-xl sm:text-2xl">
                    <span className="sr-only">After: </span>
                    {row.after}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <div className={`${pageClass} space-y-section py-section ${brief.shift ? "" : "pt-0"}`}>
        {brief.highlights && (
          <section>
            <Subheading>{brief.highlightsTitle ?? "How I worked"}</Subheading>
            <div className="mt-6">
              <RuledColumns items={brief.highlights} />
            </div>
          </section>
        )}

        {/* Full story, collapsed, with the skills beside it */}
        <section
          id="full-story"
          className="grid gap-x-[6vw] gap-y-8 border-t-2 border-foreground pt-8 lg:grid-cols-[20rem_minmax(0,1fr)]"
        >
          <div>
            <Subheading>The full story</Subheading>
            <p className="mt-2 text-muted">The details behind the summary. Open any section.</p>
            <h3 className="type-title mt-8 text-lg">Skills on display</h3>
            <p className="mt-1 leading-relaxed">{brief.skills.join(", ")}</p>
          </div>
          <div className="divide-y divide-rule self-start border-y border-rule">
            {caseStudy.sections.map((section) => (
              <details key={section.heading} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 underline-offset-4 hover:underline [&::-webkit-details-marker]:hidden">
                  <h3 className="type-title text-lg">{section.heading}</h3>
                  <span
                    aria-hidden="true"
                    className="text-3xl leading-none font-light transition-transform motion-reduce:transition-none group-open:rotate-45 motion-reduce:transition-none"
                  >
                    +
                  </span>
                </summary>
                <div className="max-w-3xl pb-10">
                  <Section section={section} nested />
                </div>
              </details>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}

/** The thing itself: a screenshot at full page width, or a document on white. */
function Showcase({ project, brief }: { project: Project; brief: CaseStudyBrief }) {
  const image =
    brief.image ??
    (brief.showcaseImageFrom !== undefined
      ? project.caseStudy.sections[brief.showcaseImageFrom]?.image
      : undefined);
  if (!image) return null;

  const darkSrc = brief.image?.darkSrc;
  const shared = {
    width: image.width,
    height: image.height,
    quality: brief.image?.quality,
    sizes: "(min-width: 1272px) 1192px, 100vw",
  };
  const frame = brief.image?.frameless
    ? ""
    : brief.image
      ? "border border-border"
      : "border border-border bg-white p-3 sm:p-8";

  return (
    <section>
      <Subheading>{brief.image?.heading ?? "The real output"}</Subheading>
      <figure className="mt-6">
        <div className={frame}>
          <Image src={image.src} alt={image.alt} {...shared} className={`h-auto w-full ${darkSrc ? "dark:hidden" : ""}`} />
          {darkSrc && <Image src={darkSrc} alt={image.alt} {...shared} className="hidden h-auto w-full dark:block" />}
        </div>
        {image.caption && <figcaption className="mt-3 text-sm text-muted">{image.caption}</figcaption>}
      </figure>
    </section>
  );
}

/** Steps strung along a dotted line, like the putt on the home page. Vertical on phones. */
function Steps({ steps }: { steps: { label: string; detail: string }[] }) {
  return (
    <ol className="mt-8 grid md:auto-cols-fr md:grid-flow-col">
      {steps.map((step, i) => {
        const last = i === steps.length - 1;
        return (
          <li key={step.label} className="relative pb-8 pl-9 last:pb-0 md:pt-9 md:pr-8 md:pb-0 md:pl-0">
            {!last && (
              <span
                aria-hidden="true"
                className="absolute top-6 bottom-0 left-[7px] border-l-2 border-dotted border-accent md:top-[7px] md:right-1 md:bottom-auto md:left-6 md:border-t-2 md:border-l-0"
              />
            )}
            <span
              aria-hidden="true"
              className={`absolute top-1 left-0 size-4 rounded-full border-2 border-accent md:top-0 ${last ? "bg-accent" : ""}`}
            />
            <p className="type-title text-lg">{step.label}</p>
            <p className="mt-1.5 leading-relaxed">{step.detail}</p>
          </li>
        );
      })}
    </ol>
  );
}

function Bars({ title, max, rows }: NonNullable<CaseStudyBrief["bars"]>) {
  return (
    <section>
      <Subheading>{title}</Subheading>
      <ul className="mt-6">
        {rows.map((row) => (
          <li
            key={row.label}
            className="grid items-center gap-x-8 gap-y-2 border-t border-border py-4 md:grid-cols-[2fr_5fr_4fr]"
          >
            <p className="flex items-baseline justify-between gap-4">
              <span className="type-title text-lg">{row.label}</span>
              <span className="type-figure text-4xl">
                {row.value}
                <span className="sr-only"> out of {max}</span>
              </span>
            </p>
            <div className="h-4 bg-accent-soft" aria-hidden="true">
              <div className="h-full bg-accent" style={{ width: `${(row.value / max) * 100}%` }} />
            </div>
            <p className="leading-snug">{row.note}</p>
          </li>
        ))}
      </ul>
    </section>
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
