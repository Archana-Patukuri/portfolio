import { useState, useEffect } from "react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Blog", href: "#blog" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[100] flex items-center justify-between px-[5vw] h-[72px] border-b border-border backdrop-blur-xl transition-colors ${
        scrolled ? "bg-bg/80" : "bg-bg/70"
      }`}
    >
      <a
        href="#hero"
        className="text-lg font-extrabold tracking-wide text-textLight no-underline flex items-center gap-1"
      >
        AP<span className="text-accent">.</span>
      </a>

      {/* Desktop links */}
      <ul className="hidden sm:flex items-center gap-8 list-none">
        {navLinks.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              className="text-muted text-xs font-semibold tracking-[0.12em] uppercase no-underline relative
                hover:text-accent transition-colors
                after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-px after:bg-accent after:transition-all
                hover:after:w-full"
            >
              {link.label}
            </a>
          </li>
        ))}
        <li>
          <a
            href="#contact"
            className="text-accent text-xs font-semibold tracking-[0.12em] uppercase no-underline
              px-5 py-2 border border-accent rounded hover:bg-accent/10 transition-colors"
          >
            Contact
          </a>
        </li>
      </ul>

      {/* Mobile hamburger */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="sm:hidden flex flex-col gap-1.5 bg-transparent border-none cursor-pointer p-2"
        aria-label="Toggle menu"
      >
        <span className={`block w-6 h-0.5 bg-textLight transition-transform ${mobileOpen ? "rotate-45 translate-y-2" : ""}`} />
        <span className={`block w-6 h-0.5 bg-textLight transition-opacity ${mobileOpen ? "opacity-0" : ""}`} />
        <span className={`block w-6 h-0.5 bg-textLight transition-transform ${mobileOpen ? "-rotate-45 -translate-y-2" : ""}`} />
      </button>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="sm:hidden absolute top-[72px] left-0 right-0 bg-bg/95 backdrop-blur-xl border-b border-border py-6 px-[5vw] flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-muted text-sm font-semibold tracking-wider uppercase no-underline hover:text-accent transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="text-accent text-sm font-semibold tracking-wider uppercase no-underline
              px-5 py-2 border border-accent rounded hover:bg-accent/10 transition-colors w-fit"
          >
            Contact
          </a>
        </div>
      )}
    </nav>
  );
}
