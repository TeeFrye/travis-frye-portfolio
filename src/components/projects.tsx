import Image from "next/image";
import Link from "next/link";
import { projects, type Project } from "@/lib/data";
import { PageSection, linkClass } from "@/components/ui";

type HomeProject = Project & { home: NonNullable<Project["home"]> };

const onHome = projects.filter((project): project is HomeProject => Boolean(project.home));

export function Projects() {
  return (
    <PageSection id="projects" title="Learning in public">
      {onHome
        .filter((project) => project.home.image)
        .map((project, i) => (
          <Feature key={project.slug} project={project} flip={i % 2 === 1} />
        ))}
      <ul>
        {onHome
          .filter((project) => !project.home.image)
          .map((project) => (
            <li
              key={project.slug}
              className="grid gap-x-12 gap-y-1 border-t border-rule py-6 last:border-b md:grid-cols-[4fr_6fr_auto]"
            >
              <div>
                <h3 className="type-title text-2xl">{project.title}</h3>
                <p className="text-muted">{project.tag}</p>
              </div>
              <p className="leading-relaxed">{project.home.blurb}</p>
              <ProjectLinks project={project} className="md:-mt-2 md:flex-col" />
            </li>
          ))}
      </ul>
    </PageSection>
  );
}

function ProjectLinks({ project, className = "" }: { project: Project; className?: string }) {
  return (
    <div className={`flex flex-wrap gap-x-6 ${className}`}>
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
  );
}

function Feature({ project, flip }: { project: HomeProject; flip: boolean }) {
  const image = project.home.image!;
  const imageProps = {
    alt: image.alt,
    width: image.width,
    height: image.height,
    quality: 90,
    sizes: "(min-width: 768px) 60vw, 100vw",
  };

  return (
    <article
      className={`grid items-center gap-x-[4vw] gap-y-5 border-t-2 border-foreground py-8 md:py-10 ${
        flip ? "md:grid-cols-[7fr_5fr]" : "md:grid-cols-[4fr_8fr]"
      }`}
    >
      <div className={flip ? "md:order-2" : undefined}>
        <p className="text-muted">{project.tag}</p>
        <h3 className="type-title mt-1 text-feature">{project.title}</h3>
        <p className="mt-3 leading-relaxed">{project.home.blurb}</p>
        <ProjectLinks project={project} className="mt-2" />
      </div>
      <figure className={image.caption ? "bg-white p-3" : undefined}>
        <Image src={image.src} {...imageProps} alt={image.alt} className={`h-auto w-full ${image.darkSrc ? "dark:hidden" : ""}`} />
        {image.darkSrc && (
          <Image src={image.darkSrc} {...imageProps} alt={image.alt} className="hidden h-auto w-full dark:block" />
        )}
        {/* White ground in both themes, so this color is fixed */}
        {image.caption && <figcaption className="mt-2 text-sm text-[#4f5b51]">{image.caption}</figcaption>}
      </figure>
    </article>
  );
}
