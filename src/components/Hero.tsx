"use client";

import Image from "next/image";
import { useT } from "./LocaleProvider";
import { Icon } from "./Icons";

export function Hero() {
  const { t } = useT();
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-border bg-background"
    >
      {/* Stage glow + giant star — Team Rockstars edge without leaning on the brand mark */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[28rem] h-[28rem] rounded-full bg-rs-yellow/40 blur-3xl" />
        <div className="absolute top-1/3 -right-32 w-[26rem] h-[26rem] rounded-full bg-rs-yellow/20 blur-3xl" />

        <svg
          aria-hidden
          className="absolute -right-12 top-10 w-72 h-72 text-rs-yellow/25"
          viewBox="0 0 100 100"
        >
          <path
            d="M50 6l11.2 30 31.8 1.4-25 19.6L77.4 88 50 70 22.6 88 31 57l-25-19.6 31.8-1.4z"
            fill="currentColor"
          />
        </svg>

        <svg
          aria-hidden
          className="absolute -left-10 bottom-6 w-44 h-44 text-rs-black/8"
          viewBox="0 0 100 100"
        >
          <path
            d="M50 6l11.2 30 31.8 1.4-25 19.6L77.4 88 50 70 22.6 88 31 57l-25-19.6 31.8-1.4z"
            fill="currentColor"
          />
        </svg>
      </div>

      <div className="relative mx-auto max-w-7xl px-6 pt-12 pb-20 md:pt-20 md:pb-28 grid lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-16 items-center">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rs-black bg-rs-yellow px-3 py-1.5 rounded-full mb-7">
            <span className="w-1.5 h-1.5 rounded-full bg-rs-black" />
            {t.heroBadge}
          </div>

          <h1 className="text-[2.5rem] md:text-6xl xl:text-7xl font-bold tracking-tight leading-[1.02] balance">
            {t.heroTitleLine1}{" "}
            <span className="relative inline-block">
              <span className="relative z-10">{t.heroTitleHighlight}</span>
              <svg
                aria-hidden
                className="absolute left-0 right-0 -bottom-2 w-full h-3 text-rs-yellow"
                viewBox="0 0 200 12"
                preserveAspectRatio="none"
              >
                <path d="M2 8 Q 50 2, 100 6 T 198 5" stroke="currentColor" strokeWidth="6" fill="none" strokeLinecap="round" />
              </svg>
            </span>{" "}
            {t.heroTitleLine2}
          </h1>

          <div className="mt-6 max-w-xl space-y-4 text-lg md:text-xl text-muted-foreground leading-relaxed">
            {t.heroLead.split("\n\n").map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#case"
              className="inline-flex items-center gap-2 bg-rs-yellow text-rs-black px-6 py-3.5 rounded-full font-bold hover:bg-rs-yellow-soft transition-colors"
            >
              {t.heroCtaPrimary}
              <Icon.Arrow className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-rs-black text-white px-6 py-3.5 rounded-full font-bold hover:bg-rs-black-soft transition-colors"
            >
              <Icon.Mail className="w-4 h-4" />
              {t.heroCtaSecondary}
            </a>
          </div>
        </div>

        <div className="relative justify-self-center lg:justify-self-end">
          <PhotoCard />
        </div>
      </div>
    </section>
  );
}

function PhotoCard() {
  const { t } = useT();
  return (
    <div className="relative">
      {/* Outer dotted ring */}
      <svg
        aria-hidden
        className="absolute -inset-8 w-[calc(100%+4rem)] h-[calc(100%+4rem)] text-rs-black/25"
        viewBox="0 0 200 200"
      >
        <circle cx="100" cy="100" r="98" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 8" />
      </svg>

      {/* Yellow star decoration top-right */}
      <svg
        aria-hidden
        className="absolute -top-8 -right-6 w-24 h-24 text-rs-yellow drop-shadow-[0_4px_12px_rgba(255,224,0,0.45)]"
        viewBox="0 0 100 100"
      >
        <path
          d="M50 6l11.2 30 31.8 1.4-25 19.6L77.4 88 50 70 22.6 88 31 57l-25-19.6 31.8-1.4z"
          fill="currentColor"
        />
      </svg>
      {/* Black square accent bottom-left — a sharper edge under the round portrait */}
      <div className="absolute -bottom-3 -left-6 w-20 h-20 rounded-2xl bg-rs-black rotate-6" />

      {/* Photo (stays round — portraits work best in a circle) */}
      <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-[6px] border-background shadow-[0_20px_60px_-20px_rgba(10,10,10,0.45)]">
        <Image
          src="/melvin.jpg"
          alt="Melvin Bruhn"
          fill
          className="object-cover scale-110"
          priority
          sizes="(min-width: 768px) 320px, 256px"
        />
      </div>

      {/* Available badge — mailto CTA */}
      <a
        href={`mailto:melvinbruhn@gmail.com?subject=${encodeURIComponent(t.heroAvailableSubject)}`}
        aria-label={`${t.heroAvailable} — ${t.heroAvailableSubject}`}
        className="group absolute -bottom-3 left-1/2 -translate-x-1/2 bg-background border-2 border-rs-black rounded-full px-4 py-2 shadow-lg flex items-center gap-2 whitespace-nowrap hover:bg-rs-black hover:text-white transition-colors"
      >
        <span className="inline-flex w-2 h-2 rounded-full bg-rs-mint" />
        <span className="text-xs font-bold text-rs-black group-hover:text-white transition-colors">
          {t.heroAvailable}
        </span>
      </a>

      {/* Location badge */}
      <div className="absolute -bottom-14 left-1/2 -translate-x-1/2 bg-rs-yellow text-rs-black rounded-full px-3.5 py-1.5 shadow-md flex items-center gap-1.5 whitespace-nowrap">
        <Icon.Pin className="w-3.5 h-3.5" />
        <span className="text-xs font-bold">{t.heroLocation}</span>
      </div>
    </div>
  );
}
