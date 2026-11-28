import Link from "next/link";
import type { Program } from "@/lib/types";

const accents: Record<string, string> = {
  education: "from-amber-700/90 to-amber-500/70",
  health: "from-emerald-900/90 to-emerald-600/70",
  environment: "from-green-950/90 to-lime-700/60",
  community: "from-orange-900/90 to-orange-600/70",
  employment: "from-slate-900/90 to-sky-800/70",
};

type Props = {
  programs: Program[];
};

export function PillarGrid({ programs }: Props) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {programs.map((program, index) => (
        <Link
          key={program.slug}
          href={`/programs/${program.slug}`}
          className={`reveal group relative overflow-hidden rounded-xl border border-line bg-white p-6 shadow-[0_10px_28px_rgba(15,61,46,0.05)] transition hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(15,61,46,0.1)] ${
            index === 0 ? "" : `reveal-delay-${Math.min(index, 3)}`
          }`}
        >
          <div
            className={`mb-5 h-1.5 w-16 rounded-full bg-gradient-to-r ${accents[program.slug] ?? "from-forest to-leaf"}`}
          />
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-saffron">
            {program.shortName}
          </p>
          <h3 className="mt-2 font-display text-2xl font-semibold text-forest">
            {program.name}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            {program.tagline}
          </p>
          <span className="mt-5 inline-flex text-sm font-semibold text-forest group-hover:text-saffron">
            Explore program →
          </span>
        </Link>
      ))}
    </div>
  );
}
