"use client";

import { Icon } from "./Icons";
import { useT } from "./LocaleProvider";

export function FirstMonthPlan() {
  const { t } = useT();

  return (
    <section
      id="first-30-days"
      className="border-b border-border py-16 md:py-20 bg-surface"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-10 items-start">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-bol-blue bg-bol-blue-tint px-3 py-1 rounded-full">
              <Icon.Target className="w-3 h-3" />
              {t.firstMonthEyebrow}
            </span>
            <h2 className="mt-3 text-3xl md:text-5xl font-bold tracking-tight balance leading-[1.05]">
              {t.firstMonthTitle}
            </h2>
            <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
              {t.firstMonthIntro}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {t.firstMonthWeeks.map((week, index) => (
              <article
                key={week.label}
                className="rounded-3xl bg-background border border-border p-5 md:p-6"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-10 h-10 rounded-full bg-bol-blue text-bol-yellow flex items-center justify-center font-extrabold">
                    {index + 1}
                  </span>
                  <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    {week.label}
                  </p>
                </div>
                <h3 className="text-lg font-bold tracking-tight">{week.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {week.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
