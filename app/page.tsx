"use client";
import { useState, useEffect, useRef } from "react";

export default function Portfolio() {
  const [scrollY, setScrollY] = useState(0);
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${e.clientX - 10}px, ${e.clientY - 10}px)`;
      }
    };
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

  const skills = [
    { name: "UI/UX Design", level: 90 },
    { name: "Web Development", level: 80 },
    { name: "Photography", level: 75 },
    { name: "Branding", level: 85 },
    { name: "Motion Design", level: 70 },
    { name: "Copywriting", level: 78 },
  ];

  const projects = [
    {
      title: "Brand Identity",
      category: "Design",
      year: "2024",
      color: "#FF4D00",
      desc: "Complete visual identity system for a modern tech startup.",
    },
    {
      title: "E-Commerce Platform",
      category: "Development",
      year: "2024",
      color: "#00C2FF",
      desc: "Full-stack online store with seamless checkout experience.",
    },
    {
      title: "Mobile App UI",
      category: "UI/UX",
      year: "2023",
      color: "#FFD600",
      desc: "Intuitive mobile interface for a health & wellness app.",
    },
    {
      title: "Portfolio Sites",
      category: "Design + Dev",
      year: "2023",
      color: "#A259FF",
      desc: "Custom portfolio websites for creative professionals.",
    },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;1,300&display=swap');

        * { margin: 0; padding: 0; box-sizing: border-box; }

        :root {
          --bg: #0A0A0A;
          --fg: #F0EDE6;
          --accent: #FF4D00;
          --muted: #3A3A3A;
          --card: #141414;
        }

        html { scroll-behavior: smooth; }

        body {
        background: var(--bg);
        color: var(--fg);
        font-family: 'DM Sans', sans-serif;
        overflow-x: hidden;
        cursor: none;
        max-width: 100vw;
        word-wrap: break-word;
}

        .cursor {
          position: fixed;
          width: 20px;
          height: 20px;
          background: var(--accent);
          border-radius: 50%;
          pointer-events: none;
          z-index: 9999;
          mix-blend-mode: difference;
          transition: width 0.2s, height 0.2s;
        }

        .noise {
          position: fixed;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E");
          pointer-events: none;
          z-index: 100;
          opacity: 0.4;
        }

        nav {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 50;
          padding: 24px 48px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          transition: background 0.3s;
        }

        nav.scrolled {
          background: rgba(10,10,10,0.9);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid var(--muted);
        }

        .logo {
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: 24px;
          letter-spacing: -1px;
          color: var(--fg);
          text-decoration: none;
        }

        .logo span { color: var(--accent); }

        .nav-links {
          display: flex;
          gap: 40px;
          list-style: none;
        }

        .nav-links a {
          font-size: 13px;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: var(--fg);
          text-decoration: none;
          opacity: 0.6;
          transition: opacity 0.2s;
        }

        .nav-links a:hover { opacity: 1; }

        /* HERO */
        .hero {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 0 48px 80px;
          position: relative;
          overflow: hidden;
        }

        .hero-bg {
          position: absolute;
          inset: 0;
          background: radial-gradient(ellipse 60% 60% at 70% 40%, rgba(255,77,0,0.12) 0%, transparent 70%);
        }

        .hero-line {
          position: absolute;
          top: 0;
          right: 120px;
          width: 1px;
          height: 100%;
          background: linear-gradient(to bottom, transparent, var(--muted), transparent);
          opacity: 0.4;
        }

        .hero-tag {
          font-size: 12px;
          letter-spacing: 4px;
          text-transform: uppercase;
          color: var(--accent);
          margin-bottom: 24px;
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .hero-tag::before {
          content: '';
          display: block;
          width: 40px;
          height: 1px;
          background: var(--accent);
        }

        .hero-title {
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: clamp(64px, 10vw, 140px);
          line-height: 0.92;
          letter-spacing: -4px;
          color: var(--fg);
          margin-bottom: 40px;
        }

        .hero-title .outline {
          -webkit-text-stroke: 1px var(--fg);
          color: transparent;
        }

        .hero-bottom {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
        }

        .hero-desc {
          max-width: 360px;
          font-size: 15px;
          line-height: 1.7;
          opacity: 0.6;
        }

        .hero-cta {
          display: flex;
          align-items: center;
          gap: 16px;
          text-decoration: none;
          color: var(--fg);
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          font-size: 14px;
          letter-spacing: 2px;
          text-transform: uppercase;
          border: 1px solid var(--muted);
          padding: 16px 32px;
          transition: all 0.3s;
        }

        .hero-cta:hover {
          border-color: var(--accent);
          color: var(--accent);
        }

        .scroll-indicator {
          position: absolute;
          right: 48px;
          bottom: 80px;
          writing-mode: vertical-rl;
          font-size: 11px;
          letter-spacing: 3px;
          text-transform: uppercase;
          opacity: 0.3;
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .scroll-indicator::after {
          content: '';
          display: block;
          width: 1px;
          height: 60px;
          background: var(--fg);
          animation: scrollLine 2s ease-in-out infinite;
        }

        @keyframes scrollLine {
          0%, 100% { opacity: 0.3; transform: scaleY(1); }
          50% { opacity: 1; transform: scaleY(0.5); }
        }

        /* SECTIONS */
        section {
          padding: 120px 48px;
        }

        .section-label {
          font-size: 11px;
          letter-spacing: 4px;
          text-transform: uppercase;
          color: var(--accent);
          margin-bottom: 16px;
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .section-label::before {
          content: '';
          display: block;
          width: 30px;
          height: 1px;
          background: var(--accent);
        }

        .section-title {
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: clamp(36px, 5vw, 64px);
          letter-spacing: -2px;
          line-height: 1;
          margin-bottom: 64px;
        }

        /* ABOUT */
        .about-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: center;
        }

        .about-text p {
          font-size: 16px;
          line-height: 1.8;
          opacity: 0.7;
          margin-bottom: 20px;
          overflow-wrap: break-word;
        }

        .about-stats {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2px;
        }

        .stat-card {
          background: var(--card);
          padding: 40px 32px;
          border: 1px solid var(--muted);
        }

        .stat-number {
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: 56px;
          color: var(--accent);
          letter-spacing: -2px;
          line-height: 1;
          margin-bottom: 8px;
        }

        .stat-label {
          font-size: 12px;
          letter-spacing: 2px;
          text-transform: uppercase;
          opacity: 0.5;
        }

        /* SKILLS */
        #skills { background: var(--card); }

        .skills-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 32px;
        }

        .skill-item { }

        .skill-header {
          display: flex;
          justify-content: space-between;
          margin-bottom: 10px;
          font-size: 14px;
          font-weight: 300;
          letter-spacing: 1px;
        }

        .skill-bar {
          height: 2px;
          background: var(--muted);
          position: relative;
          overflow: hidden;
        }

        .skill-fill {
          height: 100%;
          background: var(--accent);
          transition: width 1.5s cubic-bezier(0.16, 1, 0.3, 1);
        }

        /* PROJECTS */
        .projects-list {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .project-item {
          display: grid;
          grid-template-columns: 80px 1fr 1fr 120px;
          align-items: center;
          gap: 40px;
          padding: 32px 0;
          border-bottom: 1px solid var(--muted);
          cursor: pointer;
          transition: all 0.3s;
          position: relative;
          overflow: hidden;
        }

        .project-item::before {
          content: '';
          position: absolute;
          left: 0;
          top: 0;
          width: 0;
          height: 100%;
          background: var(--card);
          transition: width 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          z-index: -1;
        }

        .project-item:hover::before { width: 100%; }

        .project-num {
          font-family: 'Syne', sans-serif;
          font-size: 13px;
          opacity: 0.3;
          letter-spacing: 2px;
        }

        .project-name {
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          font-size: 24px;
          letter-spacing: -0.5px;
        }

        .project-desc {
          font-size: 14px;
          opacity: 0.5;
          line-height: 1.5;
        }

        .project-tag {
          font-size: 11px;
          letter-spacing: 2px;
          text-transform: uppercase;
          padding: 8px 16px;
          border: 1px solid var(--muted);
          text-align: center;
          transition: all 0.3s;
        }

        .project-item:hover .project-tag {
          border-color: var(--accent);
          color: var(--accent);
        }

        /* CONTACT */
        #contact { background: var(--fg); color: var(--bg); }

        #contact .section-label { color: var(--accent); }
        #contact .section-label::before { background: var(--accent); }

        .contact-title {
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: clamp(40px, 7vw, 96px);
          letter-spacing: -4px;
          line-height: 0.92;
          margin-bottom: 64px;
        }

        .contact-title .outline {
          -webkit-text-stroke: 2px var(--bg);
          color: transparent;
        }

        .contact-bottom {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          border-top: 1px solid rgba(10,10,10,0.15);
          padding-top: 40px;
        }

        .contact-email {
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          font-size: 20px;
          color: var(--bg);
          text-decoration: none;
          border-bottom: 2px solid var(--accent);
          padding-bottom: 4px;
        }

        .contact-links {
          display: flex;
          gap: 32px;
        }

        .contact-links a {
          font-size: 12px;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: var(--bg);
          text-decoration: none;
          opacity: 0.5;
          transition: opacity 0.2s;
        }

        .contact-links a:hover { opacity: 1; }

        footer {
          background: var(--bg);
          padding: 32px 48px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-top: 1px solid var(--muted);
        }

        footer p {
          font-size: 12px;
          opacity: 0.3;
          letter-spacing: 1px;
        }

        @media (max-width: 768px) {
          nav { padding: 20px 24px; }
          .nav-links { display: none; }
          .hero { padding: 0 24px 60px; }
          .hero-title { letter-spacing: -2px; }
          .hero-bottom { flex-direction: column; align-items: flex-start; gap: 24px; }
          section { padding: 80px 24px; }
          .about-grid { grid-template-columns: 1fr; gap: 48px; }
          .skills-grid { grid-template-columns: 1fr; }
          .project-item { grid-template-columns: 1fr; gap: 8px; }
          .project-num { display: none; }
          .project-tag { display: none; }
          .contact-title { letter-spacing: -2px; }
          .contact-bottom { flex-direction: column; align-items: flex-start; gap: 24px; }
          footer { flex-direction: column; gap: 12px; text-align: center; }
        }
      `}</style>

      {/* Custom cursor */}
      <div ref={cursorRef} className="cursor" />
      <div className="noise" />

      {/* Nav */}
      <nav className={scrollY > 50 ? "scrolled" : ""}>
        <a href="#home" className="logo">IK<span>.</span></a>
        <ul className="nav-links">
          {["About", "Skills", "Projects", "Contact"].map((item) => (
            <li key={item}>
              <a href={`#${item.toLowerCase()}`}>{item}</a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Hero */}
      <section className="hero" id="home">
        <div className="hero-bg" />
        <div className="hero-line" />
        <div className="hero-tag">Available for work — 2026</div>
        <h1 className="hero-title">
          IK<span className="outline">RAM</span>
          <br />
          <span className="outline">HARIS</span>
        </h1>
        <div className="hero-bottom">
          <p className="hero-desc">
            Creative individual passionate about design, technology, and building things that matter.
          </p>
          <a href="#projects" className="hero-cta">
            View Work →
          </a>
        </div>
        <div className="scroll-indicator">Scroll</div>
      </section>

      {/* About */}
      <section id="about">
        <div className="section-label">About me</div>
        <h2 className="section-title">Who I am</h2>
        <div className="about-grid">
          <div className="about-text">
            <p>
              Hey, I'm Ikram — a curious creator based in Malaysia. I love building beautiful digital experiences and solving problems with a clean, intentional approach.
            </p>
            <p>
              Whether it's designing interfaces, writing code, or crafting a brand story, I bring the same care and attention to every project I take on.
            </p>
            <p>
              When I'm not working, you'll find me exploring new tools, picking up new skills, and figuring out how things work.
            </p>
          </div>
          <div className="about-stats">
            {[
              { num: "3+", label: "Years of Experience" },
              { num: "20+", label: "Projects Completed" },
              { num: "10+", label: "Happy Clients" },
              { num: "∞", label: "Things to Learn" },
            ].map((s) => (
              <div key={s.label} className="stat-card">
                <div className="stat-number">{s.num}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills">
        <div className="section-label">What I do</div>
        <h2 className="section-title">Skills</h2>
        <div className="skills-grid">
          {skills.map((skill) => (
            <div key={skill.name} className="skill-item">
              <div className="skill-header">
                <span>{skill.name}</span>
                <span style={{ opacity: 0.4 }}>{skill.level}%</span>
              </div>
              <div className="skill-bar">
                <div className="skill-fill" style={{ width: `${skill.level}%` }} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects">
        <div className="section-label">My work</div>
        <h2 className="section-title">Projects</h2>
        <div className="projects-list">
          {projects.map((p, i) => (
            <div key={p.title} className="project-item">
              <span className="project-num">0{i + 1}</span>
              <div>
                <div className="project-name">{p.title}</div>
              </div>
              <div className="project-desc">{p.desc}</div>
              <div className="project-tag" style={{ borderColor: p.color, color: p.color }}>
                {p.category}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact">
        <div className="section-label">Get in touch</div>
        <div className="contact-title">
          Let's work<br />
          <span className="outline">together.</span>
        </div>
        <div className="contact-bottom">
          <a href="mailto:ikram@email.com" className="contact-email">
            ikramharis1808@email.com
          </a>
          <div className="contact-links">
            <a href="https://github.com/ikramharis">GitHub</a>
            <a href="https://www.linkedin.com/in/ikram-haris-822328337">LinkedIn</a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <p>© 2025 Ikram Haris. All rights reserved.</p>
        <p>Designed & built with ❤️</p>
      </footer>
    </>
  );
}
