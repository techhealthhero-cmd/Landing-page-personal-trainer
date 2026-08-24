"use client";

import { useState, type FormEvent } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { coachConfig } from "@/config/coach";
import Reveal from "@/components/Reveal";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

type FormState = {
  name: string;
  contact: string;
  goal: string;
  program: string;
  message: string;
};

const initialState: FormState = {
  name: "",
  contact: "",
  goal: "",
  program: "",
  message: "",
};

type Status = "idle" | "submitting" | "success" | "error";

export default function Contact() {
  const { t } = useLanguage();
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");

  const update = (field: keyof FormState) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const requiredFields: (keyof FormState)[] = ["name", "contact", "goal"];
    const nextErrors: Partial<Record<keyof FormState, boolean>> = {};
    requiredFields.forEach((field) => {
      if (!form[field].trim()) nextErrors[field] = true;
    });

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus("error");
      return;
    }

    setStatus("submitting");

    // INTEGRATION POINT: wire this up to a real backend before production use,
    // e.g. POST to an API route that sends email, or a service like Formspree/Resend.
    // No request is sent yet — this only simulates submission for the UI demo.
    await new Promise((resolve) => setTimeout(resolve, 700));

    setStatus("success");
    setForm(initialState);
  };

  const inputClasses = (hasError?: boolean) =>
    `w-full min-h-[44px] rounded-xl border bg-background-alt px-4 py-3 text-sm text-foreground placeholder:text-foreground-dim transition-colors focus:border-accent focus:outline-none ${
      hasError ? "border-red-500" : "border-border-subtle"
    }`;

  return (
    <section id="contact" className="bg-background py-16 sm:py-24 lg:py-28">
      <Container className="flex flex-col gap-12">
        <SectionHeading
          label={t.contact.label}
          title={t.contact.title}
          description={t.contact.description}
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-12">
          <Reveal>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="flex flex-col gap-5 rounded-2xl border border-border-subtle bg-surface p-6 sm:p-8"
            >
              <p className="rounded-xl border border-dashed border-border-subtle bg-background-alt px-4 py-3 text-xs text-foreground-dim">
                {t.contact.formNote}
              </p>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="name" className="text-sm font-medium">
                    {t.contact.form.name} <span className="text-accent">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={update("name")}
                    placeholder={t.contact.form.namePlaceholder}
                    aria-required="true"
                    aria-invalid={errors.name ? "true" : "false"}
                    className={inputClasses(errors.name)}
                  />
                  {errors.name ? (
                    <span className="text-xs text-red-400">{t.contact.form.required}</span>
                  ) : null}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact" className="text-sm font-medium">
                    {t.contact.form.contactMethod} <span className="text-accent">*</span>
                  </label>
                  <input
                    id="contact"
                    name="contact"
                    type="text"
                    value={form.contact}
                    onChange={update("contact")}
                    placeholder={t.contact.form.contactPlaceholder}
                    aria-required="true"
                    aria-invalid={errors.contact ? "true" : "false"}
                    className={inputClasses(errors.contact)}
                  />
                  {errors.contact ? (
                    <span className="text-xs text-red-400">{t.contact.form.required}</span>
                  ) : null}
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="goal" className="text-sm font-medium">
                  {t.contact.form.goal} <span className="text-accent">*</span>
                </label>
                <input
                  id="goal"
                  name="goal"
                  type="text"
                  value={form.goal}
                  onChange={update("goal")}
                  placeholder={t.contact.form.goalPlaceholder}
                  aria-required="true"
                  aria-invalid={errors.goal ? "true" : "false"}
                  className={inputClasses(errors.goal)}
                />
                {errors.goal ? (
                  <span className="text-xs text-red-400">{t.contact.form.required}</span>
                ) : null}
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="program" className="text-sm font-medium">
                  {t.contact.form.program}
                </label>
                <select
                  id="program"
                  name="program"
                  value={form.program}
                  onChange={update("program")}
                  className={inputClasses()}
                >
                  <option value="">{t.contact.form.programPlaceholder}</option>
                  {t.programs.items.map((p) => (
                    <option key={p.name} value={p.name}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="message" className="text-sm font-medium">
                  {t.contact.form.message}
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={update("message")}
                  placeholder={t.contact.form.messagePlaceholder}
                  className={`${inputClasses()} resize-none`}
                />
              </div>

              <button
                type="submit"
                disabled={status === "submitting"}
                className="mt-2 inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-light disabled:opacity-60 sm:w-auto"
              >
                {status === "submitting" ? t.contact.form.submitting : t.contact.form.submit}
              </button>

              <div role="status" aria-live="polite">
                {status === "success" ? (
                  <div className="rounded-xl border border-emerald-800 bg-emerald-950/40 px-4 py-3 text-sm text-emerald-300">
                    <strong className="block font-semibold">{t.contact.form.successTitle}</strong>
                    {t.contact.form.successMessage}
                  </div>
                ) : null}
                {status === "error" ? (
                  <div className="rounded-xl border border-red-900 bg-red-950/40 px-4 py-3 text-sm text-red-300">
                    <strong className="block font-semibold">{t.contact.form.errorTitle}</strong>
                    {t.contact.form.errorMessage}
                  </div>
                ) : null}
              </div>
            </form>
          </Reveal>

          <Reveal delay={100}>
            <div className="flex h-full flex-col gap-4 rounded-2xl border border-border-subtle bg-surface p-6 sm:p-8">
              <h3 className="font-display text-lg font-bold">{t.contact.directTitle}</h3>

              <a
                href={coachConfig.line}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] items-center gap-3 rounded-xl border border-border-subtle px-4 py-3 text-sm transition-colors hover:border-accent"
              >
                <span className="font-semibold text-accent">{t.contact.channels.line}</span>
                <span className="text-foreground-muted">{coachConfig.lineId}</span>
              </a>

              <a
                href={coachConfig.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] items-center gap-3 rounded-xl border border-border-subtle px-4 py-3 text-sm transition-colors hover:border-accent"
              >
                <span className="font-semibold text-accent">{t.contact.channels.instagram}</span>
                <span className="text-foreground-muted">{coachConfig.instagramHandle}</span>
              </a>

              <a
                href={`mailto:${coachConfig.email}`}
                className="flex min-h-[44px] items-center gap-3 rounded-xl border border-border-subtle px-4 py-3 text-sm transition-colors hover:border-accent"
              >
                <span className="font-semibold text-accent">{t.contact.channels.email}</span>
                <span className="break-all text-foreground-muted">{coachConfig.email}</span>
              </a>

              <a
                href={`tel:${coachConfig.phone.replace(/\s|-/g, "")}`}
                className="flex min-h-[44px] items-center gap-3 rounded-xl border border-border-subtle px-4 py-3 text-sm transition-colors hover:border-accent"
              >
                <span className="font-semibold text-accent">{t.contact.channels.phone}</span>
                <span className="text-foreground-muted">{coachConfig.phone}</span>
              </a>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
