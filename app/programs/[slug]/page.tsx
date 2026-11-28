import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ActivityCard } from "@/components/ActivityCard";
import {
  getActivitiesByProgram,
  getAllPrograms,
  getProgramBySlug,
} from "@/lib/content";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllPrograms().map((program) => ({ slug: program.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const program = getProgramBySlug(slug);
  if (!program) return { title: "Program" };
  return {
    title: program.name,
    description: program.tagline,
  };
}

export default async function ProgramDetailPage({ params }: Props) {
  const { slug } = await params;
  const program = getProgramBySlug(slug);
  if (!program) notFound();

  const activities = getActivitiesByProgram(program.slug);

  return (
    <>
      <section className="border-b border-line bg-forest-deep text-cream">
        <div className="container-page section-pad max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-saffron-soft">
            {program.shortName}
          </p>
          <h1 className="mt-3 break-words-safe font-display text-3xl font-semibold sm:text-5xl md:text-6xl">
            {program.name}
          </h1>
          <p className="mt-5 text-lg text-cream/80">{program.tagline}</p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <h2 className="font-display text-3xl font-semibold text-forest">
              About this program
            </h2>
            <p className="mt-4 leading-relaxed text-muted">
              {program.description}
            </p>
          </div>
          <div className="rounded-2xl border border-line bg-sand/70 p-6">
            <h3 className="font-display text-xl font-semibold text-forest">
              Focus areas
            </h3>
            <ul className="mt-4 space-y-3">
              {program.focus.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 text-sm text-ink/85 before:mt-2 before:h-1.5 before:w-1.5 before:shrink-0 before:rounded-full before:bg-saffron before:content-['']"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-cream section-pad">
        <div className="container-page">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="font-display text-3xl font-semibold text-forest">
              Related activities
            </h2>
            <Link href="/impact" className="text-sm font-semibold text-saffron">
              Browse all impact →
            </Link>
          </div>

          {activities.length === 0 ? (
            <div className="rounded-xl border border-dashed border-line bg-sand/40 px-6 py-14 text-center">
              <p className="font-display text-2xl text-forest">More coming soon</p>
              <p className="mt-2 text-sm text-muted">
                Activities for this program will appear here when added to
                content.
              </p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {activities.map((activity) => (
                <ActivityCard key={activity.slug} activity={activity} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
