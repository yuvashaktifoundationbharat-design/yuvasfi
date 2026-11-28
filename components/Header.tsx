"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/programs", label: "Programs" },
  { href: "/impact", label: "Impact" },
  { href: "/volunteer", label: "Volunteer" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-cream/95 backdrop-blur-md pt-[env(safe-area-inset-top)]">
      <div className="container-page flex h-12 items-center justify-between gap-3 overflow-hidden md:h-14">
        <Link
          href="/"
          className="flex h-full max-h-full min-w-0 flex-1 items-center overflow-hidden pr-2"
          onClick={() => setOpen(false)}
          aria-label="Yuva Shakti Foundation home"
        >
          <span className="relative block h-8 max-h-full w-[8.5rem] sm:h-9 sm:w-40 md:h-10 md:w-44">
            <Image
              src="/assets/brand/logo.png"
              alt="Yuva Shakti Foundation"
              fill
              priority
              unoptimized
              className="object-contain object-left"
              sizes="176px"
            />
          </span>
        </Link>

        <nav className="hidden items-center gap-0.5 lg:flex">
          {links.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-md px-2.5 py-1.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-forest text-cream"
                    : "text-ink/80 hover:bg-sand hover:text-forest"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Link
            href="/volunteer"
            className="btn-primary hidden min-h-0 px-3 py-1.5 text-sm sm:inline-flex"
          >
            Join as volunteer
          </Link>
          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-line text-forest lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">Menu</span>
            {open ? (
              <span className="relative block h-4 w-4">
                <span className="absolute left-0 top-1/2 block h-0.5 w-4 -translate-y-1/2 rotate-45 bg-current" />
                <span className="absolute left-0 top-1/2 block h-0.5 w-4 -translate-y-1/2 -rotate-45 bg-current" />
              </span>
            ) : (
              <span className="flex flex-col gap-1.5">
                <span className="block h-0.5 w-5 bg-current" />
                <span className="block h-0.5 w-5 bg-current" />
                <span className="block h-0.5 w-5 bg-current" />
              </span>
            )}
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-nav"
          className="max-h-[calc(100dvh-3rem)] overflow-y-auto border-t border-line bg-cream lg:hidden"
        >
          <nav className="container-page flex flex-col gap-1 py-2 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
            {links.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-md px-3 py-2.5 text-sm font-medium ${
                    active ? "bg-forest text-cream" : "text-ink hover:bg-sand"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/volunteer"
              onClick={() => setOpen(false)}
              className="btn-primary mt-1 inline-flex min-h-0 w-full py-2 text-sm sm:hidden"
            >
              Join as volunteer
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
