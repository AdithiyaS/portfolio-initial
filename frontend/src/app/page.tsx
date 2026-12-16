"use client";
import { useState, useEffect } from "react";
import { portfolio, type Project } from "@/lib/data";

/* ── tiny helpers ─────────────────────────────── */
function cn(...classes: (string | false | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

/* ── nav ─────────────────────────────────────── */
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = ["About", "Experience", "Projects", "Notes", "Contact"];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
      scrolled ? "bg-ink/90 backdrop-blur border-b border-line" : "bg-transparent"
    )}>
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <span className="font-mono text-sm text-accent tracking-widest">AS</span>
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
          href={`mailto:${portfolio.email}`}
          className="text-sm border border-accent text-accent px-4 py-1.5 font-mono hover:bg-accent hover:text-ink transition-all duration-200"
        >
          Hire me
        </a>
      </div>
    </nav>
  );
}

/* ── section wrapper ─────────────────────────── */
function Section({ id, children, className }: { id: string; children: React.ReactNode; className?: string }) {
  return (
    <section id={id} className={cn("py-24 px-6", className)}>
      <div className="max-w-6xl mx-auto">{children}</div>
    </section>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-4 mb-12">
      <span className="font-mono text-accent text-sm tracking-widest uppercase">{children}</span>
      <div className="flex-1 h-px bg-line" />
    </div>
  );
}

/* ── hero ────────────────────────────────────── */
const heroFacts = [
  { value: "5 years", label: "Software engineering" },
  { value: "AWS · Azure", label: "Cloud delivery" },
  { value: "NJ / NYC", label: "Metro area" },
];

function Hero() {
  return (
    <section className="min-h-[100svh] flex flex-col justify-center px-6 pt-24 pb-16 relative overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 opacity-[0.04] hero-grid" />

      <div className="max-w-6xl mx-auto w-full relative z-10">
        <p className="font-mono text-accent text-sm tracking-[0.3em] uppercase mb-6 animate-fade-up">
          Software Engineer · Open to new roles
        </p>

        <h1 className="font-display text-5xl sm:text-6xl md:text-8xl leading-none mb-8 animate-fade-up">
          Adithiya<br />
          <span className="text-gradient">Srinivasan</span>
        </h1>

        <p className="max-w-3xl text-xl md:text-2xl text-paper font-light leading-snug mb-12 animate-fade-up">
          {portfolio.positioning}
        </p>

        <div className="flex flex-wrap gap-4 animate-fade-up">
          <a href="#projects" className="bg-accent text-ink px-8 py-3 font-mono text-sm tracking-wide hover:bg-paper transition-colors duration-200">
            View Work
          </a>
          <a href="#contact" className="border border-line text-paper px-8 py-3 font-mono text-sm tracking-wide hover:border-accent transition-colors duration-200">
            Get in Touch
          </a>
          <a href={portfolio.github} target="_blank" rel="noopener noreferrer"
            className="border border-line text-paper px-8 py-3 font-mono text-sm tracking-wide hover:border-accent transition-colors duration-200">
            GitHub<span aria-hidden="true"> ↗</span><span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>

        {/* static facts: correct with or without JavaScript */}
        <dl className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl animate-fade-up">
          {heroFacts.map(f => (
            <div key={f.label} className="flex flex-col-reverse">
              <dt className="font-mono text-xs text-muted mt-1 tracking-wide">{f.label}</dt>
              <dd className="font-display text-2xl md:text-3xl text-accent">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ── about ───────────────────────────────────── */
function About() {
  return (
    <Section id="about" className="border-t border-line">
      <SectionLabel>About</SectionLabel>
      <div className="grid md:grid-cols-2 gap-16">
        <div>
          <h2 className="font-display text-4xl mb-6">
            Engineer by craft,<br />
            <span className="italic text-muted">researcher by curiosity.</span>
          </h2>
          <p className="text-muted leading-relaxed">{portfolio.about}</p>
        </div>
        <div className="space-y-4">
          {[
            { label: "Location", value: portfolio.location },
            { label: "Current", value: `${portfolio.experience[0].role}, ${portfolio.experience[0].company}` },
            { label: "Education", value: "M.S. Computer Science, CSUSB" },
            { label: "Email", value: portfolio.email },
          ].map(item => (
            <div key={item.label} className="flex justify-between items-start border-b border-line pb-4">
              <span className="font-mono text-xs text-muted tracking-widest uppercase">{item.label}</span>
              <span className="text-sm text-paper text-right max-w-xs">{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ── experience ──────────────────────────────── */
function Experience() {
  const [active, setActive] = useState(0);
  const exp = portfolio.experience;

  return (
    <Section id="experience" className="border-t border-line">
      <SectionLabel>Experience</SectionLabel>
      <div className="grid md:grid-cols-3 gap-0">
        {/* tab list */}
        <div className="flex md:flex-col border-b md:border-b-0 md:border-r border-line overflow-x-auto md:overflow-visible">
          {exp.map((e, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={cn(
                "text-left px-6 py-4 font-mono text-sm transition-all duration-200 whitespace-nowrap md:whitespace-normal border-b-2 md:border-b-0 md:border-l-2 -mb-px md:mb-0 md:-ml-px",
                active === i
                  ? "border-accent text-accent bg-subtle"
                  : "border-transparent text-muted hover:text-paper hover:bg-subtle/50"
              )}
            >
              <div>{e.company.split(",")[0]}</div>
              <div className="text-xs opacity-60 mt-0.5">{e.period.split("—")[0].trim()}</div>
            </button>
          ))}
        </div>

        {/* content */}
        <div className="md:col-span-2 px-0 md:px-10 pt-8 md:pt-0">
          <div className="mb-1 text-sm text-muted font-mono">{exp[active].period}</div>
          <h3 className="font-display text-2xl mb-1">{exp[active].role}</h3>
          <div className="text-accent font-mono text-sm mb-6">{exp[active].company}</div>
          <ul className="space-y-3">
            {exp[active].highlights.map((h, i) => (
              <li key={i} className="flex gap-3 text-muted text-sm leading-relaxed">
                <span className="text-accent mt-0.5 shrink-0">▸</span>
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

/* ── projects ────────────────────────────────── */
function RepoLink({ href }: { href: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer"
      className="self-start font-mono text-sm text-paper underline underline-offset-4 decoration-line hover:decoration-accent hover:text-accent transition-colors">
      Code on GitHub<span aria-hidden="true"> ↗</span><span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

function ProjectBody({ p }: { p: Project }) {
  return (
    <>
      {p.problem && <p className="text-paper leading-relaxed mb-4">{p.problem}</p>}
      <ul className="space-y-2 mb-6">
        {p.bullets.map(b => (
          <li key={b} className="flex gap-3 text-muted text-sm leading-relaxed">
            <span aria-hidden="true" className="text-accent shrink-0">▸</span>
            <span>{b}</span>
          </li>
        ))}
      </ul>
      <ul aria-label="Technologies" className="flex flex-wrap gap-2 mb-6">
        {p.tags.map(tag => (
          <li key={tag} className="font-mono text-xs text-muted border border-line px-2 py-0.5">{tag}</li>
        ))}
      </ul>
    </>
  );
}

function Projects() {
  const [featured, ...rest] = portfolio.projects;
  return (
    <Section id="projects" className="border-t border-line">
      <SectionLabel>Projects</SectionLabel>

      <article className="grid lg:grid-cols-5 gap-8 lg:gap-12 mb-px border border-line p-6 md:p-8">
        <div className="lg:col-span-2 flex flex-col">
          <div className="font-mono text-xs text-accent mb-4 tracking-widest">01 · FEATURED</div>
          <h3 className="font-display text-3xl mb-1">{featured.title}</h3>
          <p className="text-muted text-xs font-mono mb-6">{featured.subtitle}</p>
          <ProjectBody p={featured} />
          {featured.repo && <div className="mt-auto"><RepoLink href={featured.repo} /></div>}
        </div>
        {featured.video && (
          <figure className="lg:col-span-3">
            <video
              className="w-full h-auto border border-line bg-subtle"
              controls
              muted
              playsInline
              preload="none"
              width={1280}
              height={720}
              poster={featured.video.poster}
              aria-label={`${featured.title} demo video`}
            >
              <source src={featured.video.src} type="video/mp4" />
              <a href={featured.video.src}>Download the {featured.title} demo video (MP4)</a>
            </video>
            <figcaption className="text-muted text-xs font-mono mt-3 leading-relaxed">{featured.video.caption}</figcaption>
          </figure>
        )}
      </article>

      <div className="grid md:grid-cols-2 gap-px bg-line border border-line border-t-0">
        {rest.map((p, i) => (
          <article key={p.title} className="bg-ink p-6 md:p-8 flex flex-col">
            <div className="font-mono text-xs text-accent mb-4 tracking-widest">{String(i + 2).padStart(2, "0")}</div>
            <h3 className="font-display text-xl mb-1">{p.title}</h3>
            <p className="text-muted text-xs font-mono mb-4">{p.subtitle}</p>
            <ProjectBody p={p} />
            {p.repo && <div className="mt-auto"><RepoLink href={p.repo} /></div>}
          </article>
        ))}
      </div>
    </Section>
  );
}

/* ── notes ───────────────────────────────────── */
function Notes() {
  return (
    <Section id="notes" className="border-t border-line">
      <SectionLabel>Notes</SectionLabel>
      <p className="text-muted text-sm mb-8 max-w-2xl">
        Short write-ups on delivery, release safety and building with AI, posted on LinkedIn.
      </p>
      <ul className="border-t border-line">
        {portfolio.notes.map(n => (
          <li key={n.title} className="border-b border-line py-5 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-8">
            <span className="font-mono text-xs text-muted w-24 shrink-0">{n.date}</span>
            {n.url ? (
              <a href={n.url} target="_blank" rel="noopener noreferrer"
                className="text-paper hover:text-accent underline underline-offset-4 decoration-line hover:decoration-accent transition-colors">
                {n.title}<span aria-hidden="true"> ↗</span><span className="sr-only"> (LinkedIn, opens in a new tab)</span>
              </a>
            ) : (
              <span className="text-paper">
                {n.title} <span className="font-mono text-xs text-muted">· coming soon</span>
              </span>
            )}
          </li>
        ))}
      </ul>
      <a href={portfolio.linkedin} target="_blank" rel="noopener noreferrer"
        className="inline-block mt-6 font-mono text-sm text-paper underline underline-offset-4 decoration-line hover:decoration-accent hover:text-accent transition-colors">
        All posts on LinkedIn<span aria-hidden="true"> ↗</span><span className="sr-only"> (opens in a new tab)</span>
      </a>
    </Section>
  );
}

/* ── skills ──────────────────────────────────── */
function Skills() {
  return (
    <Section id="skills" className="border-t border-line">
      <SectionLabel>Skills</SectionLabel>
      <div className="grid md:grid-cols-2 gap-8">
        {Object.entries(portfolio.skills).map(([category, items]) => (
          <div key={category}>
            <h4 className="font-mono text-xs text-accent tracking-widest uppercase mb-4">{category}</h4>
            <div className="flex flex-wrap gap-2">
              {items.map(skill => (
                <span key={skill} className="font-mono text-sm text-paper border border-line px-3 py-1 hover:border-accent hover:text-accent transition-all duration-200 cursor-default">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ── education ───────────────────────────────── */
function Education() {
  return (
    <Section id="education" className="border-t border-line">
      <SectionLabel>Education</SectionLabel>
      <div className="space-y-8">
        {portfolio.education.map((e, i) => (
          <div key={i} className="grid md:grid-cols-3 gap-4 border-b border-line pb-8">
            <div className="font-mono text-xs text-muted">{e.period}</div>
            <div className="md:col-span-2">
              <div className="font-display text-xl mb-1">{e.degree}</div>
              <div className="text-accent font-mono text-sm mb-2">{e.institution}</div>
              {e.gpa && <div className="text-muted text-sm mb-3">GPA: <span className="text-paper">{e.gpa}</span></div>}
              {e.courses.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {e.courses.map(c => (
                    <span key={c} className="font-mono text-xs text-muted border border-line px-2 py-0.5">{c}</span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ── contact ─────────────────────────────────── */
function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000"}/api/contact`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        }
      );
      if (res.ok) { setStatus("sent"); setForm({ name: "", email: "", message: "" }); }
      else setStatus("error");
    } catch {
      setStatus("error");
    }
  };

  return (
    <Section id="contact" className="border-t border-line">
      <SectionLabel>Contact</SectionLabel>
      <div className="grid md:grid-cols-2 gap-16">
        <div>
          <h2 className="font-display text-4xl mb-6">
            Let&apos;s build<br />
            <span className="italic text-muted">something together.</span>
          </h2>
          <p className="text-muted leading-relaxed mb-8">
            Open to full-time roles.
          </p>
          <div className="space-y-3">
            {[
              { label: "Email", href: `mailto:${portfolio.email}`, value: portfolio.email },
              { label: "Phone", href: `tel:${portfolio.phone}`, value: portfolio.phone },
              { label: "LinkedIn", href: portfolio.linkedin, value: "linkedin.com/in/adithiya-srinivasan" },
              { label: "GitHub", href: portfolio.github, value: "github.com/AdithiyaS" },
            ].map(item => (
              <div key={item.label} className="flex gap-4">
                <span className="font-mono text-xs text-muted w-16 mt-0.5">{item.label}</span>
                <a href={item.href} target="_blank" rel="noopener noreferrer"
                  className="text-sm text-paper hover:text-accent transition-colors font-mono">
                  {item.value} ↗
                </a>
              </div>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {[
            { id: "name", label: "Name", type: "text" },
            { id: "email", label: "Email", type: "email" },
          ].map(f => (
            <div key={f.id}>
              <label htmlFor={f.id} className="font-mono text-xs text-muted tracking-widest uppercase block mb-2">{f.label}</label>
              <input
                id={f.id}
                type={f.type}
                required
                value={form[f.id as "name" | "email"]}
                onChange={e => setForm(prev => ({ ...prev, [f.id]: e.target.value }))}
                className="w-full bg-subtle border border-line px-4 py-3 text-paper text-sm font-mono focus:border-accent focus:outline-none transition-colors"
              />
            </div>
          ))}
          <div>
            <label htmlFor="message" className="font-mono text-xs text-muted tracking-widest uppercase block mb-2">Message</label>
            <textarea
              id="message"
              rows={5}
              required
              value={form.message}
              onChange={e => setForm(prev => ({ ...prev, message: e.target.value }))}
              className="w-full bg-subtle border border-line px-4 py-3 text-paper text-sm font-mono focus:border-accent focus:outline-none transition-colors resize-none"
            />
          </div>
          <button
            type="submit"
            disabled={status === "sending" || status === "sent"}
            className="w-full bg-accent text-ink py-3 font-mono text-sm tracking-wide hover:bg-paper transition-colors duration-200 disabled:opacity-50"
          >
            {status === "idle" && "Send Message"}
            {status === "sending" && "Sending..."}
            {status === "sent" && "Message Sent ✓"}
            {status === "error" && "Failed — Retry"}
          </button>
        </form>
      </div>
    </Section>
  );
}

/* ── footer ──────────────────────────────────── */
function Footer() {
  return (
    <footer className="border-t border-line px-6 py-8">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <span className="font-mono text-xs text-muted">© 2025 Adithiya Srinivasan</span>
        <span className="font-mono text-xs text-muted">
          Built with Next.js · TypeScript · FastAPI · Docker
        </span>
      </div>
    </footer>
  );
}

/* ── page ────────────────────────────────────── */
export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Notes />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
