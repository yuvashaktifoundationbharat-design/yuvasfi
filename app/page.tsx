import Link from "next/link";
import { ActivityCard } from "@/components/ActivityCard";
import { Hero } from "@/components/Hero";
import { ImpactStats } from "@/components/ImpactStats";
import { ObjectivesSection } from "@/components/ObjectivesSection";
import { PillarGrid } from "@/components/PillarGrid";
import {
  getAllObjectives,
  getAllPrograms,
  getFeaturedActivities,
  getSiteStats,
} from "@/lib/content";

export default function HomePage() {
  const programs = getAllPrograms();
  const featured = getFeaturedActivities(3);
  const stats = getSiteStats();
  const objectives = getAllObjectives();

  return (
    <>
      <Hero />

      <section className="relative -mt-6 pb-4 sm:-mt-10">
        <div className="container-page">
          <div className="rounded-2xl border border-white/10 bg-forest-deep p-4 shadow-[0_24px_60px_rgba(10,42,31,0.35)] sm:p-6 md:p-8">
            <ImpactStats stats={stats} />
          </div>
        </div>
      </section>

      <ObjectivesSection
        groups={objectives}
        compact
        title="Registered to serve widely"
        intro="At registration we committed to education, health, rural livelihoods, environment, agriculture, women’s welfare, youth, culture, and public-interest work. Active programmes below are how we live that mandate today."
      />

      <section className="section-pad surface-sand">
        <div className="container-page">
          <div className="mb-8 max-w-2xl sm:mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-saffron">
              Our work
            </p>
            <h2 className="mt-3 break-words-safe font-display text-3xl font-semibold text-forest sm:text-4xl md:text-5xl">
              Five pillars of seva
            </h2>
            <p className="mt-4 text-muted">
              From classrooms and medical camps to trees, festivals, and jobs—
              every program is built to reach people with dignity.
            </p>
          </div>
          <PillarGrid programs={programs} />
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-saffron">
                Recent impact
              </p>
              <h2 className="mt-3 break-words-safe font-display text-3xl font-semibold text-forest sm:text-4xl md:text-5xl">
                Stories from the field
              </h2>
            </div>
            <Link href="/impact" className="btn-secondary inline-flex self-start sm:self-auto">
              View all activities
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {featured.map((activity) => (
              <ActivityCard key={activity.slug} activity={activity} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-sand">
        <div className="container-page flex flex-col items-start gap-6 py-16 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-semibold text-forest md:text-4xl">
              Ready to serve with us?
            </h2>
            <p className="mt-3 text-muted">
              Volunteers strengthen every camp, classroom visit, plantation, and
              employment drive. Share your interest—we will reach your inbox.
            </p>
          </div>
          <Link href="/volunteer" className="btn-primary inline-flex w-full sm:w-auto">
            Volunteer with Yuva Shakti
          </Link>
        </div>
      </section>
    </>
  );
}
