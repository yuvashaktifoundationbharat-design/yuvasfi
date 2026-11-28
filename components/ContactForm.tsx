"use client";

import { FormEvent, useState, type ReactNode } from "react";

type Mode = "volunteer" | "contact";

type Props = {
  mode: Mode;
};

const interests = [
  { value: "education", label: "Education (Akshar Jyot)" },
  { value: "health", label: "Health camps" },
  { value: "environment", label: "Tree plantation" },
  { value: "community", label: "Community & festivals" },
  { value: "employment", label: "Youth employment" },
  { value: "general", label: "General support" },
];

export function ContactForm({ mode }: Props) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [errorMessage, setErrorMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

    if (!accessKey) {
      setStatus("error");
      setErrorMessage(
        "Form key is not configured yet. Add NEXT_PUBLIC_WEB3FORMS_KEY to .env.local (free at web3forms.com).",
      );
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    const payload = {
      access_key: accessKey,
      subject:
        mode === "volunteer"
          ? `Volunteer interest — ${String(data.get("name") || "")}`
          : `Contact message — ${String(data.get("name") || "")}`,
      from_name: "Yuva Shakti Foundation Website",
      name: data.get("name"),
      email: data.get("email"),
      phone: data.get("phone"),
      city: data.get("city"),
      interest: data.get("interest"),
      message: data.get("message"),
      form_type: mode,
    };

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as {
        success?: boolean;
        message?: string;
      };
      if (!response.ok || !result.success) {
        throw new Error(result.message || "Could not send your message.");
      }
      setStatus("success");
      form.reset();
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-xl border border-leaf/30 bg-leaf/5 px-6 py-10 text-center">
        <p className="font-display text-3xl text-forest">Thank you</p>
        <p className="mt-3 text-muted">
          Your details have been sent. The foundation team will get back to you.
        </p>
        <button
          type="button"
          className="btn-secondary inline-flex mt-6"
          onClick={() => setStatus("idle")}
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" htmlFor="name" required>
          <input
            id="name"
            name="name"
            required
            className="field-input"
            placeholder="Your name"
          />
        </Field>
        <Field label="Email" htmlFor="email" required>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="field-input"
            placeholder="you@example.com"
          />
        </Field>
        <Field label="Phone" htmlFor="phone">
          <input
            id="phone"
            name="phone"
            type="tel"
            className="field-input"
            placeholder="+91 …"
          />
        </Field>
        <Field label="City" htmlFor="city">
          <input
            id="city"
            name="city"
            className="field-input"
            placeholder="Banaskantha / your city"
          />
        </Field>
      </div>

      {mode === "volunteer" ? (
        <Field label="Area of interest" htmlFor="interest" required>
          <select
            id="interest"
            name="interest"
            required
            defaultValue=""
            className="field-input"
          >
            <option value="" disabled>
              Select an area
            </option>
            {interests.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </Field>
      ) : (
        <input type="hidden" name="interest" value="general" />
      )}

      <Field
        label={mode === "volunteer" ? "How would you like to help?" : "Message"}
        htmlFor="message"
        required
      >
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="field-input resize-y"
          placeholder={
            mode === "volunteer"
              ? "Tell us your skills, availability, or preferred program…"
              : "How can we help you?"
          }
        />
      </Field>

      {status === "error" ? (
        <p className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">
          {errorMessage}
        </p>
      ) : null}

      <button
        type="submit"
        className="btn-primary inline-flex w-full sm:w-auto"
        disabled={status === "loading"}
      >
        {status === "loading"
          ? "Sending…"
          : mode === "volunteer"
            ? "Submit volunteer interest"
            : "Send message"}
      </button>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  required,
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <label className="block space-y-1.5 text-sm" htmlFor={htmlFor}>
      <span className="font-medium text-ink">
        {label}
        {required ? <span className="text-saffron"> *</span> : null}
      </span>
      {children}
    </label>
  );
}
