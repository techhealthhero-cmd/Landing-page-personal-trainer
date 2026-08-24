"use client";

import { useLanguage } from "@/context/LanguageContext";
import { coachConfig } from "@/config/coach";
import Container from "@/components/ui/Container";

export default function Footer() {
  const { t, lang } = useLanguage();
  const year = new Date().getFullYear();

  const navItems = [
    { href: "#home", label: t.nav.home },
    { href: "#about", label: t.nav.about },
    { href: "#programs", label: t.nav.programs },
    { href: "#results", label: t.nav.results },
    { href: "#testimonials", label: t.nav.testimonials },
    { href: "#faq", label: t.nav.faq },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <footer className="border-t border-border-subtle bg-background-alt pb-24 pt-14 sm:pb-14">
      <Container className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-3">
          <span className="font-display text-lg font-bold">
            {lang === "th" ? coachConfig.brandNameTh : coachConfig.brandName}
          </span>
          <p className="max-w-xs text-sm leading-relaxed text-foreground-muted">
            {t.footer.tagline}
          </p>
          <div className="flex gap-3 pt-1">
            <a
              href={coachConfig.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border-subtle text-foreground-muted transition-colors hover:border-accent hover:text-accent"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden>
                <path d="M12 2c2.7 0 3.1 0 4.2.1 1.1.1 1.8.2 2.4.5.7.3 1.2.6 1.7 1.1.5.5.9 1 1.1 1.7.3.6.4 1.3.5 2.4.1 1.1.1 1.5.1 4.2s0 3.1-.1 4.2c-.1 1.1-.2 1.8-.5 2.4-.3.7-.6 1.2-1.1 1.7-.5.5-1 .9-1.7 1.1-.6.3-1.3.4-2.4.5-1.1.1-1.5.1-4.2.1s-3.1 0-4.2-.1c-1.1-.1-1.8-.2-2.4-.5-.7-.3-1.2-.6-1.7-1.1-.5-.5-.9-1-1.1-1.7-.3-.6-.4-1.3-.5-2.4C2 15.1 2 14.7 2 12s0-3.1.1-4.2c.1-1.1.2-1.8.5-2.4.3-.7.6-1.2 1.1-1.7.5-.5 1-.9 1.7-1.1.6-.3 1.3-.4 2.4-.5C8.9 2 9.3 2 12 2zm0 1.8c-2.6 0-3 0-4 .1-1 .1-1.5.2-1.9.4-.5.2-.8.4-1.2.8-.4.4-.6.7-.8 1.2-.1.4-.3.9-.4 1.9-.1 1-.1 1.4-.1 4s0 3 .1 4c.1 1 .2 1.5.4 1.9.2.5.4.8.8 1.2.4.4.7.6 1.2.8.4.1.9.3 1.9.4 1 .1 1.4.1 4 .1s3 0 4-.1c1-.1 1.5-.2 1.9-.4.5-.2.8-.4 1.2-.8.4-.4.6-.7.8-1.2.1-.4.3-.9.4-1.9.1-1 .1-1.4.1-4s0-3-.1-4c-.1-1-.2-1.5-.4-1.9-.2-.5-.4-.8-.8-1.2-.4-.4-.7-.6-1.2-.8-.4-.1-.9-.3-1.9-.4-1-.1-1.4-.1-4-.1zm0 3.7a4.5 4.5 0 110 9 4.5 4.5 0 010-9zm0 1.8a2.7 2.7 0 100 5.4 2.7 2.7 0 000-5.4zm5.7-2a1 1 0 110 2.1 1 1 0 010-2.1z" />
              </svg>
            </a>
            <a
              href={coachConfig.line}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LINE"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border-subtle text-foreground-muted transition-colors hover:border-accent hover:text-accent"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden>
                <path d="M12 2C6.5 2 2 5.6 2 10c0 3.9 3.6 7.2 8.4 7.9.3.1.8.2.9.5.1.3.1.7 0 1l-.1.9c0 .3-.2 1.1 1 .6 1.2-.5 6.3-3.7 8.6-6.3C22.2 12.9 23 11.5 23 10c0-4.4-4.9-8-11-8z" />
              </svg>
            </a>
          </div>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-col gap-3">
          <h3 className="text-sm font-semibold text-foreground-dim">{t.footer.quickLinks}</h3>
          <ul className="flex flex-col gap-2">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-sm text-foreground-muted transition-colors hover:text-foreground"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-semibold text-foreground-dim">{t.footer.contactTitle}</h3>
          <ul className="flex flex-col gap-2 text-sm text-foreground-muted">
            <li>{coachConfig.email}</li>
            <li>{coachConfig.phone}</li>
            <li>{coachConfig.location}</li>
          </ul>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-semibold text-foreground-dim">{t.footer.legal}</h3>
          <ul className="flex flex-col gap-2">
            <li>
              <a href="#" className="text-sm text-foreground-muted transition-colors hover:text-foreground">
                {t.footer.privacy}
              </a>
            </li>
            <li>
              <a href="#" className="text-sm text-foreground-muted transition-colors hover:text-foreground">
                {t.footer.terms}
              </a>
            </li>
          </ul>
        </div>
      </Container>

      <Container className="mt-10 border-t border-border-subtle pt-6">
        <p className="text-xs text-foreground-dim">
          © {year} {lang === "th" ? coachConfig.brandNameTh : coachConfig.brandName}. {t.footer.rights}
        </p>
      </Container>
    </footer>
  );
}
