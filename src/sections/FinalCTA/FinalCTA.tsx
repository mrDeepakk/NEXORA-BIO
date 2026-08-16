import { motion, type Variants } from "framer-motion";
import { MagneticButton } from "../../components/ui/MagneticButton";
import { ConvergingNetwork } from "./ConvergingNetwork";
import { fadeUp, lineReveal, stagger } from "../../lib/motion";
import { SECTION_IDS } from "../../lib/constants";

const fade: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.8 } },
};

export function FinalCTA() {
  return (
    <section
      id={SECTION_IDS.contact}
      aria-label="Contact"
      className="relative flex min-h-[88vh] items-center overflow-hidden border-t border-white/[0.06]"
    >
      <ConvergingNetwork className="pointer-events-none absolute inset-0 opacity-60" />

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(5,7,11,0.7)_100%)]" aria-hidden="true" />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-120px" }}
        variants={{ hidden: {}, visible: { transition: stagger(0.14) } }}
        className="relative z-10 mx-auto w-full max-w-[1240px] px-6 py-32 text-center md:px-10 lg:px-14"
      >
        <motion.div variants={fade}>
          <div className="mb-10 flex items-center justify-center gap-3 font-sans text-[11px] font-medium uppercase tracking-[0.3em] text-steel">
            <span className="h-px w-10 bg-lime/70" />
            The path forward
            <span className="h-px w-10 bg-lime/70" />
          </div>
        </motion.div>

        <h2 className="text-mist">
          <span className="block overflow-hidden pb-1">
            <motion.span
              className="block display-cta"
              variants={lineReveal}
            >
              The next breakthrough
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-2">
            <motion.span
              className="block display-cta"
              variants={lineReveal}
              custom={0.12}
            >
              starts with a <span className="text-gradient-lime">question.</span>
            </motion.span>
          </span>
        </h2>

        <motion.p variants={fadeUp}
          className="mx-auto mt-7 max-w-xl text-base leading-relaxed text-steel md:text-lg"
        >
          Explore what becomes possible when biology meets precision engineering.
        </motion.p>

        <motion.div variants={fadeUp}
          className="mt-12 flex justify-center"
        >
          <MagneticButton href="mailto:hello@nexora.bio" strength={0.25}>
            Start a Conversation
          </MagneticButton>
        </motion.div>
      </motion.div>
    </section>
  );
}