"use client";

import { useState } from "react";
import { useT } from "./LocaleProvider";
import { Icon } from "./Icons";
import {
  CURRENT_STEPS,
  REDESIGNED_STEPS,
  type StepType,
  type VisualStep,
} from "@/lib/workflow-visual";

type View = "current" | "redesigned";

const STEP_COLOR: Record<StepType, { bg: string; ring: string; text: string; chip: string; chipText: string }> = {
  automated: {
    bg: "bg-bol-blue",
    ring: "ring-bol-blue/20",
    text: "text-white",
    chip: "bg-bol-blue-tint",
    chipText: "text-bol-blue",
  },
  human: {
    bg: "bg-bol-yellow",
    ring: "ring-bol-yellow/30",
    text: "text-bol-blue",
    chip: "bg-bol-yellow-tint",
    chipText: "text-bol-blue",
  },
  decision: {
    bg: "bg-foreground",
    ring: "ring-foreground/20",
    text: "text-bol-yellow",
    chip: "bg-muted",
    chipText: "text-foreground",
  },
  external: {
    bg: "bg-background",
    ring: "ring-border",
    text: "text-muted-foreground",
    chip: "bg-muted",
    chipText: "text-muted-foreground",
  },
};

export function WorkflowCaseStudy() {
  const { t } = useT();
  const [view, setView] = useState<View>("current");

  const tabs: { id: View; label: string }[] = [
    { id: "current", label: t.workflowToggleCurrent },
    { id: "redesigned", label: t.workflowToggleRedesigned },
  ];

  return (
    <section
      id="workflow"
      className="relative border-b border-border py-16 md:py-20 bg-background"
    >
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow={t.workflowEyebrow}
          title={t.workflowTitle}
          intro={t.workflowIntro}
        />

        <div className="mt-12 flex flex-wrap gap-2 md:gap-3">
          {tabs.map((tb) => {
            const active = view === tb.id;
            return (
              <button
                key={tb.id}
                onClick={() => setView(tb.id)}
                className={`group flex items-center gap-3 rounded-full px-4 py-2.5 transition-colors border ${
                  active
                    ? "bg-bol-blue text-white border-bol-blue shadow-md"
                    : "bg-background text-foreground border-border hover:border-bol-blue/50"
                }`}
              >
                <span className="text-sm font-semibold">{tb.label}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-10" key={view}>
          {view === "current" && <ViewCurrent />}
          {view === "redesigned" && <ViewRedesigned />}
        </div>

        <CompactOutcomes />
      </div>
    </section>
  );
}

/* -------------------- SHARED -------------------- */

function SectionHeader({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <div className="max-w-3xl">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-3 text-3xl md:text-5xl font-bold tracking-tight balance leading-[1.05]">
        {title}
      </h2>
      {intro && <p className="mt-5 text-lg text-muted-foreground leading-relaxed max-w-2xl">{intro}</p>}
    </div>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-bol-blue bg-bol-blue-tint px-3 py-1 rounded-full">
      <span className="w-1 h-1 rounded-full bg-bol-blue" />
      {children}
    </span>
  );
}

function Legend({ painLabel }: { painLabel?: string }) {
  const { t } = useT();
  const items: { type: StepType; label: string }[] = [
    { type: "external", label: t.workflowLegendExternal },
    { type: "automated", label: t.workflowLegendAuto },
    { type: "human", label: t.workflowLegendHuman },
    { type: "decision", label: t.workflowLegendDecision },
  ];
  return (
    <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground">
      {items.map((i) => (
        <div key={i.type} className="flex items-center gap-2">
          <span className={`w-3 h-3 rounded-full ring-2 ${STEP_COLOR[i.type].ring} ${STEP_COLOR[i.type].bg}`} />
          <span>{i.label}</span>
        </div>
      ))}
      {painLabel && (
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-bol-coral" />
          <span>{painLabel}</span>
        </div>
      )}
    </div>
  );
}

/* -------------------- VIEW: CURRENT -------------------- */

function ViewCurrent() {
  return (
    <div>
      <FlowDiagram steps={CURRENT_STEPS} variant="current" />
    </div>
  );
}

/* -------------------- VIEW: REDESIGNED -------------------- */

function ViewRedesigned() {
  const { t } = useT();
  return (
    <div>
      <div className="grid lg:grid-cols-[minmax(0,1fr)_320px] gap-8 items-start">
        <FlowDiagram steps={REDESIGNED_STEPS} variant="redesigned" />

        <aside className="space-y-4">
          <RoundCard tone="blue" icon={<Icon.Bolt className="w-4 h-4" />} title={t.workflowKeyShifts}>
            <ul className="space-y-2.5 text-sm">
              {t.shifts.map((s, i) => (
                <li key={i} className="flex items-center gap-2 leading-tight">
                  <span className="flex-1 truncate text-muted-foreground line-through">{s.from}</span>
                  <Icon.Arrow className="w-3 h-3 flex-none text-bol-blue" />
                  <span className="flex-1 font-semibold text-foreground">{s.to}</span>
                </li>
              ))}
            </ul>
          </RoundCard>

          <RoundCard tone="yellow" icon={<Icon.Heart className="w-4 h-4" />} title={t.workflowStaysHuman}>
            <p className="text-sm text-foreground/80 leading-relaxed">{t.workflowStaysHumanBody}</p>
          </RoundCard>
        </aside>
      </div>
    </div>
  );
}

/* -------------------- COMPACT OUTCOMES -------------------- */

function CompactOutcomes() {
  const { t } = useT();
  return (
    <div className="mt-10 rounded-3xl bg-background border border-border p-5 md:p-6">
      <h3 className="text-xl font-bold">{t.workflowOutcomesTitle}</h3>
      <div className="mt-5 grid md:grid-cols-3 gap-3">
        {t.realMetrics.map((m) => (
          <article key={m.name} className="rounded-2xl bg-bol-mint/10 border border-bol-mint/25 p-4">
            <p className="text-sm font-bold">{m.name}</p>
            <p className="mt-1 text-sm text-foreground/80">{m.target}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

/* -------------------- FLOW DIAGRAM -------------------- */

function FlowDiagram({
  steps,
  variant,
}: {
  steps: VisualStep[];
  variant: "current" | "redesigned";
}) {
  const { t } = useT();
  const [active, setActive] = useState<string | null>(steps[0].id);
  const activeStep = steps.find((s) => s.id === active);

  // Resolve translation key safely
  const tx = (key?: string) =>
    key ? (t as unknown as Record<string, string>)[key] : "";

  return (
    <div
      className={`rounded-3xl border p-5 md:p-7 min-w-0 max-w-full overflow-hidden ${
        variant === "current"
          ? "bg-bol-coral/5 border-bol-coral/20"
          : "bg-bol-blue-tint border-bol-blue/20"
      }`}
    >
      <div className="flex items-center justify-between gap-3 mb-5 flex-wrap">
        <div className="flex items-center gap-2.5">
          <span
            className={`w-8 h-8 rounded-full flex items-center justify-center ${
              variant === "current" ? "bg-bol-coral text-white" : "bg-bol-blue text-bol-yellow"
            }`}
          >
            {variant === "current" ? <Icon.Eye className="w-4 h-4" /> : <Icon.Sparkles className="w-4 h-4" />}
          </span>
          <h3 className="font-bold text-lg">
            {variant === "current" ? t.workflowToggleCurrent : t.workflowToggleRedesigned}
          </h3>
        </div>
        <Legend painLabel={variant === "current" ? t.workflowLegendPain : undefined} />
      </div>

      {/* Horizontal scrollable flow */}
      <div className="overflow-x-auto pb-3 -mx-2 px-2">
        <div className="flex items-start gap-1 w-max pt-2 pb-2">
          {steps.map((step, i) => (
            <div key={step.id} className="flex items-start">
              <FlowNode
                step={step}
                index={i + 1}
                active={active === step.id}
                onClick={() => setActive(step.id)}
                label={tx(step.labelKey)}
                hasPain={!!step.painKey}
              />
              {i < steps.length - 1 && <Connector />}
            </div>
          ))}
        </div>
      </div>

      {/* Detail panel for the active step */}
      {activeStep && (
        <div key={activeStep.id} className="mt-4">
          <div className="ml-4 h-4 w-px bg-border" aria-hidden />
          <div className="rounded-2xl bg-background border border-bol-blue/20 p-4 md:p-5 shadow-sm">
            <p className="mb-3 text-[10px] font-bold uppercase tracking-wider text-bol-blue">
              {t.workflowSelectedStep}
            </p>
          <div className="flex items-start gap-3">
            <span
              className={`w-8 h-8 rounded-full flex items-center justify-center flex-none ${STEP_COLOR[activeStep.type].bg} ${STEP_COLOR[activeStep.type].text}`}
            >
              <activeStep.icon className="w-4 h-4" />
            </span>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h4 className="font-bold">{tx(activeStep.labelKey)}</h4>
                <TypeChip type={activeStep.type} highlight={activeStep.highlight} />
                {activeStep.painKey && (
                  <span className="text-[10px] font-bold uppercase tracking-wider text-bol-coral bg-bol-coral/10 px-2 py-0.5 rounded-full">
                    {t.workflowLegendPain}
                  </span>
                )}
              </div>
              {activeStep.noteKey && (
                <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">
                  {tx(activeStep.noteKey)}
                </p>
              )}
              {activeStep.painKey && (
                <p className="mt-1.5 text-sm text-bol-coral leading-relaxed">
                  {tx(activeStep.painKey)}
                </p>
              )}
            </div>
          </div>
          </div>
        </div>
      )}
    </div>
  );
}

function FlowNode({
  step,
  index,
  active,
  onClick,
  label,
  hasPain,
}: {
  step: VisualStep;
  index: number;
  active: boolean;
  onClick: () => void;
  label: string;
  hasPain: boolean;
}) {
  const c = STEP_COLOR[step.type];
  const Icn = step.icon;
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center gap-2 w-24 group focus:outline-none ${
        active ? "" : "opacity-70 hover:opacity-100"
      }`}
    >
      <div className="relative">
        {hasPain && (
          <span
            aria-hidden
            className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-bol-coral z-10"
          />
        )}
        <span
          className={`relative w-11 h-11 rounded-full flex items-center justify-center ring-2 ${c.ring} ${c.bg} ${c.text} transition-all ${
            active ? "ring-bol-blue ring-offset-2 ring-offset-background" : ""
          }`}
        >
          <Icn className="w-5 h-5" />
        </span>
        <span
          className={`absolute -bottom-1 left-1/2 -translate-x-1/2 w-[18px] h-[18px] rounded-full bg-background border ${
            active ? "border-bol-blue" : "border-border"
          } flex items-center justify-center text-[9px] font-extrabold ${
            active ? "text-bol-blue" : "text-muted-foreground"
          }`}
        >
          {index}
        </span>
      </div>
      <span className={`text-xs leading-tight text-center mt-1 px-1 transition-colors ${active ? "font-bold text-foreground" : "text-muted-foreground"}`}>
        {label}
      </span>
    </button>
  );
}

function Connector() {
  return (
    <div className="flex items-center pt-6 px-0.5" aria-hidden>
      <span className="block h-px w-8 bg-border" />
    </div>
  );
}

function TypeChip({ type, highlight }: { type: StepType; highlight?: boolean }) {
  const { t } = useT();
  const labels: Record<StepType, string> = {
    automated: highlight ? t.workflowLegendAutoAI : t.workflowLegendAuto,
    human: t.workflowLegendHuman,
    decision: t.workflowLegendDecision,
    external: t.workflowLegendExternal,
  };
  const c = STEP_COLOR[type];
  return (
    <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${c.chip} ${c.chipText}`}>
      {labels[type]}
    </span>
  );
}

/* -------------------- ROUND CARD PRIMITIVE -------------------- */

function RoundCard({
  tone,
  icon,
  title,
  children,
}: {
  tone: "blue" | "yellow" | "coral";
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  const tones = {
    blue: { bg: "bg-bol-blue-tint", border: "border-bol-blue/20", chip: "bg-bol-blue text-white" },
    yellow: { bg: "bg-bol-yellow-tint", border: "border-bol-yellow/40", chip: "bg-bol-blue text-bol-yellow" },
    coral: { bg: "bg-bol-coral/5", border: "border-bol-coral/30", chip: "bg-bol-coral text-white" },
  };
  const t = tones[tone];
  return (
    <div className={`rounded-3xl border p-5 ${t.bg} ${t.border}`}>
      <div className="flex items-center gap-2.5 mb-3">
        <span className={`w-7 h-7 rounded-full flex items-center justify-center ${t.chip}`}>
          {icon}
        </span>
        <h3 className="font-bold text-sm">{title}</h3>
      </div>
      {children}
    </div>
  );
}

