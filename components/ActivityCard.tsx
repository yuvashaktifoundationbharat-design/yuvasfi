import Image from "next/image";
import Link from "next/link";
import {
  formatActivityDate,
  getProgramLabel,
} from "@/lib/content";
import type { Activity } from "@/lib/types";

type Props = {
  activity: Activity;
};

export function ActivityCard({ activity }: Props) {
  return (
    <article className="group min-w-0 overflow-hidden rounded-xl border border-line bg-white shadow-[0_12px_30px_rgba(15,61,46,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(15,61,46,0.1)]">
      <Link href={`/impact/${activity.slug}`} className="block min-w-0">
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={activity.coverImage}
            alt=""
            fill
            className="object-cover transition duration-500 group-hover:scale-[1.03]"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
          <span className="absolute left-3 top-3 max-w-[calc(100%-1.5rem)] truncate rounded-md bg-cream/95 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-forest">
            {getProgramLabel(activity.program)}
          </span>
        </div>
        <div className="space-y-2 p-4 sm:p-5">
          <p className="break-words-safe text-xs font-medium uppercase tracking-[0.1em] text-muted sm:tracking-[0.14em]">
            {formatActivityDate(activity.date)}
            <span className="mx-1 text-muted/50">·</span>
            {activity.location}
          </p>
          <h3 className="break-words-safe font-display text-lg font-semibold leading-snug text-forest sm:text-xl">
            {activity.title}
          </h3>
          <p className="break-words-safe text-sm text-muted">{activity.summary}</p>
          <span className="inline-flex pt-1 text-sm font-semibold text-saffron">
            Read story →
          </span>
        </div>
      </Link>
    </article>
  );
}
