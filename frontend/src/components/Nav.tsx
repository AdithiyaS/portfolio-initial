"use client";
import { useEffect, useState } from "react";

const links = ["About", "Experience", "Projects", "Notes", "Contact"];

export default function Nav({ email }: { email: string }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={
        "fixed top-0 left-0 right-0 z-50 transition-colors duration-300 " +
        (scrolled ? "bg-ink/90 backdrop-blur border-b border-line" : "bg-transparent border-b border-transparent")
      }
    >
      <nav aria-label="Main" className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#top" className="font-mono text-sm text-accent tracking-widest" aria-label="Adithiya Srinivasan, back to top">
          AS
        </a>
        <ul className="hidden md:flex gap-8">
          {links.map(l => (
            <li key={l}>
              <a
                href={`#${l.toLowerCase()}`}
                className="text-sm text-muted hover:text-paper transition-colors duration-200 font-mono tracking-wide"
              >
                {l}
              </a>
            </li>
          ))}
        </ul>
        <a
          href={`mailto:${email}`}
          className="text-sm border border-accent text-accent px-4 py-1.5 font-mono hover:bg-accent hover:text-ink transition-colors duration-200"
        >
          Hire me
        </a>
      </nav>
    </header>
  );
}
