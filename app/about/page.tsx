import type { Metadata } from "next";
import Link from "next/link";
import { ObjectivesSection } from "@/components/ObjectivesSection";
import { TeamMembers } from "@/components/TeamMembers";
import { getAllMembers, getAllObjectives } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Yuva Shakti Foundation’s mission, members, registered mandate, and grassroots work in Banaskantha, Gujarat.",
};

export default function AboutPage() {
  const objectives = getAllObjectives();
  const members = getAllMembers();

  return (
    <>
      <section className="surface-sand border-b border-line">
        <div className="container-page section-pad max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-saffron">
            About us
          </p>
          <h1 className="mt-3 break-words-safe font-display text-3xl font-semibold text-forest sm:text-5xl md:text-6xl">
            Seva that builds futures
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            Yuva Shakti Foundation (India) is a grassroots organisation rooted in
            Banaskantha, Gujarat. We work so that children learn with dignity,
            villages access healthcare, green cover grows with care, festivals
            reach every child, and youth find pathways to livelihood.
          </p>
          <div className="mt-6">
            <p className="text-xs uppercase tracking-wide text-muted">
              Phone / WhatsApp
            </p>
            <div className="mt-1 flex flex-col gap-1 sm:flex-row sm:gap-4">
              <a
                href="tel:+919499776700"
                className="font-medium text-forest hover:text-saffron"
              >
                9499776700
              </a>
              <a
                href="tel:+919409776777"
                className="font-medium text-forest hover:text-saffron"
              >
                9409776777
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_1fr]">
          <div>
            <h2 className="font-display text-3xl font-semibold text-forest">
              Our mission
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              We believe service is not only meeting a need—it is restoring
              confidence, belonging, and opportunity. Across classrooms, medical
              camps, plantation sites, and employment drives, our teams show up
              with continuity: teach, heal, plant, celebrate, and place.
            </p>
            <p className="mt-4 text-sm font-semibold uppercase tracking-[0.18em] text-saffron">
              Seva · Education · Values · Empowerment
            </p>
          </div>
          <div className="rounded-2xl border border-line bg-sand/60 p-6 sm:p-8">
            <h3 className="font-display text-2xl font-semibold text-forest">
              Where we work
            </h3>
            <p className="mt-3 text-muted leading-relaxed">
              From village schools in Dhelana and Pasvadal to classroom visits,
              jhupadpatti celebrations, and youth interviews across Banaskantha—
              our programmes stay close to people and place.
            </p>
            <Link href="/programs" className="btn-secondary mt-6 inline-flex">
              Explore programs
            </Link>
          </div>
        </div>
      </section>

      <TeamMembers members={members} />

      <ObjectivesSection groups={objectives} />
    </>
  );
}
