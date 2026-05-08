import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { WorkflowCaseStudy } from "@/components/WorkflowCaseStudy";
import { FirstMonthPlan } from "@/components/FirstMonthPlan";
import { TrackRecord } from "@/components/TrackRecord";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <main className="flex-1">
      <Nav />
      <Hero />
      <WorkflowCaseStudy />
      <FirstMonthPlan />
      <TrackRecord />
      <Contact />
    </main>
  );
}
