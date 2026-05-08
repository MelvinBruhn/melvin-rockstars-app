"use client";

import { useEffect, useState } from "react";
import { useT } from "./LocaleProvider";
import type { Locale } from "@/lib/i18n";

export function Nav() {
  const { t, locale, setLocale } = useT();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const sections = [
    { id: "case", label: t.navCaseStudy },
    { id: "first-30-days", label: t.navFirstMonth },
    { id: "track-record", label: t.navTrack },
    { id: "contact", label: t.navContact },
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-colors ${
        scrolled
          ? "bg-background/85 backdrop-blur-xl border-b border-border"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-2.5" aria-label="Home">
          <LogoMark />
          <span className="hidden sm:inline text-sm font-medium tracking-tight text-muted-foreground">
            {t.navForBol}
          </span>
        </a>

        <ul className="hidden lg:flex items-center gap-1">
          {sections.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                className="text-sm text-muted-foreground hover:text-rs-black transition-colors px-3 py-2 rounded-full hover:bg-rs-yellow-tint"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <LangToggle current={locale} onChange={setLocale} />
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-2 text-sm bg-rs-black text-white px-4 py-2 rounded-full font-semibold hover:bg-rs-black-soft transition-colors"
          >
            {t.navContact}
          </a>
        </div>
      </nav>
    </header>
  );
}

function LogoMark() {
  return (
    <svg
      viewBox="0 0 102 40"
      width="102"
      height="40"
      aria-hidden
    >
      <rect x="1" y="1" width="100" height="38" rx="9" fill="var(--rs-yellow)" />
      <text
        x="10"
        y="29"
        fill="var(--rs-black)"
        fontFamily="var(--font-geist-sans), system-ui, sans-serif"
        fontWeight="900"
        fontSize="22"
        letterSpacing="-0.6"
      >
        Melvin
      </text>
      {/* Five-point star — small black mark in the corner */}
      <path
        d="M91 13l1.7 4.5 4.8.2-3.8 3 1.4 4.6-4.1-2.6-4.1 2.6 1.4-4.6-3.8-3 4.8-.2z"
        fill="var(--rs-black)"
      />
    </svg>
  );
}

function LangToggle({
  current,
  onChange,
}: {
  current: Locale;
  onChange: (l: Locale) => void;
}) {
  return (
    <div
      role="group"
      aria-label="Language"
      className="relative inline-flex items-center bg-muted rounded-full p-0.5 text-xs font-bold"
    >
      <span
        aria-hidden
        className={`absolute top-0.5 bottom-0.5 w-9 rounded-full bg-rs-black ${
          current === "nl" ? "translate-x-0" : "translate-x-9"
        }`}
      />
      <button
        type="button"
        onClick={() => onChange("nl")}
        aria-pressed={current === "nl"}
        className={`relative w-9 h-7 flex items-center justify-center transition-colors ${
          current === "nl" ? "text-white" : "text-muted-foreground"
        }`}
      >
        NL
      </button>
      <button
        type="button"
        onClick={() => onChange("en")}
        aria-pressed={current === "en"}
        className={`relative w-9 h-7 flex items-center justify-center transition-colors ${
          current === "en" ? "text-white" : "text-muted-foreground"
        }`}
      >
        EN
      </button>
    </div>
  );
}
