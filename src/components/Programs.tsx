"use client";

import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { media } from "@/content/media";
import { coachConfig } from "@/config/coach";
import Reveal from "@/components/Reveal";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Programs() {
  const { t } = useLanguage();

  return (
    <section id="programs" className="bg-background py-16 sm:py-24 lg:py-28">
      <Container className="flex flex-col gap-12">
        <SectionHeading
          label={t.programs.label}
          title={t.programs.title}
          description={t.programs.description}
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.programs.items.map((program, i) => (
            <Reveal key={program.name} delay={i * 100}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border-subtle bg-surface transition-colors duration-300 hover:border-accent/50">
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={media.programs[i]}
                    alt={`${program.name} program`}
                    fill
                    loading="lazy"
                    sizes="(min-width: 1024px) 33vw, 90vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col gap-4 p-6">
                  <h3 className="font-display text-xl font-bold">{program.name}</h3>
                  <p className="text-sm leading-relaxed text-foreground-muted">
                    {program.description}
                  </p>

                  <ul className="flex flex-col gap-2">
                    {program.benefits.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-sm text-foreground">
                        <svg
                          aria-hidden
                          viewBox="0 0 20 20"
                          className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                          fill="currentColor"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.7 5.3a1 1 0 010 1.4l-7.5 7.5a1 1 0 01-1.4 0L3.3 9.7a1 1 0 111.4-1.4l3.8 3.8 6.8-6.8a1 1 0 011.4 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                        {b}
                      </li>
                    ))}
                  </ul>

                  <p className="text-xs italic text-foreground-dim">{program.forWho}</p>

                  <div className="mt-auto flex flex-col gap-3 border-t border-border-subtle pt-4">
                    <span className="text-sm font-semibold text-accent">{program.price}</span>
                    <Button href={coachConfig.consultationUrl} variant="secondary" className="w-full">
                      {program.cta}
                    </Button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
