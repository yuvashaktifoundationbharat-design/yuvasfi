import Image from "next/image";
import type { Member } from "@/lib/types";

type Props = {
  members: Member[];
};

export function TeamMembers({ members }: Props) {
  return (
    <section id="team" className="border-t border-line bg-cream section-pad">
      <div className="container-page">
        <div className="mb-8 max-w-2xl sm:mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-saffron">
            Our team
          </p>
          <h2 className="mt-3 break-words-safe font-display text-3xl font-semibold text-forest sm:text-4xl">
            Members of Yuva Shakti Foundation
          </h2>
          <p className="mt-3 text-muted">
            Leadership serving with designation and current work in the field.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {members.map((member) => (
            <article
              key={member.slug}
              className="min-w-0 overflow-hidden rounded-xl border border-line bg-white shadow-[0_10px_24px_rgba(15,61,46,0.05)]"
            >
              <div className="relative aspect-[4/5] bg-sand">
                <Image
                  src={member.photo}
                  alt={member.name}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
              </div>
              <div className="space-y-1.5 p-4 sm:p-5">
                <h3 className="break-words-safe font-display text-xl font-semibold text-forest">
                  {member.name}
                </h3>
                <p className="text-sm font-semibold text-saffron">{member.role}</p>
                {member.organization ? (
                  <p className="break-words-safe text-sm text-ink/80">
                    {member.organization}
                  </p>
                ) : null}
                {member.business ? (
                  <p className="break-words-safe text-xs leading-relaxed text-muted">
                    {member.business}
                  </p>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
