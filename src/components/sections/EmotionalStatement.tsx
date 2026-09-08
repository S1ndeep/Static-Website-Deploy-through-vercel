"use client";

import { motion } from "framer-motion";
import Container from "@/components/ui/Container";

export default function EmotionalStatement() {
  return (
    <section
      id="emotional-hook"
      className="py-14 sm:py-28 bg-white relative overflow-hidden border-y border-[#eeeef0] w-full"
    >
      {/* Subtle radial grid */}
      <div className="absolute inset-0 opacity-[0.025] pointer-events-none bg-[radial-gradient(#1a1c1e_1px,transparent_1px)] [background-size:16px_16px]" />
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[600px] h-[200px] sm:h-[300px] bg-[#dae2ff]/20 rounded-full blur-3xl pointer-events-none" />

      <Container size="default" className="relative z-10 text-center max-w-5xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          <span className="font-label-md text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.08em] text-[#003994] block mb-4 sm:mb-6">
            The Philosophy of Learning
          </span>

          <h2 className="font-serif text-3xl sm:text-5xl md:text-7xl text-[#1a1c1e] leading-[1.15] tracking-tight">
            &ldquo;Every child is{" "}
            <span className="italic text-[#003994]">different.</span>&rdquo;
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-6 sm:mt-10 text-lg sm:text-3xl md:text-4xl font-serif text-[#434652] max-w-3xl mx-auto leading-snug sm:leading-tight font-light"
          >
            That is exactly how{" "}
            <span className="underline decoration-[#2451b2]/50 underline-offset-4 sm:underline-offset-8 decoration-2">
              learning
            </span>{" "}
            should be.
          </motion.p>

          <p className="mt-6 sm:mt-8 text-[13px] sm:text-[15px] text-[#434652] max-w-xl mx-auto font-normal leading-relaxed font-serif italic">
            Not a factory of uniform memorization, but an ecosystem that honors
            curiosity, nurtures unique strengths, and opens worlds of genuine wonder.
          </p>

          {/* Stats row */}
          <div className="mt-10 sm:mt-12 flex flex-wrap items-center justify-center gap-6 sm:gap-10">
            {[
              { val: "25+", label: "Years of Excellence" },
              { val: "593", label: "AP SSC State Score" },
              { val: "1000+", label: "Alumni Strong" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col items-center">
                <span className="font-serif text-3xl sm:text-4xl font-light text-[#003994]">{stat.val}</span>
                <span className="font-label-md text-[10px] sm:text-[11px] uppercase tracking-wider text-[#747684] mt-1">{stat.label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
