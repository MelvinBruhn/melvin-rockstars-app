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
      {/* Decorative bol-style circles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[28rem] h-[28rem] rounded-full bg-bol-yellow/30 blur-3xl" />
        <div className="absolute top-1/3 -right-32 w-[26rem] h-[26rem] rounded-full bg-bol-blue/15 blur-3xl" />

        <svg
          className="absolute -right-20 top-12 w-72 h-72 text-bol-blue/10"
          viewBox="0 0 200 200"
          aria-hidden
        >
          <circle cx="100" cy="100" r="80" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="6 8" />
          <circle cx="100" cy="100" r="50" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      </div>

      <div className="relative mx-auto max-w-7xl px-6 pt-12 pb-20 md:pt-20 md:pb-28 grid lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-16 items-center">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-bol-blue bg-bol-blue-tint px-3 py-1.5 rounded-full mb-7">
            <span className="w-1.5 h-1.5 rounded-full bg-bol-blue" />
            {t.heroBadge}
          </div>

          <h1 className="text-[2.5rem] md:text-6xl xl:text-7xl font-bold tracking-tight leading-[1.02] balance">
            {t.heroTitleLine1}{" "}
            <span className="relative inline-block">
              <span className="relative z-10">{t.heroTitleHighlight}</span>
              <svg
                aria-hidden
                className="absolute left-0 right-0 -bottom-2 w-full h-3 text-bol-yellow"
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
              href="#workflow"
              className="inline-flex items-center gap-2 bg-bol-yellow text-bol-blue px-6 py-3.5 rounded-full font-bold hover:bg-bol-yellow-soft transition-colors"
            >
              {t.heroCtaPrimary}
              <Icon.Arrow className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-bol-blue text-white px-6 py-3.5 rounded-full font-bold hover:bg-bol-blue-soft transition-colors"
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
      {/* Outer dotted circle */}
      <svg
        aria-hidden
        className="absolute -inset-8 w-[calc(100%+4rem)] h-[calc(100%+4rem)] text-bol-blue/30"
        viewBox="0 0 200 200"
      >
        <circle cx="100" cy="100" r="98" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 8" />
      </svg>

      {/* Yellow circle behind */}
      <div className="absolute -top-6 -right-6 w-32 h-32 rounded-full bg-bol-yellow" />
      {/* Blue circle bottom-left */}
      <div className="absolute -bottom-4 -left-6 w-24 h-24 rounded-full bg-bol-blue" />

      {/* Photo in big circle (bol = round) */}
      <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-[6px] border-background shadow-[0_20px_60px_-20px_rgba(0,0,164,0.35)]">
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
        className="group absolute -bottom-3 left-1/2 -translate-x-1/2 bg-background border-2 border-bol-blue rounded-full px-4 py-2 shadow-lg flex items-center gap-2 whitespace-nowrap hover:bg-bol-blue hover:text-white transition-colors"
      >
        <span className="inline-flex w-2 h-2 rounded-full bg-bol-mint" />
        <span className="text-xs font-bold text-bol-blue group-hover:text-white transition-colors">
          {t.heroAvailable}
        </span>
      </a>

      {/* Location badge — same city as bol HQ */}
      <div className="absolute -bottom-14 left-1/2 -translate-x-1/2 bg-bol-yellow text-bol-blue rounded-full px-3.5 py-1.5 shadow-md flex items-center gap-1.5 whitespace-nowrap">
        <Icon.Pin className="w-3.5 h-3.5" />
        <span className="text-xs font-bold">{t.heroLocation}</span>
      </div>
    </div>
  );
}
