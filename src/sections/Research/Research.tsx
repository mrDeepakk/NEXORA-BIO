import { Section } from "../../components/layout/Section";
import { SectionHeading } from "../../components/ui/SectionHeading";
import { Reveal } from "../../components/ui/Reveal";
import { ResearchTimeline } from "./ResearchTimeline";

export function Research() {
  return (
    <Section
      id="research"
      ariaLabel="Research pipeline"
      className="border-t border-white/[0.06]"
      containerClassName="flex flex-col gap-20"
    >
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          eyebrow="Pipeline"
          title={["From hypothesis", "to impact."]}
          className="max-w-2xl"
        />
        <Reveal delay={0.2} className="max-w-sm">
          <p className="text-[15px] leading-relaxed text-steel">
            A disciplined path from unstructured biological questions to validated,
            scalable systems — with clear checkpoints at every stage.
          </p>
        </Reveal>
      </div>

      <Reveal>
        <ResearchTimeline />
      </Reveal>
    </Section>
  );
}