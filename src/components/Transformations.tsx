"use client";

import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { media } from "@/content/media";
import Reveal from "@/components/Reveal";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Transformations() {
  const { t } = useLanguage();

  return (
    <section id="results" className="bg-background py-16 sm:py-24 lg:py-28">
      <Container className="flex flex-col gap-12">
        <SectionHeading
          label={t.transformations.label}
          title={t.transformations.title}
          description={t.transformations.description}
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.transformations.items.map((item, i) => (
            <Reveal key={item.name} delay={i * 100}>
              <article className="overflow-hidden rounded-2xl border border-border-subtle bg-surface">
                <div className="grid grid-cols-2">
                  <div className="relative aspect-[3/4]">
                    <Image
                      src={media.transformations[i].before}
                      alt={`${item.name} — ${t.transformations.beforeLabel}`}
                      fill
                      loading="lazy"
                      sizes="(min-width: 1024px) 16vw, 45vw"
                      className="object-cover"
                    />
                    <span className="absolute bottom-2 left-2 rounded-full bg-black/70 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-white">
                      {t.transformations.beforeLabel}
                    </span>
                  </div>
                  <div className="relative aspect-[3/4]">
                    <Image
                      src={media.transformations[i].after}
                      alt={`${item.name} — ${t.transformations.afterLabel}`}
                      fill
                      loading="lazy"
                      sizes="(min-width: 1024px) 16vw, 45vw"
                      className="object-cover"
                    />
                    <span className="absolute bottom-2 right-2 rounded-full bg-accent px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-white">
                      {t.transformations.afterLabel}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-2 p-5">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display font-bold">{item.name}</h3>
                    <span className="text-xs font-semibold text-accent">{item.duration}</span>
                  </div>
                  <p className="text-xs font-medium uppercase tracking-wide text-foreground-dim">
                    {item.goal}
                  </p>
                  <p className="text-sm leading-relaxed text-foreground-muted">{item.result}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="text-center text-xs text-foreground-dim">{t.transformations.disclaimer}</p>
      </Container>
    </section>
  );
}
