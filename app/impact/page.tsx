import type { Metadata } from "next";
import { ActivityFilters } from "@/components/ActivityFilters";
import {
  getActivityYears,
  getAllActivities,
  getAllPrograms,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "Impact",
  description:
    "Browse Yuva Shakti Foundation activities across education, health, environment, community, and employment.",
};

export default function ImpactPage() {
  const activities = getAllActivities();
  const programs = getAllPrograms();
  const years = getActivityYears();

  return (
    <section className="section-pad">
      <div className="container-page">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-saffron">
            Impact
          </p>
          <h1 className="mt-3 break-words-safe font-display text-3xl font-semibold text-forest sm:text-5xl md:text-6xl">
            Activities & stories
          </h1>
          <p className="mt-5 text-lg text-muted">
            Filter by program or year. New field reports appear here when added
            to the activities content file—no new pages required.
          </p>
        </div>
        <ActivityFilters
          activities={activities}
          programs={programs}
          years={years}
        />
      </div>
    </section>
  );
}
