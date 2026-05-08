/**
 * Visual funnel data for the AI use-case funnel case study.
 * Each step has a type + icon + (optional) pain marker.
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
  /** Color override for focused-only highlights */
  highlight?: boolean;
};

/* SCATTERED — what the client looks like today (7 steps) */
export const SCATTERED_STEPS: VisualStep[] = [
  { id: "strategy", icon: Icon.Bell,   type: "external",  labelKey: "cur1", noteKey: "cur1Note" },
  { id: "teams",    icon: Icon.User,   type: "human",     labelKey: "cur2", painKey: "cur2Pain" },
  { id: "tools",    icon: Icon.Cpu,    type: "automated", labelKey: "cur3", painKey: "cur3Pain" },
  { id: "stuck",    icon: Icon.Repeat, type: "human",     labelKey: "cur4", painKey: "cur4Pain" },
  { id: "noprio",   icon: Icon.Branch, type: "decision",  labelKey: "cur5", painKey: "cur5Pain" },
  { id: "lateck",   icon: Icon.Shield, type: "automated", labelKey: "cur6", painKey: "cur6Pain" },
  { id: "adoption", icon: Icon.Eye,    type: "external",  labelKey: "cur7", painKey: "cur7Pain" },
];

/* FOCUSED — my approach (8 steps) */
export const FOCUSED_STEPS: VisualStep[] = [
  { id: "listen",     icon: Icon.Eye,      type: "human",     labelKey: "rd1", noteKey: "rd1Note" },
  { id: "inventory",  icon: Icon.Filter,   type: "automated", labelKey: "rd2", noteKey: "rd2Note", highlight: true },
  { id: "workshop",   icon: Icon.User,     type: "human",     labelKey: "rd3", noteKey: "rd3Note" },
  { id: "shortlist",  icon: Icon.Target,   type: "decision",  labelKey: "rd4", noteKey: "rd4Note", highlight: true },
  { id: "buildbuy",   icon: Icon.Branch,   type: "decision",  labelKey: "rd5", noteKey: "rd5Note", highlight: true },
  { id: "poc",        icon: Icon.Sparkles, type: "automated", labelKey: "rd6", noteKey: "rd6Note", highlight: true },
  { id: "governance", icon: Icon.Shield,   type: "automated", labelKey: "rd7", noteKey: "rd7Note", highlight: true },
  { id: "adoption",   icon: Icon.Heart,    type: "human",     labelKey: "rd8", noteKey: "rd8Note" },
];
