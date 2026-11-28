"use client";

import { useMemo, useState } from "react";
import { ActivityCard } from "@/components/ActivityCard";
import type { Activity, Program } from "@/lib/types";

type Props = {
  activities: Activity[];
  programs: Program[];
  years: string[];
};

export function ActivityFilters({ activities, programs, years }: Props) {
  const [program, setProgram] = useState<string>("all");
  const [year, setYear] = useState<string>("all");

  const filtered = useMemo(() => {
    return activities.filter((activity) => {
      const programMatch =
        program === "all" || activity.program === program;
      const yearMatch =
        year === "all" ||
        new Date(activity.date).getFullYear().toString() === year;
      return programMatch && yearMatch;
    });
  }, [activities, program, year]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-muted">
            Program
          </p>
          <div className="flex flex-wrap gap-2">
            <FilterChip
              active={program === "all"}
              onClick={() => setProgram("all")}
              label="All"
            />
            {programs.map((item) => (
              <FilterChip
                key={item.slug}
                active={program === item.slug}
                onClick={() => setProgram(item.slug)}
                label={item.shortName}
              />
            ))}
          </div>
        </div>

        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-muted">
            Year
          </p>
          <div className="flex flex-wrap gap-2">
            <FilterChip
              active={year === "all"}
              onClick={() => setYear("all")}
              label="All years"
            />
            {years.map((item) => (
              <FilterChip
                key={item}
                active={year === item}
                onClick={() => setYear(item)}
                label={item}
              />
            ))}
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-line bg-sand/50 px-6 py-16 text-center">
          <p className="font-display text-2xl text-forest">More stories coming</p>
          <p className="mt-2 text-sm text-muted">
            No activities match these filters yet. Try another program or year.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((activity) => (
            <ActivityCard key={activity.slug} activity={activity} />
          ))}
        </div>
      )}
    </div>
  );
}

function FilterChip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`min-h-10 rounded-md px-3.5 py-2.5 text-sm font-medium transition touch-manipulation ${
        active
          ? "bg-forest text-cream"
          : "border border-line bg-white text-ink hover:border-forest/40"
      }`}
    >
      {label}
    </button>
  );
}
