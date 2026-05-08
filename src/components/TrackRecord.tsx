"use client";

import Image from "next/image";
import { useT } from "./LocaleProvider";
import { Icon } from "./Icons";

type Project = {
  name: string;
  taglineKey: keyof ReturnType<typeof useT>["t"];
  oneLineKey: keyof ReturnType<typeof useT>["t"];
  tech: string[];
  accent: "blue" | "yellow" | "green";
  badge: string;
  logo: string;
  links: { labelKey: "trackAppStore" | "trackPlayStore" | "trackWebsite"; href: string }[];
  statusKey?: "trackOffline";
};

const PROJECTS: Project[] = [
  {
    name: "Tap Early",
    taglineKey: "tapEarlyTagline",
    oneLineKey: "tapEarlyOneLine",
    tech: ["React Native", "Supabase", "Claude", "RAG", "AI memory"],
    accent: "blue",
    badge: "AI",
    logo: "/tap-early.png",
    links: [
      { labelKey: "trackWebsite", href: "https://tapearly.org" },
      { labelKey: "trackPlayStore", href: "https://play.google.com/store/apps/details?id=com.tapearly.app" },
      { labelKey: "trackAppStore", href: "https://apps.apple.com/nl/app/tap-early/id6763260925" },
    ],
  },
  {
    name: "Slentr",
    taglineKey: "slentrTagline",
    oneLineKey: "slentrOneLine",
    tech: ["React Native", "Supabase", "Mapbox", "Places API"],
    accent: "yellow",
    badge: "MAP",
    logo: "/slentr.png",
    links: [
      { labelKey: "trackWebsite", href: "https://slentr.com" },
      { labelKey: "trackAppStore", href: "https://apps.apple.com/nl/app/slentr/id6760252445" },
      { labelKey: "trackPlayStore", href: "https://play.google.com/store/apps/details?id=com.slentr.app" },
    ],
  },
  {
    name: "DealPing",
    taglineKey: "dealPingTagline",
    oneLineKey: "dealPingOneLine",
    tech: ["Next.js", "Supabase", "Scrapers", "Cron", "WhatsApp"],
    accent: "green",
    badge: "PRICE",
    logo: "/dealping.svg",
    links: [],
    statusKey: "trackOffline",
  },
];

export function TrackRecord() {
  const { t } = useT();

  return (
    <section
      id="track-record"
      className="border-b border-border py-16 md:py-20 bg-background"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rs-black bg-rs-yellow-tint px-3 py-1 rounded-full">
            <Icon.Heart className="w-3 h-3" />
            {t.trackEyebrow}
          </span>
          <h2 className="mt-3 text-3xl md:text-5xl font-bold tracking-tight balance leading-[1.05]">
            {t.trackTitle}
          </h2>
          <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
            {t.trackIntro}
          </p>
        </div>

        <div className="mt-12">
          <LayerHeading
            eyebrow={t.trackNowEyebrow}
            title={t.trackNowTitle}
            tone="blue"
          />

          <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {t.trackNowRoles.map((role, idx) => (
              <NowRoleCard
                key={role.title}
                role={role}
                accent={idx % 2 === 0 ? "yellow" : "blue"}
              />
            ))}
          </div>
        </div>

        <div className="mt-14">
          <LayerHeading
            eyebrow={t.trackBuiltEyebrow}
            title={t.trackBuiltTitle}
            subtitle={t.trackBuiltSubtitle}
            tone="yellow"
          />

          <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROJECTS.map((p) => (
              <ProjectCard key={p.name} project={p} />
            ))}
          </div>
        </div>

        <div className="mt-14">
          <LayerHeading
            eyebrow={t.trackEarlierEyebrow}
            title={t.trackEarlierTitle}
            tone="muted"
          />

          <ol className="mt-8 relative border-l-2 border-border ml-3 space-y-6">
            {t.trackEarlierRoles.map((role) => (
              <EarlierRoleItem key={`${role.org}-${role.title}`} role={role} />
            ))}
          </ol>
        </div>

        <div className="mt-12 flex justify-center">
          <a
            href="https://www.linkedin.com/in/melvinbruhn/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-rs-black text-white px-6 py-3 rounded-full font-bold hover:bg-rs-black-soft transition-colors"
          >
            <Icon.Linkedin className="w-4 h-4" />
            {t.trackLinkedinCta}
            <Icon.Arrow className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
 * Sub-components
 * ========================================================= */

function LayerHeading({
  eyebrow,
  title,
  subtitle,
  tone,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  tone: "blue" | "yellow" | "muted";
}) {
  const dot =
    tone === "blue"
      ? "bg-rs-black"
      : tone === "yellow"
      ? "bg-rs-yellow"
      : "bg-muted-foreground/40";
  const eyebrowColor =
    tone === "muted" ? "text-muted-foreground" : "text-rs-black";

  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-3">
        <span className={`w-2.5 h-2.5 rounded-full ${dot}`} />
        <span
          className={`text-xs font-bold uppercase tracking-wider ${eyebrowColor}`}
        >
          {eyebrow}
        </span>
      </div>
      <h3 className="mt-3 text-2xl md:text-3xl font-bold tracking-tight balance leading-tight">
        {title}
      </h3>
      {subtitle ? (
        <p className="mt-2 text-muted-foreground leading-relaxed">{subtitle}</p>
      ) : null}
    </div>
  );
}

function NowRoleCard({
  role,
  accent,
}: {
  role: { title: string; period: string; body: string };
  accent: "blue" | "yellow";
}) {
  const accentBg = accent === "blue" ? "bg-rs-black" : "bg-rs-yellow";
  const tintBg = accent === "blue" ? "bg-rs-yellow-tint" : "bg-rs-yellow-tint";

  return (
    <article className="rounded-3xl border border-border bg-background overflow-hidden hover:border-rs-black/30 transition-colors">
      <div className={`${tintBg} p-6 md:p-7 relative overflow-hidden`}>
        <div
          aria-hidden
          className={`absolute -right-8 -bottom-8 w-28 h-28 rounded-full ${accentBg} opacity-15`}
        />
        <div className="relative flex items-start gap-4">
          <span
            className="flex-none h-14 w-14 rounded-2xl bg-white flex items-center justify-center p-2.5 ring-1 ring-border shadow-sm"
          >
            <Image
              src="/talpa.svg"
              alt="Talpa Network"
              width={40}
              height={16}
              className="w-full h-auto"
            />
          </span>
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              Talpa Network
            </p>
            <h4 className="text-xl md:text-2xl font-bold tracking-tight leading-tight">
              {role.title}
            </h4>
            <p className="text-sm text-muted-foreground mt-0.5">
              {role.period}
            </p>
          </div>
        </div>
      </div>

      <div className="p-6 md:p-7">
        <p className="text-foreground/90 leading-relaxed">{role.body}</p>
      </div>
    </article>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const { t } = useT();
  const tx = (k: keyof typeof t) => t[k] as string;

  const accentMap = {
    blue: {
      bg: "bg-rs-black",
      text: "text-rs-yellow",
      tintBg: "bg-rs-yellow-tint",
      ring: "ring-rs-black/20",
    },
    yellow: {
      bg: "bg-rs-yellow",
      text: "text-rs-black",
      tintBg: "bg-rs-yellow-tint",
      ring: "ring-rs-yellow/40",
    },
    green: {
      bg: "bg-emerald-500",
      text: "text-white",
      tintBg: "bg-emerald-50",
      ring: "ring-emerald-500/20",
    },
  } as const;
  const c = accentMap[project.accent];

  return (
    <article className="group relative rounded-3xl border border-border bg-background overflow-hidden hover:border-rs-black/30 transition-all hover:shadow-[0_20px_50px_-25px_rgba(0,0,164,0.25)]">
      {/* Header — colored block with real app icon */}
      <div className={`relative ${c.tintBg} p-6 md:p-7 overflow-hidden`}>
        <div
          aria-hidden
          className={`absolute -right-10 -bottom-10 w-36 h-36 rounded-full ${c.bg} opacity-10`}
        />
        <div
          aria-hidden
          className={`absolute -right-3 -bottom-3 w-20 h-20 rounded-full ${c.bg} opacity-20`}
        />
        <div className="relative flex items-center gap-4">
          {/* Real app icon, squircle/rounded-square (iOS app icon style) */}
          <div
            className={`relative w-16 h-16 rounded-2xl overflow-hidden ring-4 ${c.ring} bg-white shadow-sm flex-none`}
          >
            {project.name === "DealPing" ? (
              <div className="flex h-full w-full items-center justify-center bg-slate-800">
                <span className="text-lg font-black tracking-tight text-emerald-400">
                  DP
                </span>
              </div>
            ) : (
              <Image
                src={project.logo}
                alt={`${project.name} app icon`}
                fill
                sizes="64px"
                className="object-cover"
              />
            )}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-2xl md:text-3xl font-bold tracking-tight">
                {project.name}
              </h3>
              <span
                className={`text-[10px] font-extrabold tracking-wider px-2 py-0.5 rounded-full ${c.bg} ${c.text}`}
              >
                {project.badge}
              </span>
            </div>
            <p className="text-sm text-muted-foreground mt-0.5">
              {tx(project.taglineKey)}
            </p>
          </div>
        </div>

        {(project.statusKey || project.links.length > 0) && (
          <div className="relative mt-4 flex flex-wrap gap-2">
            {project.statusKey && (
              <span className="text-xs font-bold rounded-full bg-background/80 text-muted-foreground border border-border px-3 py-1.5">
                {tx(project.statusKey)}
              </span>
            )}
            {project.links.map((link) => (
              <a
                key={link.labelKey}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-bold rounded-full bg-background text-rs-black border border-border px-3 py-1.5 hover:border-rs-black transition-colors"
              >
                {tx(link.labelKey)}
              </a>
            ))}
          </div>
        )}
        {project.name === "DealPing" && (
          <p className="relative mt-2 text-xs text-muted-foreground leading-relaxed max-w-md">
            {t.dealPingOfflineReason}
          </p>
        )}
      </div>

      {/* Body */}
      <div className="p-6 md:p-7">
        <p className="text-foreground/90 leading-relaxed">{tx(project.oneLineKey)}</p>
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.tech.map((item) => (
            <span
              key={item}
              className="rounded-full border border-border bg-muted/40 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-foreground/65"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

function EarlierRoleItem({
  role,
}: {
  role: { org: string; title: string; period: string; body: string };
}) {
  return (
    <li className="relative pl-8">
      {/* Timeline dot */}
      <span
        aria-hidden
        className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-rs-yellow ring-4 ring-background border border-border"
      />
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h4 className="text-base md:text-lg font-bold text-foreground">
          {role.title}
        </h4>
        <span className="text-sm font-bold text-rs-black">{role.org}</span>
        <span className="text-xs text-muted-foreground">{role.period}</span>
      </div>
      <p className="mt-1.5 text-sm md:text-base text-foreground/80 leading-relaxed max-w-3xl">
        {role.body}
      </p>
    </li>
  );
}
