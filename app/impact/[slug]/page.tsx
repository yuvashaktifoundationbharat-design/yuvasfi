import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  formatActivityDate,
  getActivityBySlug,
  getAllActivities,
  getProgramLabel,
} from "@/lib/content";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllActivities().map((activity) => ({ slug: activity.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const activity = getActivityBySlug(slug);
  if (!activity) return { title: "Activity" };
  return {
    title: activity.title,
    description: activity.summary,
  };
}

export default async function ActivityDetailPage({ params }: Props) {
  const { slug } = await params;
  const activity = getActivityBySlug(slug);
  if (!activity) notFound();

  return (
    <article>
      <div className="relative h-[min(42vh,360px)] min-h-[240px] w-full overflow-hidden sm:h-[42vh] sm:min-h-[280px] md:h-[52vh]">
        <Image
          src={activity.coverImage}
          alt=""
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/90 via-forest-deep/35 to-transparent" />
        <div className="container-page absolute inset-x-0 bottom-0 pb-8 sm:pb-10">
          <p className="break-words-safe text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-saffron-soft sm:text-xs sm:tracking-[0.18em]">
            {getProgramLabel(activity.program)} ·{" "}
            {formatActivityDate(activity.date)}
          </p>
          <h1 className="mt-2 max-w-3xl break-words-safe font-display text-[1.85rem] font-semibold leading-tight text-cream sm:mt-3 sm:text-4xl md:text-5xl">
            {activity.title}
          </h1>
          <p className="mt-2 break-words-safe text-sm text-cream/75 sm:mt-3">
            {activity.location}
          </p>
        </div>
      </div>

      <div className="container-page grid min-w-0 gap-8 py-8 sm:gap-10 sm:py-12 lg:grid-cols-[minmax(0,1fr)_280px]">
        <div className="min-w-0 space-y-5">
          {activity.body.map((paragraph) => (
            <p
              key={paragraph.slice(0, 32)}
              className="break-words-safe text-base leading-relaxed text-ink/85 sm:text-lg"
            >
              {paragraph}
            </p>
          ))}

          {activity.quote ? (
            <blockquote className="break-words-safe border-l-4 border-saffron bg-sand/50 px-4 py-4 font-display text-xl leading-snug text-forest sm:px-5 sm:text-2xl">
              “{activity.quote}”
            </blockquote>
          ) : null}

          <Link
            href={`/programs/${activity.program}`}
            className="inline-flex text-sm font-semibold text-saffron"
          >
            More in {getProgramLabel(activity.program)} →
          </Link>
        </div>

        <aside className="space-y-6">
          {activity.stats && activity.stats.length > 0 ? (
            <div className="rounded-xl border border-line bg-white p-5">
              <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                At a glance
              </h2>
              <dl className="mt-4 space-y-3">
                {activity.stats.map((stat) => (
                  <div key={stat.label}>
                    <dt className="text-xs uppercase tracking-wide text-muted">
                      {stat.label}
                    </dt>
                    <dd className="font-display text-2xl font-semibold text-forest">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ) : null}

          {activity.people && activity.people.length > 0 ? (
            <div className="rounded-xl border border-line bg-sand/50 p-5">
              <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                People present
              </h2>
              <ul className="mt-4 space-y-3">
                {activity.people.map((person) => (
                  <li key={`${person.name}-${person.role}`}>
                    <p className="font-medium text-forest">{person.name}</p>
                    <p className="text-xs text-muted">{person.role}</p>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </aside>
      </div>
    </article>
  );
}
