import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";
import { NAV_LINKS } from "./data";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b border-transparent bg-background transition-all duration-300",
        scrolled ? "shadow-header" : "border-border",
      )}
    >
      <div
        className={cn(
          "mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 transition-all duration-300 sm:px-6",
          scrolled ? "py-2" : "py-3",
        )}
      >
        <Link to="/" className="min-w-0" aria-label="Takura Overseas home">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-6 xl:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className="text-[0.8rem] font-semibold tracking-wide text-ink uppercase transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/hire-talent"
            className="rounded-full bg-primary px-5 py-2.5 text-[0.8rem] font-bold tracking-wide text-primary-foreground uppercase transition-opacity hover:opacity-90"
          >
            Hire Talent
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-border text-ink xl:hidden"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>

      {open ? (
        <div className="fixed inset-0 z-50 xl:hidden">
          <button
            type="button"
            aria-label="Close menu overlay"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-ink/60"
          />
          <div className="absolute inset-y-0 right-0 flex w-[86%] max-w-sm flex-col bg-background p-6 shadow-lift">
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4">
              <Logo />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-border text-ink"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="mt-8 flex flex-col gap-1" aria-label="Mobile">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-border py-3 text-sm font-semibold tracking-wide text-ink uppercase"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <Link
              to="/hire-talent"
              onClick={() => setOpen(false)}
              className="mt-8 rounded-full bg-primary px-5 py-3 text-center text-sm font-bold tracking-wide text-primary-foreground uppercase"
            >
              Hire Talent
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
