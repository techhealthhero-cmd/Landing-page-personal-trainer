"use client";

import { useLanguage } from "@/context/LanguageContext";
import Reveal from "@/components/Reveal";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Process() {
  const { t } = useLanguage();

  return (
    <section className="bg-background-alt py-16 sm:py-24 lg:py-28">
      <Container className="flex flex-col gap-12">
        <SectionHeading label={t.process.label} title={t.process.title} />

        <ol className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.process.steps.map((step, i) => (
            <Reveal as="li" key={step.number} delay={i * 100}>
              <div className="relative flex h-full flex-col gap-3 rounded-2xl border border-border-subtle bg-surface p-6">
                <span className="font-display text-4xl font-bold text-accent/40">
                  {step.number}
                </span>
                <h3 className="font-display text-lg font-bold">{step.title}</h3>
                <p className="text-sm leading-relaxed text-foreground-muted">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
