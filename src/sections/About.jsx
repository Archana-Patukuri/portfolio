import { motion } from "framer-motion";
import AboutScene from "../components/three/AboutScene";

const stats = [
  { num: "3+", label: "Years Exp." },
  { num: "8.45", label: "B.Tech CGPA" },
  { num: "10+", label: "Tech Stack" },
];

export default function About() {
  return (
    <section id="about" className="py-28 px-[5vw] bg-bg2">
      <div className="flex items-center gap-4 font-mono text-xs text-accent tracking-[0.15em] uppercase mb-5">
        <span className="w-8 h-px bg-accent" />
        01 · About
      </div>
      <h2
        className="font-head font-extrabold tracking-tight leading-tight mb-16"
        style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}
      >
        Building the web in{" "}
        <em className="font-serif font-normal italic text-accent2">
          three dimensions
        </em>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, amount: 0.15 }}
        >
          <p className="text-muted leading-relaxed text-[0.95rem] mb-5">
            I'm a{" "}
            <strong className="text-textLight">passionate software developer</strong>{" "}
            with 3+ years of experience crafting immersive web applications that
            live at the intersection of performance and visual excellence.
          </p>
          <p className="text-muted leading-relaxed text-[0.95rem] mb-5">
            From building{" "}
            <strong className="text-textLight">
              real-time 3D collaboration tools
            </strong>{" "}
            to leading end-to-end development of e-commerce platforms, I love
            tackling challenges that most developers shy away from — WebXR, AR
            functionality, real-time 3D rendering, and complex cloud
            architectures.
          </p>
          <p className="text-muted leading-relaxed text-[0.95rem] mb-5">
            Currently at{" "}
            <strong className="text-textLight">Cloudworx</strong>, I'm pushing
            the boundaries of what's possible in the browser — making 3D assets
            interactive, accessible, and blazing fast.
          </p>

          <div className="flex gap-10 mt-10 flex-wrap">
            {stats.map((s) => (
              <div key={s.label} className="border-l-2 border-accent pl-4">
                <div className="text-4xl font-extrabold text-accent leading-none">
                  {s.num}
                </div>
                <div className="font-mono text-[0.7rem] text-muted tracking-wider mt-1">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          viewport={{ once: true, amount: 0.15 }}
          className="relative h-[380px] rounded-2xl overflow-hidden"
        >
          <AboutScene />
        </motion.div>
      </div>
    </section>
  );
}
