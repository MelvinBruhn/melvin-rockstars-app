/**
 * Visual workflow data: each step has a type + icon + (optional) pain marker.
 * Steps render as circle nodes in a horizontal flow.
 */

import type { ComponentType, SVGProps } from "react";
import { Icon } from "@/components/Icons";

export type StepType = "automated" | "human" | "decision" | "external";

export type VisualStep = {
  id: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  type: StepType;
  /** Translation keys (resolved at render time) */
  labelKey: string;
  noteKey?: string;
  painKey?: string;
  /** Color override for redesigned-only highlights */
  highlight?: boolean;
};

/* CURRENT — 8 steps */
export const CURRENT_STEPS: VisualStep[] = [
  { id: "submit",   icon: Icon.Box,    type: "external",  labelKey: "cur1", noteKey: "cur1Note" },
  { id: "validate", icon: Icon.Check,  type: "automated", labelKey: "cur2", noteKey: "cur2Note" },
  { id: "queue",    icon: Icon.Filter, type: "automated", labelKey: "cur3", painKey: "cur3Pain" },
  { id: "review",   icon: Icon.User,   type: "human",     labelKey: "cur4", painKey: "cur4Pain" },
  { id: "decide",   icon: Icon.Branch, type: "decision",  labelKey: "cur5", painKey: "cur5Pain" },
  { id: "notify",   icon: Icon.Bell,   type: "automated", labelKey: "cur6" },
  { id: "rework",   icon: Icon.Repeat, type: "external",  labelKey: "cur7", painKey: "cur7Pain" },
  { id: "monitor",  icon: Icon.Eye,    type: "human",     labelKey: "cur8", painKey: "cur8Pain" },
];

/* REDESIGNED — 9 steps */
export const REDESIGNED_STEPS: VisualStep[] = [
  { id: "submit",         icon: Icon.Box,       type: "external",  labelKey: "rd1" },
  { id: "intake",         icon: Icon.Filter,    type: "automated", labelKey: "rd2", noteKey: "rd2Note", highlight: true },
  { id: "triage",         icon: Icon.Sparkles,  type: "automated", labelKey: "rd3", noteKey: "rd3Note", highlight: true },
  { id: "validate-agent", icon: Icon.Shield,    type: "automated", labelKey: "rd4", noteKey: "rd4Note", highlight: true },
  { id: "content-agent",  icon: Icon.Sparkles,  type: "automated", labelKey: "rd5", noteKey: "rd5Note", highlight: true },
  { id: "human",          icon: Icon.User,      type: "human",     labelKey: "rd6", noteKey: "rd6Note" },
  { id: "feedback",       icon: Icon.Bell,      type: "automated", labelKey: "rd7", noteKey: "rd7Note", highlight: true },
  { id: "monitor-agent",  icon: Icon.Eye,       type: "automated", labelKey: "rd8", noteKey: "rd8Note", highlight: true },
  { id: "loop",           icon: Icon.Repeat,    type: "automated", labelKey: "rd9", noteKey: "rd9Note", highlight: true },
];
