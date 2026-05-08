"use client";

import { useT } from "./LocaleProvider";
import { Icon } from "./Icons";

export function Contact() {
  const { t } = useT();
  return (
    <section
      id="contact"
      className="py-20 md:py-28 relative overflow-hidden bg-rs-black text-white"
    >
      {/* Stage glow + star motif — Rockstars edge */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-rs-yellow/25 blur-3xl" />
        <div className="absolute -bottom-32 -left-20 w-[28rem] h-[28rem] rounded-full bg-rs-yellow/10 blur-3xl" />

        <svg
          aria-hidden
          className="absolute top-10 right-10 w-44 h-44 text-rs-yellow/35"
          viewBox="0 0 100 100"
        >
          <path
            d="M50 6l11.2 30 31.8 1.4-25 19.6L77.4 88 50 70 22.6 88 31 57l-25-19.6 31.8-1.4z"
            fill="currentColor"
          />
        </svg>
        <svg
          aria-hidden
          className="absolute bottom-10 left-10 w-24 h-24 text-rs-yellow/15"
          viewBox="0 0 100 100"
        >
          <path
            d="M50 6l11.2 30 31.8 1.4-25 19.6L77.4 88 50 70 22.6 88 31 57l-25-19.6 31.8-1.4z"
            fill="currentColor"
          />
        </svg>
      </div>

      <div className="relative mx-auto max-w-5xl px-6">
        <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rs-black bg-rs-yellow px-3 py-1 rounded-full">
          <Icon.Arrow className="w-3 h-3" />
          {t.contactEyebrow}
        </span>
        <h2 className="mt-4 text-3xl md:text-5xl xl:text-6xl font-bold tracking-tight balance leading-[1.05]">
          {t.contactTitle}
        </h2>
        <div className="mt-9 flex flex-wrap gap-3">
          <a
            href={`mailto:melvinbruhn@gmail.com?subject=${encodeURIComponent(t.contactEmailSubject)}`}
            className="inline-flex items-center gap-2.5 bg-rs-yellow text-rs-black px-6 py-4 rounded-full font-bold hover:bg-rs-yellow-soft transition-colors"
          >
            <Icon.Mail className="w-5 h-5" />
            {t.contactCta}
            <Icon.Arrow className="w-4 h-4" />
          </a>
          <a
            href="tel:+31648073048"
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur text-white px-6 py-4 rounded-full font-bold border-2 border-white/20 hover:bg-white/20 transition-colors"
          >
            <Icon.Phone className="w-4 h-4" />
            {t.contactSecondary}
          </a>
        </div>

        <div className="mt-16 text-xs text-white/45 font-mono">
          Melvin Bruhn · Utrecht · {new Date().getFullYear()}
        </div>
      </div>
    </section>
  );
}
