import { motion } from "framer-motion";
import experience from "../data/experience";

export default function Experience() {
  return (
    <section id="experience" className="py-28 px-[5vw] bg-bg2">
      <div className="flex items-center gap-4 font-mono text-xs text-accent tracking-[0.15em] uppercase mb-5">
        <span className="w-8 h-px bg-accent" />
        03 · Experience
      </div>
      <h2
        className="font-head font-extrabold tracking-tight leading-tight mb-16"
        style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}
      >
        Where I've{" "}
        <em className="font-serif font-normal italic text-accent2">
          made an impact
        </em>
      </h2>

      <div className="relative pl-8">
        {/* Timeline line */}
        <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-accent to-transparent" />

        {experience.map((exp, i) => (
          <motion.div
            key={exp.company + exp.date}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: i * 0.1 }}
            viewport={{ once: true, amount: 0.15 }}
            className="relative pl-8 mb-14 last:mb-0"
          >
            {/* Timeline dot */}
            <div className="absolute -left-8 top-1 w-2.5 h-2.5 rounded-full bg-accent shadow-[0_0_0_3px_#080d1a,0_0_12px_#4f9eff] -translate-x-[4.5px]" />

            <div className="font-mono text-[0.7rem] text-accent tracking-wider mb-2">
              {exp.date}
            </div>
            <div className="text-xl font-extrabold mb-1">{exp.company}</div>
            <div className="text-sm text-muted font-mono mb-2">{exp.role}</div>

            <div className="flex flex-wrap gap-1.5 mb-4">
              {exp.tools.map((tool) => (
                <span
                  key={tool}
                  className="px-2.5 py-0.5 bg-accent2/10 border border-accent2/20 rounded text-[0.68rem] text-accent2 font-mono"
                >
                  {tool}
                </span>
              ))}
            </div>

            <ul className="flex flex-col gap-2">
              {exp.bullets.map((b, j) => (
                <li
                  key={j}
                  className="text-muted text-[0.88rem] leading-relaxed pl-5 relative before:content-['→'] before:absolute before:left-0 before:text-accent3 before:text-xs before:top-[0.05em]"
                >
                  {b}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
