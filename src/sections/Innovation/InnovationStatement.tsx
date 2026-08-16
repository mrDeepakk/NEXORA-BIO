import { motion } from "framer-motion";
import { wordReveal } from "../../lib/motion";

const LINE_1 = ["From", "biological", "complexity"];
const LINE_2 = ["to", "measurable", "possibility."];

function Word({ word, index }: { word: string; index: number }) {
  return (
    <motion.span
      variants={wordReveal}
      custom={index * 0.055}
      className="inline-block will-change-transform"
    >
      {word}
      {"\u00A0"}
    </motion.span>
  );
}

export function InnovationStatement() {
  return (
    <section aria-label="Statement" className="relative overflow-hidden py-36 md:py-56">
      <div className="mx-auto max-w-[1240px] px-6 md:px-10 lg:px-14">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-120px" }}
          transition={{ staggerChildren: 0.055 }}
          className="flex flex-col"
        >
          <p className="display-xl text-mist" aria-label="From biological complexity to measurable possibility.">
            <span className="block">
              {LINE_1.map((word, i) => (
                <Word key={word} word={word} index={i} />
              ))}
            </span>
            <span className="block">
              {LINE_2.map((word, i) => (
                <Word key={word} word={word} index={i + LINE_1.length} />
              ))}
            </span>
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
          className="mt-14 flex items-center gap-6"
        >
          <span className="h-px w-16 bg-lime/50" />
          <p className="max-w-md font-sans text-sm leading-relaxed tracking-wide text-steel">
            A statement of intent. Every project begins as a question about a complex
            system — and ends as a measurable answer.
          </p>
        </motion.div>
      </div>
    </section>
  );
}