import type { Metadata } from "next";
import { PillarGrid } from "@/components/PillarGrid";
import { getAllPrograms } from "@/lib/content";

export const metadata: Metadata = {
  title: "Programs",
  description:
    "Explore Yuva Shakti Foundation programs in education, health, environment, community, and employment.",
};

export default function ProgramsPage() {
  const programs = getAllPrograms();

  return (
    <section className="section-pad surface-sand">
      <div className="container-page">
        <div className="mb-12 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-saffron">
            Programs
          </p>
          <h1 className="mt-3 break-words-safe font-display text-3xl font-semibold text-forest sm:text-5xl md:text-6xl">
            Work that continues
          </h1>
          <p className="mt-5 text-lg text-muted">
            Five pillars guide our seva. Each program page lists related
            activities automatically—so new field work appears as soon as it is
            added to content.
          </p>
        </div>
        <PillarGrid programs={programs} />
      </div>
    </section>
  );
}
