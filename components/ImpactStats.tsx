"use client";

import { useEffect, useRef, useState } from "react";
import type { SiteStat } from "@/lib/types";

type Props = {
  stats: SiteStat[];
};

export function ImpactStats({ stats }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
    >
      {stats.map((stat, index) => (
        <div
          key={stat.label}
          className={`rounded-xl border border-white/15 bg-white/10 px-4 py-5 backdrop-blur-sm transition duration-700 sm:px-5 sm:py-6 ${
            visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
          style={{ transitionDelay: `${index * 90}ms` }}
        >
          <p className="break-words-safe font-display text-2xl font-semibold text-saffron-soft sm:text-3xl md:text-4xl">
            {stat.value}
          </p>
          <p className="mt-2 break-words-safe text-xs font-semibold uppercase tracking-wide text-cream sm:text-sm">
            {stat.label}
          </p>
          <p className="mt-1 break-words-safe text-xs text-cream/65">{stat.hint}</p>
        </div>
      ))}
    </div>
  );
}
