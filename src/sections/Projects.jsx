import { motion } from "framer-motion";
import projects from "../data/projects";
import ProjectScene from "../components/three/ProjectScene";

export default function Projects() {
  return (
    <section id="projects" className="py-28 px-[5vw]">
      <div className="flex items-center gap-4 font-mono text-xs text-accent tracking-[0.15em] uppercase mb-5">
        <span className="w-8 h-px bg-accent" />
        04 · Projects
      </div>
      <h2
        className="font-head font-extrabold tracking-tight leading-tight mb-16"
        style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}
      >
        Things I've{" "}
        <em className="font-serif font-normal italic text-accent2">built</em>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((proj, i) => (
          <motion.div
            key={proj.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: i * 0.1 }}
            viewport={{ once: true, amount: 0.15 }}
            className="group bg-card border border-border rounded-2xl overflow-hidden
              hover:-translate-y-1.5 hover:shadow-[0_30px_80px_rgba(0,0,0,0.6),0_0_0_1px_rgba(79,158,255,0.2)] transition-all duration-300"
          >
            <div
              className="w-full h-[180px]"
              style={{
                background: "linear-gradient(135deg, #050e1f, #0a1530)",
              }}
            >
              <ProjectScene
                color1={proj.color1}
                color2={proj.color2}
                geoType={proj.geoType}
              />
            </div>

            <div className="p-6">
              <h3 className="text-lg font-extrabold mb-2">{proj.title}</h3>
              <p className="text-sm text-muted leading-relaxed mb-5">
                {proj.desc}
              </p>
              <div className="flex gap-3">
                <a
                  href={proj.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-[0.68rem] text-accent border border-accent/20 px-3 py-1 rounded transition-colors hover:bg-accent/10 tracking-wide"
                >
                  ⌥ GitHub
                </a>
                <a
                  href={proj.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-[0.68rem] text-accent border border-accent/20 px-3 py-1 rounded transition-colors hover:bg-accent/10 tracking-wide"
                >
                  ↗ Demo
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
