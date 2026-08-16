import { Section } from "../../components/layout/Section";
import { SectionHeading } from "../../components/ui/SectionHeading";
import { Reveal } from "../../components/ui/Reveal";
import { ResearchModule } from "./ResearchModule";
import { RESEARCH_AREAS } from "../../data/research";

export function Technology() {
  return (
    <Section
      id="technology"
      ariaLabel="Technology"
      containerClassName="flex flex-col gap-16"
    >
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          eyebrow="Research"
          title={["Technology that", "understands biology."]}
          className="max-w-2xl"
        />
        <Reveal delay={0.2} className="max-w-sm">
          <p className="text-[15px] leading-relaxed text-steel">
            Four disciplines, one operating system. Each area works at the boundary
            where computation meets living systems.
          </p>
        </Reveal>
      </div>

      <div className="grid gap-px overflow-hidden border border-white/[0.08] bg-white/[0.06] md:grid-cols-2">
        {RESEARCH_AREAS.map((area, i) => (
          <Reveal key={area.index} delay={(i % 2) * 0.12} className="h-full bg-ink">
            <ResearchModule area={area} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}