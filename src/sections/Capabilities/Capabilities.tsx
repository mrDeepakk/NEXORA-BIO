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
      <div className="flex flex-col gap-8">
        <div className="flex items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Capabilities"
            title={["What we build."]}
            className="max-w-2xl"
          />
          <span className="mono hidden pb-1 font-sans text-xs tracking-[0.2em] text-fog lg:block">
            06 / ONE SYSTEM
          </span>
        </div>
        <p className="max-w-xl text-[15px] leading-relaxed text-steel">
          Six integrated capabilities that take a biological question from raw
          complexity to engineered reality.
        </p>
        <div aria-hidden="true" className="h-px w-full bg-white/[0.08]" />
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