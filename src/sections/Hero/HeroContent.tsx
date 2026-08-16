import { motion, type Variants } from "framer-motion";
import { MagneticButton } from "../../components/ui/MagneticButton";
import { fadeUp, lineReveal } from "../../lib/motion";

const container: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.4 },
  },
};

export function HeroContent() {
  return (
    <motion.div variants={container} initial="hidden" animate="visible" className="relative z-10">
      <motion.div variants={fadeUp} custom={0.05}>
        <div className="mb-8 flex items-center gap-3 font-sans text-[11px] font-medium uppercase tracking-[0.3em] text-steel">
          <span className="h-px w-10 bg-lime/70" />
          Computational Biology · Precision Engineering
        </div>
      </motion.div>

      <h1 className="text-mist">
        <span className="block overflow-hidden pb-1.5">
          <motion.span className="block display-hero" variants={lineReveal} custom={0.15}>
            Engineering Biology
          </motion.span>
        </span>
        <span className="block overflow-hidden pb-2">
          <motion.span
            className="block display-hero"
            variants={lineReveal}
            custom={0.27}
          >
            for What Comes <span className="text-gradient-lime">Next.</span>
          </motion.span>
        </span>
      </h1>

      <motion.p
        variants={fadeUp}
        custom={0.55}
        className="mt-8 max-w-xl text-base leading-relaxed text-steel md:text-lg"
      >
        NEXORA BIO combines computational biology, precision engineering, and advanced
        research to transform complex biological systems into scalable solutions.
      </motion.p>

      <motion.div variants={fadeUp} custom={0.75} className="mt-10 flex flex-wrap items-center gap-4">
        <MagneticButton href="#innovation">Explore Our Science</MagneticButton>
        <MagneticButton href="#research" variant="outline" showArrow>
          View Research
        </MagneticButton>
      </motion.div>
    </motion.div>
  );
}