import { useState } from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import {
  ArrowUpRight,
  Briefcase,
  Code2,
  Download,
  ExternalLink,
  Github,
  GraduationCap,
  Lock,
  Mail,
  MapPin,
  Sparkles,
  User,
} from 'lucide-react';
import {
  EDUCATION_ITEMS,
  EXPERIENCE_ITEMS,
  FEATURED_PROJECTS,
  RESUME_PROFILE,
  SKILL_GROUPS,
} from './data/resume';
import { SpotlightCard } from './components/SpotlightCard';
import './App.css';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const;

export default function App() {
  const [activeNav, setActiveNav] = useState<string>('about');
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <MotionConfig reducedMotion="user">
      <div className="resume-shell">
        {/* Scroll progress bar */}
        <motion.div className="scroll-progress" style={{ scaleX: smoothProgress }} />

        {/* Ambient aurora orbs */}
        <div className="ambient-bg" aria-hidden="true">
          <div className="aurora aurora--cyan" />
          <div className="aurora aurora--violet" />
          <div className="aurora aurora--emerald" />
          <div className="ambient-grid" />
        </div>

        {/* Floating glass navigation */}
        <nav className="floating-nav" aria-label="Resume sections">
          <a
            href="#top"
            className="floating-nav__brand"
            onClick={() => setActiveNav('about')}
          >
            <span className="brand-dot" />
            TK
          </a>
          <div className="floating-nav__links">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setActiveNav(item.id)}
                className={`floating-nav__link ${
                  activeNav === item.id ? 'floating-nav__link--active' : ''
                }`}
              >
                {activeNav === item.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="floating-nav__pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span>{item.label}</span>
              </a>
            ))}
          </div>
          <button
            type="button"
            className="floating-nav__pdf"
            onClick={() => window.print()}
            title="Print or save as PDF"
          >
            <Download size={14} />
            <span>PDF</span>
          </button>
        </nav>

        <main id="top" className="resume-main">
          {/* HERO */}
          <section id="about" className="hero">
            <motion.div
              className="hero-badge"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
            >
              <Sparkles size={14} />
              <span>{RESUME_PROFILE.availability}</span>
            </motion.div>

            <motion.h1
              className="hero-name"
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              {RESUME_PROFILE.fullName}
            </motion.h1>

            <motion.p
              className="hero-headline"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            >
              {RESUME_PROFILE.headline}
            </motion.p>

            <motion.p
              className="hero-sub"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
            >
              {RESUME_PROFILE.subheadline}
            </motion.p>

            {/* Quick Resume Snapshot */}
            <motion.div
              className="profile-meta-strip"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.32 }}
            >
              <span className="meta-chip meta-chip--placeholder">
                <User size={14} />
                Age: <strong>{RESUME_PROFILE.age}</strong>
              </span>
              <span className="meta-chip meta-chip--placeholder">
                <MapPin size={14} />
                <strong>{RESUME_PROFILE.location}</strong>
              </span>
              <a
                href={RESUME_PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="meta-chip meta-chip--link"
              >
                <Github size={14} />
                <span>@{RESUME_PROFILE.handle}</span>
              </a>
              <a
                href={`mailto:${RESUME_PROFILE.email}`}
                className="meta-chip meta-chip--link"
              >
                <Mail size={14} />
                <span>{RESUME_PROFILE.email}</span>
              </a>
            </motion.div>

            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <a href="#projects" className="btn btn--primary">
                Explore Featured Work
                <ArrowUpRight size={16} />
              </a>
              <a
                href={RESUME_PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn--secondary"
              >
                <Github size={16} />
                View GitHub
              </a>
              <button
                type="button"
                className="btn btn--ghost"
                onClick={() => window.print()}
              >
                <Download size={16} />
                Download Resume PDF
              </button>
            </motion.div>

            <motion.div
              className="about-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.48 }}
            >
              <span className="eyebrow">Profile Summary</span>
              <p>{RESUME_PROFILE.summary}</p>
            </motion.div>
          </section>

          {/* FEATURED PROJECTS */}
          <section id="projects" className="section">
            <motion.div
              className="section-head"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
            >
              <span className="eyebrow">
                <Code2 size={14} />
                Selected GitHub Projects
              </span>
              <h2>Built &amp; Shipped</h2>
              <p>Direct links to the repositories behind my featured engineering work.</p>
            </motion.div>

            <div className="projects-grid">
              {FEATURED_PROJECTS.map((project, idx) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.55, delay: idx * 0.12 }}
                >
                  <SpotlightCard accent={project.accent} className="project-card">
                    <div className="project-card__top">
                      <span
                        className="project-card__lang"
                        style={{ color: project.accent, borderColor: `${project.accent}55` }}
                      >
                        {project.language} • {project.year}
                      </span>
                      <span
                        className={`project-card__vis ${
                          project.visibility === 'PRIVATE'
                            ? 'project-card__vis--private'
                            : 'project-card__vis--public'
                        }`}
                      >
                        {project.visibility === 'PRIVATE' && <Lock size={11} />}
                        {project.visibility === 'PRIVATE' ? 'Private Repo' : 'Public Repo'}
                      </span>
                    </div>

                    <h3 className="project-card__title">{project.title}</h3>
                    <p className="project-card__tagline" style={{ color: project.accent }}>
                      {project.tagline}
                    </p>
                    <p className="project-card__desc">{project.description}</p>

                    <ul className="project-card__highlights">
                      {project.highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>

                    <div className="project-card__stack">
                      {project.stack.map((tech) => (
                        <span key={tech} className="stack-pill">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="project-card__links">
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="proj-btn proj-btn--repo"
                      >
                        <Github size={15} />
                        View GitHub Repo
                        <ArrowUpRight size={14} />
                      </a>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="proj-btn proj-btn--live"
                          style={{
                            borderColor: `${project.accent}66`,
                            color: project.accent,
                          }}
                        >
                          <ExternalLink size={14} />
                          Live Demo
                        </a>
                      )}
                    </div>

                    {project.visibility === 'PRIVATE' && (
                      <p className="project-card__private-note">
                        Note: This repository is currently set to private on GitHub. Switch it
                        to public whenever you want recruiters to browse the code directly.
                      </p>
                    )}
                  </SpotlightCard>
                </motion.div>
              ))}
            </div>
          </section>

          {/* SKILLS */}
          <section id="skills" className="section">
            <motion.div
              className="section-head"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
            >
              <span className="eyebrow">Technical Stack</span>
              <h2>Skills &amp; Tools</h2>
              <p>Core technologies reflected across my active GitHub repositories.</p>
            </motion.div>

            <div className="skills-grid">
              {SKILL_GROUPS.map((group, gIdx) => (
                <motion.div
                  key={group.category}
                  className="glass-panel"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: gIdx * 0.1 }}
                >
                  <h3 className="panel-title">{group.category}</h3>
                  <div className="skill-list">
                    {group.items.map((skill) => (
                      <div key={skill.name} className="skill-row">
                        <div className="skill-row__head">
                          <span>{skill.name}</span>
                          <span className="skill-row__pct">{skill.level}%</span>
                        </div>
                        <div className="skill-track">
                          <motion.div
                            className="skill-fill"
                            initial={{ width: '0%' }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true, amount: 0.4 }}
                            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* EXPERIENCE & EDUCATION */}
          <div className="split-sections">
            <section id="experience" className="section">
              <motion.div
                className="section-head section-head--compact"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45 }}
              >
                <span className="eyebrow">
                  <Briefcase size={14} />
                  Career
                </span>
                <h2>Experience</h2>
              </motion.div>

              <div className="timeline">
                {EXPERIENCE_ITEMS.map((item, idx) => (
                  <motion.div
                    key={`${item.period}-${idx}`}
                    className={`timeline-card ${item.isPlaceholder ? 'timeline-card--placeholder' : ''}`}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                  >
                    <div className="timeline-card__head">
                      <span className="timeline-period">{item.period}</span>
                      {item.isPlaceholder && (
                        <span className="placeholder-tag">Editable Slot</span>
                      )}
                    </div>
                    <h3>{item.role}</h3>
                    <p className="timeline-org">
                      {item.org} • {item.location}
                    </p>
                    <p className="timeline-summary">{item.summary}</p>
                  </motion.div>
                ))}
              </div>
            </section>

            <section id="education" className="section">
              <motion.div
                className="section-head section-head--compact"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45 }}
              >
                <span className="eyebrow">
                  <GraduationCap size={14} />
                  Academics
                </span>
                <h2>Education</h2>
              </motion.div>

              <div className="timeline">
                {EDUCATION_ITEMS.map((item, idx) => (
                  <motion.div
                    key={`${item.period}-${idx}`}
                    className={`timeline-card ${item.isPlaceholder ? 'timeline-card--placeholder' : ''}`}
                    initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                  >
                    <div className="timeline-card__head">
                      <span className="timeline-period">{item.period}</span>
                      {item.isPlaceholder && (
                        <span className="placeholder-tag">Editable Slot</span>
                      )}
                    </div>
                    <h3>{item.role}</h3>
                    <p className="timeline-org">
                      {item.org} • {item.location}
                    </p>
                    <p className="timeline-summary">{item.summary}</p>
                  </motion.div>
                ))}
              </div>
            </section>
          </div>

          {/* CONTACT */}
          <section id="contact" className="section contact-section">
            <motion.div
              className="contact-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55 }}
            >
              <span className="eyebrow">Get In Touch</span>
              <h2>Let&apos;s Build Something Great</h2>
              <p>
                Ready to add your real age, education, experience, and links whenever you share
                them—everything lives cleanly inside <code>src/data/resume.ts</code>.
              </p>
              <div className="contact-cta-group">
                <a href={`mailto:${RESUME_PROFILE.email}`} className="btn btn--primary">
                  <Mail size={16} />
                  {RESUME_PROFILE.email}
                </a>
                <a
                  href={RESUME_PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn--secondary"
                >
                  <Github size={16} />
                  github.com/{RESUME_PROFILE.handle}
                </a>
              </div>
            </motion.div>
          </section>
        </main>

        <footer className="resume-footer">
          <span>© 2026 {RESUME_PROFILE.fullName}</span>
          <span>
            Built with React, TypeScript &amp; Framer Motion ·{' '}
            <a
              href="https://github.com/koul-koul/resume-website"
              target="_blank"
              rel="noreferrer"
              style={{ color: 'var(--cyan)', textDecoration: 'underline' }}
            >
              View Resume Source Code
            </a>
          </span>
        </footer>
      </div>
    </MotionConfig>
  );
}
