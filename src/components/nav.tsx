import { HomeLink } from "./home-link";
import { MobileMenu } from "./mobile-menu";
import { PlayGolfButton, PuttingGameHost } from "./putting-green";
import { ThemeToggle } from "./theme-toggle";
import { linkClass, pageClass } from "./ui";

const links = [
  { href: "/#about", label: "About" },
  { href: "/#experience", label: "Experience" },
  { href: "/#projects", label: "Projects" },
  { href: "/#contact", label: "Contact" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-background">
      <div className={`${pageClass} flex h-16 items-center justify-between`}>
        <HomeLink className="type-title inline-flex min-h-11 items-center text-lg">Travis Frye</HomeLink>
        <nav className="hidden items-center gap-2 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-flex min-h-11 items-center px-3 font-medium underline-offset-4 hover:underline"
            >
              {link.label}
            </a>
          ))}
          <PlayGolfButton className="cursor-pointer text-base leading-none transition-transform hover:scale-125" />
        </nav>
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className={`${linkClass} max-sm:hidden`}
          >
            Get in touch
          </a>
          <ThemeToggle />
          <MobileMenu links={links} />
        </div>
      </div>
      <PuttingGameHost />
    </header>
  );
}
