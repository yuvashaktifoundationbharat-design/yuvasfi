import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-page section-pad text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-saffron">
        404
      </p>
      <h1 className="mt-3 font-display text-5xl font-semibold text-forest">
        Page not found
      </h1>
      <p className="mx-auto mt-4 max-w-md text-muted">
        This page does not exist. Explore our programs or latest impact stories.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-primary inline-flex">
          Go home
        </Link>
        <Link href="/impact" className="btn-secondary inline-flex">
          View impact
        </Link>
      </div>
    </section>
  );
}
