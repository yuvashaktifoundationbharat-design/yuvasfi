import Link from "next/link";
import type { ObjectiveGroup } from "@/lib/types";

type Props = {
  groups: ObjectiveGroup[];
  eyebrow?: string;
  title?: string;
  intro?: string;
  compact?: boolean;
};

export function ObjectivesSection({
  groups,
  eyebrow = "Our mandate",
  title = "What this foundation is built to do",
  intro = "When Yuva Shakti Foundation was registered, these were the areas of seva we committed to. Our field programmes grow from this mandate—education, health, livelihoods, environment, agriculture, youth, and dignity for every community.",
  compact = false,
}: Props) {
  const shown = compact ? groups.slice(0, 4) : groups;

  return (
    <section
      id={compact ? undefined : "mandate"}
      className={compact ? "section-pad" : "section-pad surface-sand"}
    >
      <div className="container-page">
        <div className="mb-8 max-w-3xl sm:mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-saffron">
            {eyebrow}
          </p>
          <h2 className="mt-3 break-words-safe font-display text-3xl font-semibold text-forest sm:text-4xl md:text-5xl">
            {title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            {intro}
          </p>
        </div>

        <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
          {shown.map((group) => (
            <article
              key={group.slug}
              className="min-w-0 rounded-xl border border-line bg-white p-5 shadow-[0_10px_28px_rgba(15,61,46,0.05)] sm:p-6"
            >
              <div className="mb-3 h-1.5 w-12 rounded-full bg-gradient-to-r from-forest to-saffron" />
              <h3 className="break-words-safe font-display text-xl font-semibold text-forest sm:text-2xl">
                {group.title}
              </h3>
              <p className="mt-2 break-words-safe text-sm leading-relaxed text-muted">
                {group.summary}
              </p>
              {!compact ? (
                <ul className="mt-4 space-y-2.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex gap-2.5 text-sm leading-relaxed text-ink/85 before:mt-2 before:h-1.5 before:w-1.5 before:shrink-0 before:rounded-full before:bg-saffron before:content-['']"
                    >
                      <span className="break-words-safe">{item}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </article>
          ))}
        </div>

        {compact ? (
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xl text-sm text-muted">
              Also covered in our mandate: rural livelihoods, environment &amp;
              energy, agriculture &amp; water, youth &amp; culture, and rights
              partnerships.
            </p>
            <Link
              href="/about#mandate"
              className="btn-secondary inline-flex shrink-0 self-start sm:self-auto"
            >
              Read full mandate
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}
