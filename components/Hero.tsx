import Image from "next/image";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <Image
        src="/images/hero-banner.jpg"
        alt="Yuva Shakti Foundation volunteers planting trees, teaching, and serving the community in Banaskantha, Gujarat"
        fill
        priority
        className="object-cover object-[68%_40%]"
        sizes="100vw"
      />
      <div className="hero-wash absolute inset-0" aria-hidden />

      <div className="container-page relative flex min-h-[min(88vh,720px)] flex-col justify-end pb-14 pt-20 sm:min-h-[88vh] sm:pb-16 sm:pt-28 md:min-h-[92vh] md:pb-24 md:pt-32">
        <p className="reveal break-words-safe text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-saffron-soft sm:text-xs sm:tracking-[0.28em]">
          Banaskantha · Gujarat · India
        </p>
        <h1 className="reveal reveal-delay-1 mt-3 max-w-3xl break-words-safe font-display text-[2.15rem] font-semibold leading-[1.08] text-cream min-[380px]:text-[2.5rem] sm:mt-4 sm:text-5xl md:text-6xl">
          Yuva Shakti Foundation
        </h1>
        <p className="reveal reveal-delay-2 mt-4 max-w-xl text-base leading-relaxed text-cream/85 sm:mt-5 sm:text-lg md:text-xl">
          Lighting futures through education, health, green cover, community
          joy, and youth employment—rooted in seva.
        </p>
        <div className="reveal reveal-delay-3 mt-7 flex w-full flex-col gap-3 sm:mt-8 sm:w-auto sm:flex-row sm:flex-wrap">
          <Link
            href="/volunteer"
            className="btn-primary inline-flex w-full sm:w-auto"
          >
            Become a volunteer
          </Link>
          <Link
            href="/impact"
            className="btn-secondary-on-dark inline-flex w-full sm:w-auto"
          >
            See our impact
          </Link>
        </div>
      </div>
    </section>
  );
}
