"use client";

import { useLanguage } from "@/context/LanguageContext";
import { coachConfig } from "@/config/coach";
import Reveal from "@/components/Reveal";
import Container from "@/components/ui/Container";

const ctaBase =
  "inline-flex items-center justify-center gap-2 rounded-full min-h-[44px] px-6 py-3 text-sm sm:text-base font-semibold transition-all duration-200 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

export default function FinalCTA() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-background py-16 sm:py-24">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-accent to-[#c2360f] px-6 py-14 text-center sm:px-12 sm:py-20">
            <div
              aria-hidden
              className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-white/10 blur-3xl"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-black/10 blur-3xl"
            />
            <div className="relative flex flex-col items-center gap-6">
              <h2 className="text-balance font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
                {t.finalCta.title}
              </h2>
              <p className="text-balance max-w-xl text-base text-white/90 sm:text-lg">
                {t.finalCta.description}
              </p>
              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                <a
                  href={coachConfig.consultationUrl}
                  className={`${ctaBase} bg-white text-accent-dim hover:bg-white/90`}
                >
                  {t.finalCta.primaryCta}
                </a>
                <a
                  href={coachConfig.line}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${ctaBase} border border-white/40 bg-transparent text-white hover:bg-white/10`}
                >
                  {t.finalCta.secondaryCta}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
