import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Yuva Shakti Foundation (India).",
};

export default function ContactPage() {
  return (
    <section className="section-pad">
      <div className="container-page grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-saffron">
            Contact
          </p>
          <h1 className="mt-3 break-words-safe font-display text-3xl font-semibold text-forest sm:text-5xl md:text-6xl">
            Get in touch
          </h1>
          <p className="mt-5 text-lg text-muted">
            Questions about programs, partnerships, or volunteering? Send a
            message and it will arrive in the foundation inbox.
          </p>
          <div className="mt-8 space-y-4 rounded-xl border border-line bg-sand/60 p-5 text-sm">
            <div>
              <p className="text-xs uppercase tracking-wide text-muted">Region</p>
              <p className="mt-1 font-medium text-forest">
                Banaskantha, Gujarat, India
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-muted">Phone / WhatsApp</p>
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
            <div>
              <p className="text-xs uppercase tracking-wide text-muted">Email</p>
              <a
                href="mailto:yuvashaktifoundation.bharat@gmail.com"
                className="mt-1 block font-medium text-forest hover:text-saffron"
              >
                yuvashaktifoundation.bharat@gmail.com
              </a>
            </div>
          </div>
        </div>
        <div className="min-w-0 rounded-2xl border border-line bg-white p-4 shadow-[0_16px_40px_rgba(15,61,46,0.06)] sm:p-6 md:p-8">
          <ContactForm mode="contact" />
        </div>
      </div>
    </section>
  );
}
