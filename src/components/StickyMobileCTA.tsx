"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { coachConfig } from "@/config/coach";

export default function StickyMobileCTA() {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-border-subtle bg-background/95 p-3 backdrop-blur-md transition-transform duration-300 lg:hidden ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
    >
      <a
        href={coachConfig.consultationUrl}
        className="flex min-h-[48px] w-full items-center justify-center rounded-full bg-accent text-sm font-semibold text-white shadow-[0_8px_24px_-8px_rgba(255,90,31,0.6)] transition-colors hover:bg-accent-light"
      >
        {t.stickyCta}
      </a>
    </div>
  );
}
