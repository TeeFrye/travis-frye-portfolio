import type { ReactNode } from "react";

/*
 * Shared building blocks for every page. See DESIGN.md for when to use each one.
 * Links come in three flavors (a, next/link, ExternalLink), so link styles are
 * class strings rather than components.
 */

/** The one main action in a view. */
export const buttonClass =
  "inline-flex min-h-12 items-center bg-action px-5 font-bold text-action-foreground transition-transform hover:-translate-y-0.5 motion-reduce:transform-none";

/** The main action on a dark green band. */
export const turfButtonClass =
  "inline-flex min-h-12 items-center bg-turf-foreground px-5 font-bold text-turf transition-transform hover:-translate-y-0.5 motion-reduce:transform-none";

/** A full-width dark green band with contour lines. */
export const turfClass =
  "contours relative isolate overflow-hidden bg-turf text-turf-foreground [&_:focus-visible]:outline-turf-foreground";

/** Every other action. Tall enough to tap, underlined so it reads as a link. */
export const linkClass =
  "inline-flex min-h-11 items-center font-bold underline decoration-1 underline-offset-4 hover:decoration-[3px]";

/** Links inside a sentence. */
export const inlineLinkClass =
  "font-semibold text-accent underline decoration-1 underline-offset-4 hover:decoration-2";

/** Content width and side padding, shared by the header, sections, and footer. */
export const pageClass = "mx-auto w-full max-w-page px-gutter";

/** A home-page section with its large heading. */
export function PageSection({
  id,
  title,
  band = false,
  children,
}: {
  id: string;
  title: string;
  /** Sets the section on a slightly darker ground. */
  band?: boolean;
  children: ReactNode;
}) {
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className={band ? "bg-band" : undefined}>
      <div className={`${pageClass} py-section`}>
        <h2 id={headingId} className="type-display text-section">
          {title}
        </h2>
        <div className="mt-8 sm:mt-10">{children}</div>
      </div>
    </section>
  );
}

/** A section heading inside a case study. */
export function Subheading({ children }: { children: ReactNode }) {
  return <h2 className="type-title text-2xl sm:text-3xl">{children}</h2>;
}

/** A row of large results, separated by rules. Text between ~~tildes~~ is struck through. */
export function StatRow({ stats }: { stats: { value: string; label: string }[] }) {
  return (
    <dl
      className={`grid gap-x-8 gap-y-6 ${
        stats.length === 4 ? "grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-3"
      }`}
    >
      {stats.map((stat) => (
        <div key={stat.label} className="border-t-2 border-foreground pt-4">
          <dt className="sr-only">{stat.label.replace(/~~.+?~~\s*/g, "")}</dt>
          <dd>
            {/* Some values are words ("Mizuno, TaylorMade"), so these may wrap. */}
            <span className="type-figure block text-5xl whitespace-normal sm:text-6xl">{stat.value}</span>
            <span className="mt-2 block leading-snug">
              <WithStrike text={stat.label} />
            </span>
          </dd>
        </div>
      ))}
    </dl>
  );
}

function WithStrike({ text }: { text: string }) {
  return text.split(/~~(.+?)~~/).map((part, i) =>
    i % 2 === 1 ? (
      <s key={i} className="decoration-action decoration-2">
        {part}
      </s>
    ) : (
      part
    ),
  );
}

/** Short titled points side by side, each under a rule. Pass ordered for steps. */
export function RuledColumns({
  items,
  ordered = false,
}: {
  items: { title: string; detail: string }[];
  ordered?: boolean;
}) {
  const List = ordered ? "ol" : "ul";
  return (
    <List
      className={`grid gap-x-8 gap-y-6 ${
        items.length === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : items.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"
      }`}
    >
      {items.map((item, i) => (
        <li key={item.title} className="border-t border-rule pt-4">
          {ordered && (
            <span aria-hidden="true" className="type-figure mb-3 block text-4xl text-accent">
              {i + 1}
            </span>
          )}
          <p className="type-title text-lg">{item.title}</p>
          <p className="mt-2 leading-relaxed text-foreground/90">{item.detail}</p>
        </li>
      ))}
    </List>
  );
}
