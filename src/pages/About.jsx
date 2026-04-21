import { GitBranch, Link, Mail, ExternalLink } from "lucide-react";
import Footer from "../components/Footer";

const skills = {
  Languages: ["JavaScript", "Python", "C++", "HTML", "CSS"],
  Frameworks: ["React", "Node.js", "Express", "TailwindCSS"],
  Tools: ["Git", "VS Code", "Figma", "Linux", "Postman"],
};

const experience = [
  {
    role: "Lecturer — Web Technologies",
    org: "College of Engineering",
    period: "2022 – Present",
    points: ["Teaches HTML, CSS, JavaScript and React to 210+ students", "Designed complete curriculum with video resources", "90%+ student satisfaction rate"],
  },
  {
    role: "Frontend Developer (Freelance)",
    org: "Self-employed",
    period: "2020 – 2022",
    points: ["Built client websites and web apps", "Specialized in React and modern CSS", "Delivered 15+ projects"],
  },
];

const achievements = [
  { title: "Best Educator Award", org: "Department of CS", year: "2023" },
  { title: "Web Development Certification", org: "The Odin Project", year: "2021" },
  { title: "React Developer Cert.", org: "Meta / Coursera", year: "2022" },
  { title: "100 Days of Code", org: "Personal Challenge", year: "2020" },
];

const projects = [
  {
    name: "Technical Studio Portal",
    desc: "This very site — a full educator platform with course management and student doubt system.",
    stack: ["React", "TailwindCSS", "localStorage"],
    github: "#",
    live: "#",
  },
  {
    name: "JS Visualizer",
    desc: "Interactive tool to visualize JavaScript execution — event loop, call stack, and async queues.",
    stack: ["Vanilla JS", "Canvas API"],
    github: "#",
    live: "#",
  },
];

export default function About() {
  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-1 max-w-4xl mx-auto w-full px-6 md:px-10 pt-28 pb-20">

        {/* Hero card */}
        <section className="flex flex-col md:flex-row items-start gap-8 mb-16 animate-fade-up">
          <div className="flex-1">
            <p className="text-xs font-body text-primary uppercase tracking-widest mb-3">Lead Educator</p>
            <h1 className="font-headline font-bold text-on-surface text-4xl md:text-5xl tracking-tight mb-4 leading-tight">
              Your Name Here
            </h1>
            <p className="text-secondary font-body text-base leading-relaxed mb-6 max-w-lg">
              A developer turned educator passionate about making web technology approachable.
              Teaching HTML, JavaScript, and React to the next generation of engineers.
            </p>
            <div className="flex items-center gap-3">
              <SocialBtn href="https://github.com" icon={<GitBranch size={16} />} label="GitHub" />
              <SocialBtn href="https://linkedin.com" icon={<Link size={16} />} label="LinkedIn" />
              <SocialBtn href="mailto:you@example.com" icon={<Mail size={16} />} label="Email" />
            </div>
          </div>
          <div className="w-28 h-28 md:w-36 md:h-36 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0 border-2 border-primary/20">
            <span className="text-5xl">👨‍💻</span>
          </div>
        </section>

        {/* Experience */}
        <section className="mb-16 animate-fade-up delay-1">
          <SectionTitle>Experience</SectionTitle>
          <div className="space-y-4">
            {experience.map((exp) => (
              <div key={exp.role} className="p-6 rounded-xl bg-surface-lowest border-l-4 border-primary"
                style={{ boxShadow: "0 2px 12px rgba(39,102,116,0.06)" }}>
                <div className="flex items-start justify-between gap-4 mb-1">
                  <h3 className="font-headline font-semibold text-on-surface text-base">{exp.role}</h3>
                  <span className="text-xs text-outline font-body whitespace-nowrap">{exp.period}</span>
                </div>
                <p className="text-primary text-sm font-body mb-3">{exp.org}</p>
                <ul className="space-y-1">
                  {exp.points.map((p) => (
                    <li key={p} className="text-sm text-secondary font-body flex items-start gap-2">
                      <span className="text-primary mt-0.5">—</span> {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section className="mb-16 animate-fade-up delay-2">
          <SectionTitle>Skills</SectionTitle>
          <div className="space-y-4">
            {Object.entries(skills).map(([group, items]) => (
              <div key={group} className="flex flex-wrap items-center gap-3">
                <span className="text-xs font-body font-semibold text-outline uppercase tracking-widest w-24 shrink-0">
                  {group}
                </span>
                {items.map((s) => (
                  <span key={s} className="px-3 py-1.5 rounded-lg bg-surface-container text-secondary text-xs font-body font-medium">
                    {s}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </section>

        {/* Achievements */}
        <section className="mb-16 animate-fade-up delay-3">
          <SectionTitle>Achievements</SectionTitle>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {achievements.map((a) => (
              <div key={a.title} className="p-4 rounded-xl bg-surface-lowest"
                style={{ boxShadow: "0 2px 12px rgba(39,102,116,0.06)" }}>
                <div className="w-8 h-8 rounded-lg bg-tertiary-container flex items-center justify-center mb-3">
                  <span className="text-sm">🏆</span>
                </div>
                <p className="font-body font-semibold text-on-surface text-xs leading-snug mb-1">{a.title}</p>
                <p className="text-xs text-outline font-body">{a.org}</p>
                <p className="text-xs text-primary font-body mt-1">{a.year}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section className="mb-16 animate-fade-up delay-4">
          <SectionTitle>Featured Projects</SectionTitle>
          <div className="grid md:grid-cols-2 gap-5">
            {projects.map((p) => (
              <div key={p.name} className="p-6 rounded-xl bg-surface-lowest"
                style={{ boxShadow: "0 2px 12px rgba(39,102,116,0.06)" }}>
                <h3 className="font-headline font-semibold text-on-surface text-base mb-1">{p.name}</h3>
                <p className="text-secondary font-body text-sm leading-relaxed mb-4">{p.desc}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {p.stack.map((s) => (
                    <span key={s} className="px-2.5 py-1 rounded-md bg-primary/10 text-primary text-xs font-body">{s}</span>
                  ))}
                </div>
                <div className="flex gap-3">
                  <a href={p.github} className="flex items-center gap-1.5 text-xs text-secondary font-body hover:text-primary transition-colors">
                    <GitBranch size={13} /> GitHub
                  </a>
                  <a href={p.live} className="flex items-center gap-1.5 text-xs text-secondary font-body hover:text-primary transition-colors">
                    <ExternalLink size={13} /> Live
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section className="text-center py-12 rounded-2xl bg-on-surface animate-fade-up delay-5"
          style={{ background: "linear-gradient(135deg, #1a4a54, #276674)" }}>
          <h2 className="font-headline font-bold text-white text-2xl mb-2 tracking-tight">Let's connect.</h2>
          <p className="text-white/60 font-body text-sm mb-6">Reach out for collaboration or just to say hello.</p>
          <a href="mailto:you@example.com"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-primary font-body font-semibold text-sm
              hover:bg-surface-low transition-all active:scale-95">
            <Mail size={16} /> you@example.com
          </a>
        </section>
      </div>
      <Footer />
    </div>
  );
}

function SectionTitle({ children }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <h2 className="font-headline font-bold text-on-surface text-xl tracking-tight">{children}</h2>
      <div className="flex-1 h-px bg-outline-variant/40" />
    </div>
  );
}

function SocialBtn({ href, icon, label }) {
  return (
    <a href={href} target="_blank" rel="noreferrer"
      className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-surface-container text-secondary text-sm font-body
        hover:bg-surface-high hover:text-on-surface transition-all duration-200">
      {icon} {label}
    </a>
  );
}
