"use client";

import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { media } from "@/content/media";
import Reveal from "@/components/Reveal";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          aria-hidden
          viewBox="0 0 20 20"
          className={`h-4 w-4 ${i < rating ? "text-accent" : "text-border-subtle"}`}
          fill="currentColor"
        >
          <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const { t } = useLanguage();

  return (
    <section id="testimonials" className="bg-background py-16 sm:py-24 lg:py-28">
      <Container className="flex flex-col gap-10">
        <SectionHeading label={t.testimonials.label} title={t.testimonials.title} />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.testimonials.items.map((item, i) => (
            <Reveal key={item.name} delay={i * 100}>
              <figure className="flex h-full flex-col gap-4 rounded-2xl border border-border-subtle bg-surface p-6">
                <Stars rating={item.rating} />
                <blockquote className="flex-1 text-sm leading-relaxed text-foreground">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <figcaption className="flex items-center gap-3 border-t border-border-subtle pt-4">
                  <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-surface-elevated">
                    <Image
                      src={media.testimonials[i]}
                      alt={`${item.name} client photo`}
                      fill
                      loading="lazy"
                      sizes="44px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold">{item.name}</span>
                    <span className="text-xs text-foreground-dim">{item.program}</span>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <p className="text-center text-xs text-foreground-dim">{t.testimonials.demoNotice}</p>
      </Container>
    </section>
  );
}
