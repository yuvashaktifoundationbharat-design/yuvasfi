import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Volunteer",
  description:
    "Volunteer with Yuva Shakti Foundation across education, health, environment, community, and employment programs.",
};

export default function VolunteerPage() {
  return (
    <section className="section-pad surface-sand">
      <div className="container-page grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-saffron">
            Volunteer
          </p>
          <h1 className="mt-3 break-words-safe font-display text-3xl font-semibold text-forest sm:text-5xl md:text-6xl">
            Serve with us
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            Help at medical camps, support classroom visits, join plantation
            care, celebrate with children, or assist employment drives. Share
            your details—the form emails the foundation team directly. No
            backend, no paid tools required on your side beyond a free Web3Forms
            key.
          </p>
          <ul className="mt-6 space-y-2 text-sm text-ink/80">
            <li>• Education & mentorship</li>
            <li>• Health camp support</li>
            <li>• Tree care & plantation</li>
            <li>• Community festivals</li>
            <li>• Youth employment drives</li>
          </ul>
        </div>
        <div className="min-w-0 rounded-2xl border border-line bg-white p-4 shadow-[0_16px_40px_rgba(15,61,46,0.06)] sm:p-6 md:p-8">
          <ContactForm mode="volunteer" />
        </div>
      </div>
    </section>
  );
}
