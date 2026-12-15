import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { buttonClass, pageClass } from "@/components/ui";

export const metadata: Metadata = { title: "Page not found · Travis Frye" };

export default function NotFound() {
  return (
    <>
      <Nav />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        <div className={`${pageClass} py-section`}>
          <h1 className="type-display text-section">Page not found</h1>
          <p className="mt-5 max-w-[48ch] text-lead leading-tight">
            This link doesn&apos;t go anywhere. My projects and experience are on the home page.
          </p>
          <Link href="/" className={`${buttonClass} mt-8`}>
            Go to the home page
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
