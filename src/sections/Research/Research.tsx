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
      <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
        <SectionHeading
          eyebrow="Pipeline"
          title={["From hypothesis", "to impact."]}
          className="lg:col-span-8"
        />
        <p className="border-l border-white/10 pl-6 text-[15px] leading-relaxed text-steel lg:col-span-4">
          A disciplined path from unstructured biological questions to validated,
          scalable systems — with clear checkpoints at every stage.
        </p>
      </div>

      <Reveal>
        <ResearchTimeline />
      </Reveal>
    </Section>
  );
}