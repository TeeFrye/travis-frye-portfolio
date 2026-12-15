import { HomeLink } from "./home-link";
import { MobileMenu } from "./mobile-menu";
import { PlayGolfButton, PuttingGameHost } from "./putting-green";
import { ThemeToggle } from "./theme-toggle";
import { pageClass } from "./ui";

const links = [
  { href: "/#projects", label: "Projects" },
  { href: "/#experience", label: "Experience" },
  { href: "/#about", label: "About" },
  // The footer is on every page, so this stays put instead of going home.
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-background">
      <a
        href="#main"
        className="sr-only bg-action font-bold text-action-foreground focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-10 focus:px-5 focus:py-3"
      >
        Skip to content
      </a>
      <div className={`${pageClass} flex h-16 items-center gap-1`}>
        <HomeLink className="type-title mr-auto inline-flex min-h-11 items-center text-lg">Travis Frye</HomeLink>
        <nav aria-label="Main" className="hidden items-center md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-flex min-h-11 items-center px-3 font-medium underline-offset-4 hover:underline"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <PlayGolfButton className="hidden h-11 w-11 cursor-pointer items-center justify-center transition-colors hover:text-action md:flex" />
        <ThemeToggle />
        <MobileMenu links={links} />
      </div>
      <PuttingGameHost />
    </header>
  );
}
