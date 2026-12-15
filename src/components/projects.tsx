import Link from "next/link";
import { projects } from "@/lib/data";
import { PageSection, linkClass } from "@/components/ui";

export function Projects() {
  return (
    <PageSection id="projects" title="Learning in public">
      <ul className="grid gap-x-12 gap-y-10 md:grid-cols-2">
        {projects.filter((project) => !project.hideFromGrid).map((project) => (
          <li key={project.slug} className="flex flex-col border-t-2 border-foreground pt-5">
            <p className="text-muted">{project.tag}</p>
            <h3 className="type-title mt-1 text-2xl sm:text-3xl">
              <Link href={`/projects/${project.slug}`} className="underline-offset-4 hover:underline">
                {project.title}
              </Link>
            </h3>
            <p className="mt-3 flex-1 leading-relaxed">{project.summary}</p>
            <div className="mt-3 flex flex-wrap items-center gap-x-6">
              <Link
                href={`/projects/${project.slug}`}
                aria-label={`Read case study: ${project.title}`}
                className={linkClass}
              >
                Read case study
              </Link>
              <a href={project.url} target="_blank" rel="noreferrer" className={linkClass}>
                {project.linkLabel} ↗
              </a>
            </div>
          </li>
        ))}
      </ul>
    </PageSection>
  );
}
