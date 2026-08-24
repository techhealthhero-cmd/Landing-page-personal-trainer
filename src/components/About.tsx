"use client";

import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { media } from "@/content/media";
import Reveal from "@/components/Reveal";
import Container from "@/components/ui/Container";

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="bg-background-alt py-16 sm:py-24 lg:py-28">
      <Container className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-border-subtle bg-surface">
            <Image
              src={media.coach.about}
              alt={t.about.imageAlt}
              fill
              loading="lazy"
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <div className="flex flex-col gap-6">
          <Reveal className="flex flex-col gap-4">
            <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-accent">
              {t.about.label}
            </span>
            <h2 className="text-balance font-display text-3xl font-bold leading-[1.15] sm:text-4xl">
              {t.about.title}
            </h2>
          </Reveal>

          <Reveal delay={80} className="flex flex-col gap-4">
            {t.about.paragraphs.map((p, i) => (
              <p key={i} className="text-base leading-relaxed text-foreground-muted">
                {p}
              </p>
            ))}
          </Reveal>

          <Reveal delay={140} className="flex flex-wrap gap-2 pt-2">
            {t.about.certifications.map((cert) => (
              <span
                key={cert}
                className="rounded-full border border-border-subtle bg-surface px-4 py-2 text-xs sm:text-sm font-medium text-foreground"
              >
                {cert}
              </span>
            ))}
          </Reveal>

          <Reveal delay={200} className="flex flex-col gap-3 pt-4">
            <h3 className="font-display text-sm font-bold uppercase tracking-wide text-foreground-dim">
              {t.about.specialtiesTitle}
            </h3>
            <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {t.about.specialties.map((s) => (
                <li key={s} className="flex items-start gap-2 text-sm text-foreground-muted">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
