"use client";

import { useEffect, useState } from "react";
import { openPuttingGame } from "./putting-green";
import { linkClass, pageClass } from "./ui";

type Link = { href: string; label: string };

export function MobileMenu({ links }: { links: Link[] }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    // Close if the viewport grows past the breakpoint where the inline nav shows.
    const desktop = window.matchMedia("(min-width: 768px)");
    function onChange(e: MediaQueryListEvent) {
      if (e.matches) setOpen(false);
    }

    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onChange);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onChange);
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        className="flex h-11 w-11 cursor-pointer items-center justify-center transition-colors hover:text-action"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {open ? (
            <path d="M18 6 6 18M6 6l12 12" />
          ) : (
            <path d="M4 7h16M4 12h16M4 17h16" />
          )}
        </svg>
      </button>

      {open && (
        <div className="absolute inset-x-0 top-full h-dvh">
          {/* Tap-outside backdrop below the header */}
          <div
            className="absolute inset-0 bg-background/40"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <nav
            id="mobile-menu"
            className="relative border-b border-rule bg-background"
          >
            <ul className={`${pageClass} flex flex-col py-2`}>
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block py-3 text-lg font-medium underline-offset-4 hover:underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    openPuttingGame();
                  }}
                  className="block w-full cursor-pointer py-3 text-left text-lg font-medium underline-offset-4 hover:underline"
                >
                  ⛳ Play a round
                </button>
              </li>
            </ul>
            <div className={`${pageClass} pb-4 sm:hidden`}>
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className={linkClass}
              >
                Get in touch
              </a>
            </div>
          </nav>
        </div>
      )}
    </div>
  );
}
