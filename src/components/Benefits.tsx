"use client";

import { useLanguage } from "@/context/LanguageContext";
import Reveal from "@/components/Reveal";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

const icons = [
  // target
  <path key="target" d="M12 2a10 10 0 100 20 10 10 0 000-20zm0 4a6 6 0 100 12 6 6 0 000-12zm0 4a2 2 0 100 4 2 2 0 000-4z" />,
  // book/science
  <path key="book" d="M4 4a2 2 0 012-2h9.5A2.5 2.5 0 0118 4.5V21l-3-1.5L12 21l-3-1.5L6 21l-2-1V4zm2 2v11.38l1-.5 1 .5 3-1.5 3 1.5 1-.5V5H6z" />,
  // apple/nutrition
  <path key="apple" d="M12.5 6.5c.4-1.2 1.6-2 2.9-2 .3 0 .6.4.5.7-.2 1-1 1.9-2 2.2 2.4.6 4.1 3 4.1 5.9 0 3.7-2.6 8.7-5.5 8.7-1 0-1.5-.5-2.5-.5s-1.6.5-2.5.5C4.6 22 2 17.2 2 13.3c0-3.4 2.2-5.8 4.8-5.8 1.2 0 2.1.6 2.9.6.6 0 1.7-.7 2.8-.6z" />,
  // chart/tracking
  <path key="chart" d="M3 21V3h2v16h16v2H3zm4-6l4-5 3 3 6-7 1.5 1.3-7.4 8.6-3-3-3 3.6z" />,
  // hand/support
  <path key="hand" d="M12 2l1.5 3.5L17 7l-3.5 1.5L12 12l-1.5-3.5L7 7l3.5-1.5zM4 14l1 2.5L7.5 17 5 18l-1 2.5L3 18 .5 17 3 16.5z" />,
  // chat/message
  <path key="chat" d="M4 4h16a1 1 0 011 1v11a1 1 0 01-1 1H9l-5 4v-4H4a1 1 0 01-1-1V5a1 1 0 011-1z" />,
];

export default function Benefits() {
  const { t } = useLanguage();

  return (
    <section className="bg-background-alt py-16 sm:py-24 lg:py-28">
      <Container className="flex flex-col gap-12">
        <SectionHeading label={t.benefits.label} title={t.benefits.title} />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.benefits.items.map((item, i) => (
            <Reveal key={item.title} delay={i * 80}>
              <div className="flex h-full flex-col gap-4 rounded-2xl border border-border-subtle bg-surface p-6 transition-transform duration-300 hover:-translate-y-1">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/15 text-accent">
                  <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                    {icons[i % icons.length]}
                  </svg>
                </div>
                <h3 className="font-display text-lg font-bold">{item.title}</h3>
                <p className="text-sm leading-relaxed text-foreground-muted">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
