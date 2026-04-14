import { motion } from "framer-motion";
import blogs from "../data/blogs";

export default function Blog() {
  return (
    <section id="blog" className="py-28 px-[5vw] bg-bg2">
      <div className="flex items-center gap-4 font-mono text-xs text-accent tracking-[0.15em] uppercase mb-5">
        <span className="w-8 h-px bg-accent" />
        05 · Blog
      </div>
      <h2
        className="font-head font-extrabold tracking-tight leading-tight mb-16"
        style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}
      >
        Thoughts on{" "}
        <em className="font-serif font-normal italic text-accent2">
          building things
        </em>
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {blogs.map((blog, i) => (
          <motion.div
            key={blog.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: (i % 3) * 0.1 }}
            viewport={{ once: true, amount: 0.15 }}
            className="bg-card border border-border rounded-xl p-8
              hover:-translate-y-1 hover:border-accent2/35 transition-all duration-300"
          >
            <span className="inline-block px-2.5 py-0.5 mb-4 bg-accent2/10 border border-accent2/20 rounded text-[0.65rem] text-accent2 font-mono tracking-wider uppercase">
              {blog.tag}
            </span>
            <h3 className="text-[1.05rem] font-bold leading-snug mb-3">
              {blog.title}
            </h3>
            <p className="text-sm text-muted leading-relaxed mb-5">
              {blog.excerpt}
            </p>
            <div className="flex items-center justify-between font-mono text-[0.65rem] text-muted">
              <span>
                {blog.date} · {blog.readTime}
              </span>
              <a
                href={blog.link}
                className="text-accent tracking-wide hover:underline"
              >
                Read →
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
