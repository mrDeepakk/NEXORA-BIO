import { Section } from "../../components/layout/Section";
import { SectionHeading } from "../../components/ui/SectionHeading";
import { Reveal } from "../../components/ui/Reveal";
import { CapabilityItem } from "./CapabilityItem";
import { CAPABILITIES } from "../../data/capabilities";

export function Capabilities() {
  return (
    <Section
      id="capabilities"
      ariaLabel="Capabilities"
      className="border-t border-white/[0.06]"
      containerClassName="flex flex-col gap-16"
    >
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          eyebrow="Capabilities"
          title={["What we build."]}
          className="max-w-2xl"
        />
        <Reveal delay={0.2} className="max-w-sm">
          <p className="text-[15px] leading-relaxed text-steel">
            Six integrated capabilities that take a biological question from raw
            complexity to engineered reality.
          </p>
        </Reveal>
      </div>

      <div>
        {CAPABILITIES.map((capability, i) => (
          <Reveal key={capability.index} delay={i * 0.06} amount={0.1}>
            <CapabilityItem capability={capability} />
          </Reveal>
        ))}
        <div className="border-t border-white/[0.08]" />
      </div>
    </Section>
  );
}