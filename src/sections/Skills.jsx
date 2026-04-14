import { motion } from "framer-motion";
import skills from "../data/skills";

export default function Skills() {
  return (
    <section id="skills" className="py-28 px-[5vw]">
      <div className="flex items-center gap-4 font-mono text-xs text-accent tracking-[0.15em] uppercase mb-5">
        <span className="w-8 h-px bg-accent" />
        02 · Skills
      </div>
      <h2
        className="font-head font-extrabold tracking-tight leading-tight mb-16"
        style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}
      >
        The{" "}
        <em className="font-serif font-normal italic text-accent2">tech stack</em>{" "}
        I live in
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {skills.map((skill, i) => (
          <motion.div
            key={skill.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: i * 0.1 }}
            viewport={{ once: true, amount: 0.15 }}
            className="group relative bg-card border border-border rounded-xl p-6 overflow-hidden
              hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_20px_60px_rgba(0,0,0,0.5)] transition-all duration-300"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(79,158,255,0.18),transparent_60%)] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative z-10">
              <div className="text-3xl mb-4">{skill.icon}</div>
              <div className="font-mono text-xs font-bold tracking-[0.12em] uppercase text-accent mb-3">
                {skill.title}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {skill.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-accent/[0.08] border border-accent/15 rounded-full text-[0.7rem] text-textLight font-mono"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
