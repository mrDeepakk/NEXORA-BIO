import { motion, type Variants } from "framer-motion";
import { MagneticButton } from "../../components/ui/MagneticButton";
import { EASE } from "../../lib/motion";

const container: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.4 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 26, filter: "blur(6px)" },
  visible: (custom: number = 0) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, ease: EASE, delay: custom },
  }),
};

const line: Variants = {
  hidden: { y: "115%" },
  visible: (custom: number = 0) => ({
    y: "0%",
    transition: { duration: 0.9, ease: EASE, delay: custom },
  }),
};

export function HeroContent() {
  return (
    <motion.div variants={container} initial="hidden" animate="visible" className="relative z-10">
      <motion.div variants={item} custom={0.05}>
        <div className="mb-8 flex items-center gap-3 font-sans text-[11px] font-medium uppercase tracking-[0.3em] text-steel">
          <span className="h-px w-10 bg-lime/70" />
          Computational Biology · Precision Engineering
        </div>
      </motion.div>

      <h1 className="font-display font-medium tracking-[-0.035em] text-mist">
        <span className="block overflow-hidden pb-1.5">
          <motion.span className="block text-[clamp(2.6rem,7vw,6rem)] leading-[0.98]" variants={line} custom={0.15}>
            Engineering Biology
          </motion.span>
        </span>
        <span className="block overflow-hidden pb-2">
          <motion.span
            className="block text-[clamp(2.6rem,7vw,6rem)] leading-[0.98]"
            variants={line}
            custom={0.27}
          >
            for What Comes <span className="text-gradient-lime">Next.</span>
          </motion.span>
        </span>
      </h1>

      <motion.p
        variants={item}
        custom={0.55}
        className="mt-8 max-w-xl text-base leading-relaxed text-steel md:text-lg"
      >
        NEXORA BIO combines computational biology, precision engineering, and advanced
        research to transform complex biological systems into scalable solutions.
      </motion.p>

      <motion.div variants={item} custom={0.75} className="mt-10 flex flex-wrap items-center gap-4">
        <MagneticButton href="#innovation">Explore Our Science</MagneticButton>
        <MagneticButton href="#research" variant="outline" showArrow>
          View Research
        </MagneticButton>
      </motion.div>
    </motion.div>
  );
}