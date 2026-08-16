import { Section } from "../../components/layout/Section";
import { SectionHeading } from "../../components/ui/SectionHeading";
import { AnimatedCounter } from "../../components/ui/AnimatedCounter";
import { ParticleField } from "../../components/scientific/ParticleField";
import { STATISTICS } from "../../data/statistics";

export function Impact() {
  return (
    <Section
      ariaLabel="Impact statistics"
      className="relative overflow-hidden border-t border-white/[0.06]"
      containerClassName="flex flex-col gap-16 lg:gap-24"
    >
      <ParticleField className="pointer-events-none absolute inset-0 opacity-70" density={0.6} />

      <div className="relative grid gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow="Impact"
            title={["Built on measurable", "outcomes."]}
          />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-fog">
            A snapshot of where NEXORA BIO stands today. These figures represent brand
            storytelling — illustrative of ambition, not claims of verified science.
          </p>
        </div>

        <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:col-span-7">
          {STATISTICS.map((stat, i) => (
            <div
              key={stat.label}
              className="group flex flex-col gap-3 border-t border-white/[0.08] pt-8 transition-colors duration-500 hover:border-lime/30"
            >
              <p id={`stat-label-${i}`} className="sr-only">
                {`${stat.value}${stat.suffix} ${stat.label}`}
              </p>
              <span className="font-display text-[clamp(2.6rem,4.6vw,4.4rem)] font-medium leading-none tracking-tight text-mist">
                <AnimatedCounter
                  value={stat.value}
                  decimals={stat.decimals}
                  suffix={stat.suffix}
                  labelId={`stat-label-${i}`}
                  className="mono"
                />
              </span>
              <span className="font-sans text-[11px] font-medium uppercase tracking-[0.26em] text-lime">
                {stat.label}
              </span>
              <span className="max-w-[220px] text-sm leading-relaxed text-fog">
                {stat.detail}
              </span>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}