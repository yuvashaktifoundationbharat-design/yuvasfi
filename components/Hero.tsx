import Link from "next/link";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="hero-wash absolute inset-0" />
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.08'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
        }}
      />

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
            className="btn-secondary inline-flex w-full border-cream/35 text-cream hover:border-cream/60 hover:bg-white/10 sm:w-auto"
          >
            See our impact
          </Link>
        </div>
      </div>
    </section>
  );
}
