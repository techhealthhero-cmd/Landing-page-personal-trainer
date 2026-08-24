"use client";

import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { coachConfig } from "@/config/coach";
import { media } from "@/content/media";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-background pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-44 lg:pb-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 right-[-10%] h-[26rem] w-[26rem] rounded-full bg-accent/20 blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-[-10%] left-[-10%] h-[20rem] w-[20rem] rounded-full bg-accent/10 blur-[100px]"
      />

      <Container className="relative grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col items-start gap-6 order-2 lg:order-1">
          <span className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface px-4 py-1.5 text-xs sm:text-sm font-semibold uppercase tracking-wide text-accent">
            {t.hero.label}
          </span>

          <h1 className="text-balance font-display text-4xl font-bold leading-[1.1] sm:text-5xl lg:text-6xl">
            {t.hero.title}
          </h1>

          <p className="text-balance max-w-xl text-base leading-relaxed text-foreground-muted sm:text-lg">
            {t.hero.description}
          </p>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Button href={coachConfig.consultationUrl} variant="primary">
              {t.hero.primaryCta}
            </Button>
            <Button href="#programs" variant="secondary">
              {t.hero.secondaryCta}
            </Button>
          </div>

          <dl className="mt-4 grid w-full grid-cols-3 gap-4 border-t border-border-subtle pt-6 sm:max-w-lg">
            <div className="flex flex-col gap-1">
              <dt className="text-xs text-foreground-dim">{t.hero.trust.certified}</dt>
              <dd className="font-display text-lg font-bold sm:text-xl">NASM CPT</dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt className="text-xs text-foreground-dim">{t.hero.trust.experience}</dt>
              <dd className="font-display text-lg font-bold sm:text-xl">
                {coachConfig.experienceYears}
              </dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt className="text-xs text-foreground-dim">{t.hero.trust.clients}</dt>
              <dd className="font-display text-lg font-bold sm:text-xl">
                {coachConfig.clientsCoached}
              </dd>
            </div>
          </dl>
        </div>

        <div className="relative order-1 mx-auto w-full max-w-md lg:order-2 lg:max-w-none">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-border-subtle bg-surface shadow-2xl">
            <Image
              src={media.coach.hero}
              alt={t.hero.imageAlt}
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
