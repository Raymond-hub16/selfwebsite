"use client";

import { useEffect, useRef } from "react";

// ============================================================
// DATA CV - Raymond Manurung
// ============================================================

const profile = {
  name: "Raymond",
  title: "Software Developer",
  tagline: "Building elegant solutions to complex problems",
  about:
    "Passionate Software Developer specializing in application development for web and mobile platforms. I thrive on solving complex problems through code and continuously enhance my skills by exploring the latest tools, technologies, and industry trends. Driven by a commitment to excellence, I design and deliver user-friendly applications that address real-world challenges and contribute to impactful, meaningful projects.",
  email: "raymondmanurung36@gmail.com",
  phone: "0821-2874-5080",
  location: "Kalideres, Jakarta Barat, DKI Jakarta",
  linkedin: "https://www.linkedin.com/in/raymond-manurung-1537661b3",
  github: "https://github.com/Raymond-hub16",
  avatarInitials: "R",
};

const skills = [
  {
    category: "Frontend",
    skills: [
      { name: "HTML / CSS", level: 85 },
      { name: "JavaScript", level: 80 },
      { name: "React.js", level: 70 },
      { name: "Next.js", level: 65 },
      { name: "Tailwind CSS", level: 75 },
      { name: "Bootstrap", level: 80 },
    ],
  },
  {
    category: "Backend",
    skills: [
      { name: "PHP", level: 85 },
      { name: "Java", level: 80 },
      { name: "Python", level: 65 },
      { name: "Laravel", level: 80 },
      { name: "Spring Boot", level: 75 },
      { name: "REST API", level: 85 },
    ],
  },
  {
    category: "Database & Tools",
    skills: [
      { name: "SQL", level: 80 },
      { name: "Git / GitHub", level: 85 },
      { name: "Postman", level: 80 },
      { name: "DBeaver", level: 70 },
      { name: "VS Code", level: 85 },
      { name: "IntelliJ IDEA", level: 75 },
    ],
  },
];

const experiences = [
  {
    role: "Software Developer",
    company: "PT Mastersystem Infotama Tbk",
    period: "July 2025 – Present",
    description:
      "Developing the company's internal software by implementing new features and resolving bugs based on user requirements. Maintaining PHP and Bootstrap-based applications, integrating employee activity data via the Google Calendar API, and automating internal email delivery systems using Cron Jobs.",
    tags: ["PHP", "Bootstrap", "Google Calendar API", "Cron Jobs"],
  },
  {
    role: "Web Developer Intern",
    company: "PT Interskala Mandiri Indonesia",
    period: "February 2024 – August 2024",
    description:
      "Contributed to multiple projects using Laravel, collaborating with a development team to create scalable web solutions. Focused on optimizing performance and ensuring responsive design for improved user experience.",
    tags: ["Laravel", "PHP", "HTML", "CSS", "JavaScript"],
  },
  {
    role: "Back End Developer Intern",
    company: "Gema Inovasi Teknologi",
    period: "February 2023 – February 2024",
    description:
      "Developed and maintained web and mobile projects using Spring Boot, focusing on creating RESTful APIs and web services. Utilized Postman for API testing and validation. Collaborated with senior developers and managed source code using Git.",
    tags: ["Java", "Spring Boot", "REST API", "Postman", "Git"],
  },
];

const certifications = [
  { name: "Java Intermediate", issuer: "SoloLearn", year: "2023", icon: "☕" },
  { name: "SQL Intermediate", issuer: "SoloLearn", year: "2023", icon: "🗄️" },
  { name: "Python Introduction", issuer: "SoloLearn", year: "2023", icon: "🐍" },
  { name: "EF Level 8 – Intermediate (CEFR B1)", issuer: "EF (English First)", year: "2023", icon: "🌐" },
];

const projects = [
  {
    name: "Hospital Management Program",
    description:
      "A Java-based program enabling user input for patient records, facilitating patient list viewing, and managing patients based on their eldest age. Implements Object-Oriented Programming principles and inheritance to enhance functionality and structure.",
    tags: ["Java", "OOP", "Inheritance"],
    github: "https://github.com/Raymond-hub16",
    demo: "#",
    color: "#00d4aa",
  },
  {
    name: "Shopping Website",
    description:
      "A Laravel-based website empowering users to simulate order placements, edit existing orders, and add new orders. Features user authentication (login and registration) for a personalized and secure experience.",
    tags: ["Laravel", "PHP", "MySQL", "Authentication"],
    github: "https://github.com/Raymond-hub16",
    demo: "#",
    color: "#7c6aff",
  },
  {
    name: "Inventory Management",
    description:
      "An inventory management system built with C# using an OOP approach and layered architecture (Presentation, Business Logic, Data Access layers). Data is stored and processed using SQL Server, with full CRUD functionality tested for data integrity.",
    tags: ["C#", "OOP", "SQL Server", "Layered Architecture"],
    github: "https://github.com/Raymond-hub16",
    demo: "#",
    color: "#ff6b6b",
  },
];

// ============================================================
// COMPONENTS
// ============================================================

function Tag({ label }: { label: string }) {
  return (
    <span style={{
      fontSize: "0.75rem",
      padding: "0.3rem 0.75rem",
      borderRadius: "100px",
      background: "rgba(124,106,255,0.12)",
      color: "#7c6aff",
      border: "1px solid rgba(124,106,255,0.2)",
    }}>
      {label}
    </span>
  );
}

// ============================================================
// MAIN PAGE
// ============================================================

export default function Home() {
  const skillCardsRef = useRef<HTMLDivElement[]>([]);
  const revealRefs = useRef<HTMLElement[]>([]);

  useEffect(() => {
    // Scroll reveal
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

    // Skill bar animation
    const barObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.querySelectorAll<HTMLElement>(".skill-fill").forEach((fill) => {
              fill.style.width = fill.dataset.width + "%";
            });
          }
        });
      },
      { threshold: 0.3 }
    );
    document.querySelectorAll(".skill-card").forEach((el) => barObserver.observe(el));

    // Nav highlight on scroll
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll<HTMLAnchorElement>(".nav-links a");
    const handleScroll = () => {
      let current = "";
      sections.forEach((s) => {
        if (window.scrollY >= (s as HTMLElement).offsetTop - 200)
          current = s.getAttribute("id") || "";
      });
      navLinks.forEach((a) => {
        a.style.color =
          a.getAttribute("href") === "#" + current ? "#00d4aa" : "";
      });
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <style>{`
        *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
        :root {
          --bg: #0a0a0f; --bg2: #111118; --bg3: #16161f;
          --surface: #1c1c28; --border: rgba(255,255,255,0.07);
          --text: #e8e8f0; --muted: #7a7a9a;
          --accent: #00d4aa; --accent2: #7c6aff; --accent3: #ff6b6b;
          --grad: linear-gradient(135deg, #00d4aa, #7c6aff);
        }
        html { scroll-behavior: smooth; }
        body { font-family: 'DM Sans', sans-serif; background: var(--bg); color: var(--text); overflow-x: hidden; }
        h1,h2,h3,h4 { font-family: 'Syne', sans-serif; }
        body::before {
          content: ''; position: fixed; inset: 0; z-index: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E");
          pointer-events: none;
        }
        nav {
          position: fixed; top: 0; left: 0; right: 0; z-index: 100;
          padding: 1.2rem 2rem; display: flex; align-items: center; justify-content: space-between;
          background: rgba(10,10,15,0.85); backdrop-filter: blur(18px);
          border-bottom: 1px solid var(--border);
        }
        .nav-logo {
          font-family: 'Syne', sans-serif; font-size: 1.25rem; font-weight: 800;
          background: var(--grad); -webkit-background-clip: text; -webkit-text-fill-color: transparent;
        }
        .nav-links { display: flex; gap: 2rem; list-style: none; }
        .nav-links a {
          color: var(--muted); text-decoration: none;
          font-size: 0.85rem; font-weight: 500; letter-spacing: 0.05em; text-transform: uppercase;
          transition: color .25s;
        }
        .nav-links a:hover { color: var(--accent); }
        section { position: relative; z-index: 1; }
        .container { max-width: 1100px; margin: 0 auto; padding: 0 2rem; }
        .section-label { font-size: 0.75rem; font-weight: 700; letter-spacing: 0.2em; text-transform: uppercase; color: var(--accent); margin-bottom: 0.6rem; }
        .section-title { font-size: clamp(2rem, 4vw, 3rem); font-weight: 800; line-height: 1.1; margin-bottom: 1rem; }
        .section-desc { color: var(--muted); max-width: 520px; line-height: 1.7; margin-bottom: 3.5rem; }
        .divider { width: 48px; height: 3px; background: var(--grad); border-radius: 2px; margin: 1rem 0 1.5rem; }
        @keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.4;transform:scale(1.4)} }
        .reveal { opacity: 0; transform: translateY(30px); transition: opacity .7s ease, transform .7s ease; }
        .reveal.visible { opacity: 1; transform: translateY(0); }
        .skill-fill { height: 100%; border-radius: 4px; background: var(--grad); width: 0; transition: width 1.2s cubic-bezier(0.4,0,0.2,1); }
        @media (max-width: 768px) {
          .hero-inner { grid-template-columns: 1fr !important; }
          .hero-avatar { display: none !important; }
          .contact-inner { grid-template-columns: 1fr !important; }
          .nav-links { display: none !important; }
        }
      `}</style>

      {/* Google Fonts */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&display=swap" rel="stylesheet" />

      {/* NAV */}
      <nav>
        <div className="nav-logo">{profile.name}</div>
        <ul className="nav-links">
          {["skills", "experience", "certifications", "projects", "contact"].map((s) => (
            <li key={s}><a href={`#${s}`}>{s.charAt(0).toUpperCase() + s.slice(1)}</a></li>
          ))}
        </ul>
      </nav>

      {/* HERO */}
      <section id="hero" style={{ minHeight: "100vh", display: "flex", alignItems: "center", padding: "8rem 2rem 4rem", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -200, right: -200, width: 700, height: 700, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,212,170,0.12) 0%, transparent 65%)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: -150, left: -100, width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(124,106,255,0.1) 0%, transparent 65%)", pointerEvents: "none" }} />
        <div className="hero-inner" style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: "4rem", alignItems: "center", width: "100%", maxWidth: 1100, margin: "0 auto" }}>
          <div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "rgba(0,212,170,0.1)", border: "1px solid rgba(0,212,170,0.25)", padding: "0.35rem 1rem", borderRadius: 100, fontSize: "0.8rem", color: "var(--accent)", marginBottom: "1.5rem" }}>
              <span style={{ width: 6, height: 6, background: "var(--accent)", borderRadius: "50%", display: "inline-block", animation: "pulse 2s infinite" }} />
              Available for opportunities
            </div>
            <h1 style={{ fontSize: "clamp(3rem, 7vw, 5.5rem)", fontWeight: 800, lineHeight: 1, letterSpacing: "-0.02em", marginBottom: "0.5rem" }}>{profile.name}</h1>
            <div style={{ fontSize: "clamp(1.2rem, 2.5vw, 1.8rem)", fontWeight: 600, background: "var(--grad)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", marginBottom: "1.5rem" }}>{profile.title}</div>
            <p style={{ color: "var(--muted)", fontSize: "1.05rem", lineHeight: 1.8, maxWidth: 520, marginBottom: "2.5rem" }}>{profile.about}</p>
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              <a href="#contact" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", padding: "0.85rem 1.8rem", borderRadius: 8, fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "0.9rem", textDecoration: "none", background: "var(--grad)", color: "#fff" }}>Get In Touch →</a>
              <a href="#projects" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", padding: "0.85rem 1.8rem", borderRadius: 8, fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "0.9rem", textDecoration: "none", background: "transparent", color: "var(--text)", border: "1px solid var(--border)" }}>View Projects</a>
            </div>
            <div style={{ display: "flex", gap: "2rem", marginTop: "3rem" }}>
              {[
                { num: `${experiences.length}+`, label: "Experiences" },
                { num: `${projects.length}+`, label: "Projects Done" },
                { num: `${certifications.length}`, label: "Certifications" },
              ].map((s) => (
                <div key={s.label}>
                  <div style={{ fontFamily: "Syne, sans-serif", fontSize: "2rem", fontWeight: 800, background: "var(--grad)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{s.num}</div>
                  <div style={{ fontSize: "0.8rem", color: "var(--muted)", marginTop: "0.2rem" }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="hero-avatar" style={{ width: 220, height: 220, borderRadius: 24, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Syne, sans-serif", fontSize: "5rem", fontWeight: 800, background: "var(--grad)", color: "#fff", flexShrink: 0, boxShadow: "0 0 60px rgba(0,212,170,0.2)" }}>
            {profile.avatarInitials}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" style={{ padding: "6rem 2rem", background: "var(--bg2)" }}>
        <div className="container">
          <div className="reveal">
            <p className="section-label">What I Know</p>
            <h2 className="section-title">Skills &<br />Technologies</h2>
            <div className="divider" />
            <p className="section-desc">Technologies and tools I've worked with throughout my career.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "2rem" }}>
            {skills.map((group) => (
              <div key={group.category} className="skill-card reveal" style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 16, padding: "2rem" }}>
                <div style={{ fontFamily: "Syne, sans-serif", fontSize: "1rem", fontWeight: 700, color: "var(--accent)", marginBottom: "1.5rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <span style={{ width: 8, height: 8, background: "var(--accent)", borderRadius: "50%", display: "inline-block" }} />
                  {group.category}
                </div>
                {group.skills.map((skill) => (
                  <div key={skill.name} style={{ marginBottom: "1.2rem" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.4rem" }}>
                      <span style={{ fontSize: "0.9rem", fontWeight: 500 }}>{skill.name}</span>
                      <span style={{ fontSize: "0.8rem", color: "var(--muted)" }}>{skill.level}%</span>
                    </div>
                    <div style={{ height: 4, background: "var(--bg3)", borderRadius: 4, overflow: "hidden" }}>
                      <div className="skill-fill" data-width={skill.level} style={{ width: 0 }} />
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" style={{ padding: "6rem 2rem" }}>
        <div className="container">
          <div className="reveal">
            <p className="section-label">My Journey</p>
            <h2 className="section-title">Work<br />Experience</h2>
            <div className="divider" />
            <p className="section-desc">Companies and roles that have shaped who I am as a developer.</p>
          </div>
          <div style={{ position: "relative", paddingLeft: "2rem", borderLeft: "1px solid" }}>
            {experiences.map((exp, i) => (
              <div key={i} className="reveal" style={{ position: "relative", marginBottom: "2.5rem", background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 16, padding: "2rem" }}>
                <div style={{ position: "absolute", left: "-2.55rem", top: "2rem", width: 10, height: 10, borderRadius: "50%", background: "var(--accent2)", border: "2px solid var(--bg)", boxShadow: "0 0 12px var(--accent2)" }} />
                <div style={{ fontFamily: "Syne, sans-serif", fontSize: "1.2rem", fontWeight: 700, marginBottom: "0.3rem" }}>{exp.role}</div>
                <div style={{ color: "var(--accent)", fontSize: "0.95rem", fontWeight: 500 }}>{exp.company}</div>
                <span style={{ fontSize: "0.8rem", color: "var(--muted)", border: "1px solid var(--border)", borderRadius: 100, padding: "0.2rem 0.7rem", display: "inline-block", margin: "0.7rem 0 1rem" }}>{exp.period}</span>
                <p style={{ color: "var(--muted)", fontSize: "0.95rem", lineHeight: 1.7, marginBottom: "1rem" }}>{exp.description}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                  {exp.tags.map((t) => <Tag key={t} label={t} />)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section id="certifications" style={{ padding: "6rem 2rem", background: "var(--bg2)" }}>
        <div className="container">
          <div className="reveal">
            <p className="section-label">Credentials</p>
            <h2 className="section-title">Certifications</h2>
            <div className="divider" />
            <p className="section-desc">Professional certifications and achievements I've earned.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1.5rem" }}>
            {certifications.map((cert, i) => (
              <div key={i} className="reveal" style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 16, padding: "1.8rem", display: "flex", alignItems: "flex-start", gap: "1rem" }}>
                <div style={{ fontSize: "2rem", flexShrink: 0, width: 52, height: 52, borderRadius: 12, background: "var(--bg3)", display: "flex", alignItems: "center", justifyContent: "center" }}>{cert.icon}</div>
                <div>
                  <div style={{ fontFamily: "Syne, sans-serif", fontSize: "0.95rem", fontWeight: 700, marginBottom: "0.3rem" }}>{cert.name}</div>
                  <div style={{ fontSize: "0.82rem", color: "var(--muted)", marginBottom: "0.5rem" }}>{cert.issuer}</div>
                  <span style={{ fontSize: "0.75rem", color: "var(--accent)", background: "rgba(0,212,170,0.1)", border: "1px solid rgba(0,212,170,0.2)", padding: "0.15rem 0.6rem", borderRadius: 100 }}>{cert.year}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" style={{ padding: "6rem 2rem" }}>
        <div className="container">
          <div className="reveal">
            <p className="section-label">My Work</p>
            <h2 className="section-title">Featured<br />Projects</h2>
            <div className="divider" />
            <p className="section-desc">A selection of projects I've built — from idea to deployment.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.5rem" }}>
            {projects.map((project, i) => (
              <div key={i} className="reveal" style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 16, padding: "2rem", position: "relative", overflow: "hidden", borderTop: `3px solid ${project.color}` }}>
                <div style={{ fontFamily: "Syne, sans-serif", fontSize: "3rem", fontWeight: 800, color: project.color, opacity: 0.12, position: "absolute", top: "1rem", right: "1.5rem", lineHeight: 1 }}>0{i + 1}</div>
                <h3 style={{ fontFamily: "Syne, sans-serif", fontSize: "1.2rem", fontWeight: 700, marginBottom: "0.75rem" }}>{project.name}</h3>
                <p style={{ color: "var(--muted)", fontSize: "0.9rem", lineHeight: 1.7, marginBottom: "1.5rem" }}>{project.description}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "1.5rem" }}>
                  {project.tags.map((t) => <Tag key={t} label={t} />)}
                </div>
                <div style={{ display: "flex", gap: "0.75rem" }}>
                  <a href={project.github} style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--muted)", textDecoration: "none" }}>↗ GitHub</a>
                  {project.demo !== "#" && <a href={project.demo} style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--muted)", textDecoration: "none" }}>↗ Live Demo</a>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ padding: "6rem 2rem", background: "var(--bg2)" }}>
        <div className="container">
          <div className="reveal">
            <p className="section-label">Get In Touch</p>
            <h2 className="section-title">Contact Me</h2>
            <div className="divider" />
            <p className="section-desc">Have a project in mind? Let's talk and build something great together.</p>
          </div>
          <div className="contact-inner" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "start" }}>
            <div className="reveal">
              {[
                { icon: "✉️", label: "Email", value: profile.email, href: `mailto:${profile.email}` },
                { icon: "📱", label: "Phone", value: profile.phone, href: `tel:${profile.phone}` },
                { icon: "📍", label: "Location", value: profile.location, href: undefined },
                { icon: "💼", label: "LinkedIn", value: "linkedin.com/in/raymond-manurung", href: profile.linkedin },
                { icon: "🐙", label: "GitHub", value: "github.com/Raymond-hub16", href: profile.github },
              ].map((item) => (
                <a key={item.label} href={item.href ?? "#"} style={{ display: "flex", alignItems: "center", gap: "1rem", padding: "1.2rem", borderRadius: 12, background: "var(--surface)", border: "1px solid var(--border)", marginBottom: "1rem", textDecoration: "none", color: "var(--text)" }}>
                  <div style={{ width: 44, height: 44, borderRadius: 10, background: "rgba(0,212,170,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.2rem", flexShrink: 0 }}>{item.icon}</div>
                  <div>
                    <div style={{ fontSize: "0.75rem", color: "var(--muted)", marginBottom: "0.15rem" }}>{item.label}</div>
                    <div style={{ fontWeight: 500, fontSize: "0.95rem" }}>{item.value}</div>
                  </div>
                </a>
              ))}
            </div>
            <div className="reveal" style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {[
                { label: "Your Name", type: "text", placeholder: "John Doe" },
                { label: "Email Address", type: "email", placeholder: "john@email.com" },
                { label: "Subject", type: "text", placeholder: "Project Collaboration" },
              ].map((f) => (
                <div key={f.label} style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                  <label style={{ fontSize: "0.82rem", color: "var(--muted)", fontWeight: 500 }}>{f.label}</label>
                  <input type={f.type} placeholder={f.placeholder} style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 10, padding: "0.9rem 1rem", color: "var(--text)", fontFamily: "DM Sans, sans-serif", fontSize: "0.95rem", outline: "none" }} />
                </div>
              ))}
              <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                <label style={{ fontSize: "0.82rem", color: "var(--muted)", fontWeight: 500 }}>Message</label>
                <textarea placeholder="Tell me about your project..." style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 10, padding: "0.9rem 1rem", color: "var(--text)", fontFamily: "DM Sans, sans-serif", fontSize: "0.95rem", outline: "none", resize: "none", height: 130 }} />
              </div>
              <button style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", padding: "0.85rem 1.8rem", borderRadius: 8, fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "0.9rem", background: "var(--grad)", color: "#fff", border: "none", cursor: "pointer", width: "100%" }}>
                Send Message →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ textAlign: "center", padding: "2.5rem", borderTop: "1px solid var(--border)", color: "var(--muted)", fontSize: "0.85rem" }}>
        <p>Designed & built by <span style={{ color: "var(--accent)" }}>{profile.name}</span> · Next.js · {profile.location}</p>
      </footer>
    </>
  );
}
