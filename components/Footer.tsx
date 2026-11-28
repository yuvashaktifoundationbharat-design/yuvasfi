import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";

const programLinks = [
  { href: "/programs/education", label: "Education" },
  { href: "/programs/health", label: "Health" },
  { href: "/programs/environment", label: "Environment" },
  { href: "/programs/community", label: "Community" },
  { href: "/programs/employment", label: "Employment" },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t border-line bg-forest-deep text-cream">
      <div className="container-page grid gap-8 py-8 md:grid-cols-[1.2fr_1fr_1fr] md:items-start md:gap-10 md:py-9">
        <div>
          <BrandLogo size="footer" onDark />
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-cream/75">
            Grassroots seva from Banaskantha—education, health, environment,
            community, and youth employment.
          </p>
          <p className="mt-3 break-words-safe text-[0.65rem] uppercase tracking-[0.14em] text-saffron-soft sm:text-[0.7rem]">
            Seva · Education · Values · Empowerment
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-cream/55">
            Explore
          </p>
          <ul className="mt-2 space-y-1.5 text-sm text-cream/85">
            <li>
              <Link href="/about" className="hover:text-saffron-soft">
                About
              </Link>
            </li>
            <li>
              <Link href="/about#mandate" className="hover:text-saffron-soft">
                Our mandate
              </Link>
            </li>
            <li>
              <Link href="/impact" className="hover:text-saffron-soft">
                Impact
              </Link>
            </li>
            <li>
              <Link href="/volunteer" className="hover:text-saffron-soft">
                Volunteer
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-saffron-soft">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-cream/55">
            Programs
          </p>
          <ul className="mt-2 space-y-1.5 text-sm text-cream/85">
            {programLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-saffron-soft">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-1 py-3 text-xs text-cream/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Yuva Shakti Foundation (India)</p>
          <p>Banaskantha, Gujarat</p>
        </div>
      </div>
    </footer>
  );
}
