import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const links = [
  { id: "about", label: "about" },
  { id: "skills", label: "skills" },
  { id: "work", label: "work" },
  { id: "play", label: "play" },
  { id: "contact", label: "contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled ? "bg-ink/80 backdrop-blur-md border-b border-line" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto max-w-6xl px-6 sm:px-10 h-16 flex items-center justify-between">
        <a href="#top" className="font-display font-semibold text-lg tracking-tight">
          simran<span className="text-cyan">.</span>dev
        </a>
        <ul className="hidden sm:flex items-center gap-8 font-mono text-xs uppercase tracking-widest text-muted">
          {links.map((link) => (
            <li key={link.id}>
              <a href={`#${link.id}`} className="hover:text-cyan transition-colors">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="hidden sm:inline-flex items-center rounded-full border border-line px-4 py-1.5 font-mono text-xs uppercase tracking-widest hover:border-cyan hover:text-cyan transition-colors"
        >
          let's talk
        </a>
        {/* mobile menu */}
        <MobileMenu />
      </nav>
    </header>
  );
}

function MobileMenu() {
  const [open, setOpen] = useState(false);
  return (
    <div className="sm:hidden">
      <button
        aria-label="Toggle menu"
        onClick={() => setOpen((o) => !o)}
        className="flex flex-col gap-1.5 p-2"
      >
        <span className={`block h-[2px] w-6 bg-paper transition-transform ${open ? "translate-y-[7px] rotate-45" : ""}`} />
        <span className={`block h-[2px] w-6 bg-paper transition-opacity ${open ? "opacity-0" : ""}`} />
        <span className={`block h-[2px] w-6 bg-paper transition-transform ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
      </button>
      {open && (
        <motion.ul
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute right-6 top-16 flex flex-col gap-3 rounded-xl border border-line bg-panel p-5 font-mono text-sm uppercase tracking-widest text-muted"
        >
          {links.map((link) => (
            <li key={link.id}>
              <a href={`#${link.id}`} onClick={() => setOpen(false)} className="hover:text-cyan transition-colors">
                {link.label}
              </a>
            </li>
          ))}
        </motion.ul>
      )}
    </div>
  );
}
