import { motion } from "framer-motion";
import HeroScene from "../components/three/HeroScene";

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      <HeroScene />

      <div className="relative z-10 px-[5vw] pt-20 max-w-[860px]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 border border-border rounded-full font-mono text-xs text-accent tracking-wider mb-10"
        >
          <span className="w-1.5 h-1.5 bg-accent3 rounded-full animate-pulse" />
          Available for opportunities
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-head font-extrabold leading-[0.95] tracking-tight"
          style={{ fontSize: "clamp(3.5rem, 8vw, 7rem)" }}
        >
          Archana
          <span
            className="block font-serif italic font-normal text-accent"
            style={{ fontSize: "clamp(3rem, 7vw, 6rem)" }}
          >
            Patukuri
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="mt-7 text-base leading-relaxed text-muted max-w-[520px]"
        >
          Software Developer crafting{" "}
          <strong className="text-textLight">
            high-performance web and 3D applications
          </strong>{" "}
          — React, Three.js, and AWS are my playgrounds. I turn complex ideas
          into immersive, scalable experiences.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="flex gap-4 mt-10 flex-wrap"
        >
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-md font-head font-bold text-sm tracking-wide bg-accent text-bg shadow-[0_0_30px_rgba(79,158,255,0.35)] hover:shadow-[0_0_45px_rgba(79,158,255,0.55)] hover:-translate-y-0.5 transition-all"
          >
            View Projects →
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-md font-head font-bold text-sm tracking-wide border border-border text-textLight bg-white/[0.03] hover:border-accent hover:bg-accent/[0.06] hover:-translate-y-0.5 transition-all"
          >
            Get in Touch
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="absolute bottom-10 left-[5vw] flex items-center gap-3 font-mono text-[0.68rem] text-muted tracking-widest"
      >
        <span className="w-12 h-px bg-gradient-to-r from-accent to-transparent" />
        SCROLL TO EXPLORE
      </motion.div>
    </section>
  );
}
