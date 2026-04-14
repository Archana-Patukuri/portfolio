import { FaGithub } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

export default function Footer() {
  return (
    <footer className="px-[5vw] py-12 border-t border-border flex justify-between items-center flex-wrap gap-4">
      <div className="font-mono text-[0.7rem] text-muted">
        © 2025 <strong className="text-accent">Archana Patukuri</strong> · Built
        with passion & Three.js
      </div>
      <div className="flex gap-4">
        <a
          href="https://github.com/Archana-Patukuri"
          target="_blank"
          rel="noopener noreferrer"
          className="w-[38px] h-[38px] border border-border rounded-lg flex items-center justify-center text-muted no-underline text-sm
            hover:border-accent hover:text-accent transition-colors"
          title="GitHub"
        >
          <FaGithub />
        </a>
        <a
          href="mailto:archanapatukuri@gmail.com"
          className="w-[38px] h-[38px] border border-border rounded-lg flex items-center justify-center text-muted no-underline text-sm
            hover:border-accent hover:text-accent transition-colors"
          title="Email"
        >
          <MdEmail />
        </a>
      </div>
    </footer>
  );
}
