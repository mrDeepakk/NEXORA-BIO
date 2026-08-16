import { useState } from "react";
import { Section } from "../../components/layout/Section";
import { SectionHeading } from "../../components/ui/SectionHeading";
import { Reveal } from "../../components/ui/Reveal";
import { MolecularNetwork } from "../../components/scientific/MolecularNetwork";
import { DataMarker } from "../../components/scientific/DataMarker";
import { ScientificGrid } from "../../components/scientific/ScientificGrid";

const PRINCIPLES = [
  {
    index: "01",
    text: "Work with biology, not against it.",
  },
  {
    index: "02",
    text: "Model before you build.",
  },
  {
    index: "03",
    text: "Precision is a discipline, not a feature.",
  },
];

export function Innovation() {
  const [readout, setReadout] = useState<string | null>(null);

  return (
    <Section id="innovation" ariaLabel="Innovation" containerClassName="grid gap-20 lg:grid-cols-12 lg:gap-10">
      <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
        <SectionHeading
          eyebrow="About NEXORA BIO"
          title={["Biology is the most", "sophisticated technology", "on Earth."]}
          description="We build technology that works with biology, not against it. By combining computational models, biological research, and precision engineering, we uncover new ways to understand and influence complex systems."
        />

        <ul className="mt-12 flex flex-col gap-4">
          {PRINCIPLES.map((principle, i) => (
            <Reveal as="li" key={principle.index} delay={i * 0.1}>
              <div className="group flex items-baseline gap-4 border-b border-white/[0.06] pb-4">
                <span className="mono font-sans text-[11px] tracking-[0.2em] text-fog transition-colors group-hover:text-lime">
                  {principle.index}
                </span>
                <span className="font-display text-lg font-medium tracking-tight text-mist transition-colors group-hover:text-lime md:text-xl">
                  {principle.text}
                </span>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>

      <div className="lg:col-span-7">
        <Reveal delay={0.1}>
          <div className="relative">
            <div className="relative aspect-square w-full max-w-[560px] overflow-hidden border border-white/10 bg-ink-2/60 md:aspect-[4/4]">
              <ScientificGrid className="absolute inset-0 opacity-70" label="MOLECULAR" />
              <MolecularNetwork
                className="absolute inset-0 cursor-crosshair"
                onHover={(label) => setReadout(label)}
              />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,rgba(5,7,11,0.55)_100%)]" />

              <DataMarker label="KINASE" value="ACTIVE" accent="teal" className="left-4 top-6" delay={0.3} />
              <DataMarker label="SIGNAL" value="0.84" accent="lime" className="right-5 top-16" delay={0.5} />
              <DataMarker label="BINDING" value="AFFINE" accent="teal" className="bottom-16 left-5" delay={0.4} />
              <DataMarker label="CONFIDENCE" value="99.1%" accent="lime" className="bottom-6 right-5" delay={0.6} />
            </div>

            <div className="mt-3 flex items-center justify-between border border-white/10 px-4 py-3 font-sans text-[10px] uppercase tracking-[0.24em] text-fog">
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-lime" />
                INTERACTIVE — PROBE THE NETWORK
              </span>
              <span className="mono text-steel">
                {readout ? `NODE ${readout}` : "IDLE"}
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}