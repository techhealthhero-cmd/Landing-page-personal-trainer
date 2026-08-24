"use client";

import { useLanguage } from "@/context/LanguageContext";
import { languageLabels, type Lang } from "@/content/content";

const langs: Lang[] = ["th", "en"];

export default function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { lang, setLang } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language switcher"
      className={`inline-flex items-center rounded-full border border-border-subtle bg-surface p-1 text-sm font-semibold ${className}`}
    >
      {langs.map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          className={`min-h-[32px] rounded-full px-3 py-1 transition-colors duration-200 ${
            lang === code
              ? "bg-accent text-white"
              : "text-foreground-muted hover:text-foreground"
          }`}
        >
          {languageLabels[code]}
        </button>
      ))}
    </div>
  );
}
