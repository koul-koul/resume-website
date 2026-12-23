import { useEffect, useRef, useState } from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import {
  ArrowUpRight,
  Briefcase,
  Code2,
  Download,
  ExternalLink,
  Film,
  Github,
  GraduationCap,
  Lock,
  Mail,
  MapPin,
  Moon,
  Play,
  Snowflake,
  Sparkles,
  Sun,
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
import { GiftUnwrap } from './components/GiftUnwrap';
import './App.css';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const;

type ThemeMode = 'light' | 'dark' | 'christmas';

const SNOWFLAKES = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  left: `${(i * 41 + 7) % 100}%`,
  size: `${2.5 + (i % 4) * 1.4}px`,
  duration: `${8 + (i % 7) * 1.9}s`,
  delay: `-${(i * 1.3) % 12}s`,
  opacity: 0.25 + (i % 4) * 0.15,
}));

const TREE_DOODLES = [
  { id: 1, top: '12%', left: '4%', scale: 1.05, rotate: -6, delay: '0s' },
  { id: 2, top: '16%', right: '5%', scale: 1.25, rotate: 5, delay: '0.8s' },
  { id: 3, top: '44%', left: '2.5%', scale: 0.9, rotate: 4, delay: '1.4s' },
  { id: 4, top: '52%', right: '4%', scale: 1.1, rotate: -5, delay: '0.4s' },
  { id: 5, top: '76%', left: '6%', scale: 1.2, rotate: -4, delay: '1.8s' },
  { id: 6, top: '80%', right: '7%', scale: 0.95, rotate: 7, delay: '1.1s' },
];

export default function App() {
  const [activeNav, setActiveNav] = useState<string>('about');
  const [showThemeHint, setShowThemeHint] = useState<boolean>(true);
  const [unwrapping, setUnwrapping] = useState<boolean>(false);
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = window.localStorage.getItem('resume-theme');
      if (saved === 'dark' || saved === 'christmas' || saved === 'light') return saved;
      return 'light';
    } catch {
      return 'light';
    }
  });
  const reelSectionRef = useRef<HTMLElement | null>(null);
  const reelVideoRef = useRef<HTMLVideoElement | null>(null);
  const cursorGlowRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem('resume-theme', theme);
    } catch {
      /* ignore storage errors */
    }
  }, [theme]);

  const handleSelectTheme = (next: ThemeMode) => {
    if (next === 'christmas' && theme !== 'christmas') {
      setUnwrapping(true);
      window.setTimeout(() => setTheme('christmas'), 140);
      return;
    }
    setUnwrapping(false);
    setTheme(next);
  };

  // Sync top navigation highlight smoothly as the user scrolls through sections
  useEffect(() => {
    const ids = NAV_ITEMS.map((item) => item.id);
    let rafId = 0;

    const updateActive = () => {
      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      if (scrollBottom >= docHeight - 60) {
        setActiveNav(ids[ids.length - 1]);
        return;
      }

      const probeY = window.innerHeight * 0.34;
      let current: string = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= probeY) {
          current = id;
        }
      }
      setActiveNav(current);
    };

    const onScroll = () => {
      window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(updateActive);
    };

    updateActive();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Hide the "you can switch themes" doodle once the user scrolls past #about
  useEffect(() => {
    const aboutEl = document.getElementById('about');
    if (!aboutEl) return;
    const observer = new IntersectionObserver(
      ([entry]) => setShowThemeHint(entry.isIntersecting),
      { threshold: 0.2 }
    );
    observer.observe(aboutEl);
    return () => observer.disconnect();
  }, []);

  // Subtle, smooth cursor-following ambient tint (desktop pointers only)
  useEffect(() => {
    const el = cursorGlowRef.current;
    if (!el) return;
    if (window.matchMedia('(pointer: coarse), (prefers-reduced-motion: reduce)').matches) return;

    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.35;
    let curX = targetX;
    let curY = targetY;
    let rafId = 0;

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const tick = () => {
      curX += (targetX - curX) * 0.11;
      curY += (targetY - curY) * 0.11;
      el.style.setProperty('--cx', `${curX.toFixed(1)}px`);
      el.style.setProperty('--cy', `${curY.toFixed(1)}px`);
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleWatchReel = () => {
    setActiveNav('projects');
    reelSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    const v = reelVideoRef.current;
    if (v) {
      v.play().catch(() => {
        /* autoplay with sound may require a direct click on the player */
      });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <GiftUnwrap active={unwrapping} onComplete={() => setUnwrapping(false)} />
      <div className="resume-shell">
        {/* Scroll progress bar */}
        <motion.div className="scroll-progress" style={{ scaleX: smoothProgress }} />

        {/* Soft atmospheric background + subtle cursor glow + optional snow in Christmas mode */}
        <div className="ambient-bg" aria-hidden="true">
          <div ref={cursorGlowRef} className="cursor-glow" />
          {theme === 'christmas' && (
            <>
              <div className="xmas-trees-layer">
                {TREE_DOODLES.map((t) => (
                  <svg
                    key={t.id}
                    className="xmas-tree-doodle"
                    width="88"
                    height="112"
                    viewBox="0 0 88 112"
                    fill="none"
                    style={{
                      top: t.top,
                      left: 'left' in t ? t.left : undefined,
                      right: 'right' in t ? t.right : undefined,
                      transform: `scale(${t.scale}) rotate(${t.rotate}deg)`,
                      animationDelay: t.delay,
                    }}
                  >
                    {/* Tiny star topper */}
                    <path
                      d="M44 4L46.3 10.6L53 11.4L47.8 15.8L49.4 22.4L44 18.7L38.6 22.4L40.2 15.8L35 11.4L41.7 10.6L44 4Z"
                      stroke="rgba(229, 193, 88, 0.72)"
                      strokeWidth="1.6"
                      strokeLinejoin="round"
                    />
                    {/* Hand-drawn pine tiers */}
                    <path
                      d="M44 22L24 47H34L17 70H31L12 94H76L57 70H71L54 47H64L44 22Z"
                      stroke="rgba(229, 193, 88, 0.34)"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    {/* Subtle garland zig-zag */}
                    <path
                      d="M32 52C38 56 48 56 56 50M24 76C34 82 52 82 64 74"
                      stroke="rgba(229, 83, 97, 0.4)"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                    />
                    {/* Trunk */}
                    <path
                      d="M39 94V106H49V94"
                      stroke="rgba(229, 193, 88, 0.3)"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ))}
              </div>
              <div className="snow-layer">
              {SNOWFLAKES.map((flake) => (
                <span
                  key={flake.id}
                  className="snowflake"
                  style={{
                    left: flake.left,
                    width: flake.size,
                    height: flake.size,
                    opacity: flake.opacity,
                    animationDuration: flake.duration,
                    animationDelay: flake.delay,
                  }}
                />
              ))}
            </div>
            </>
          )}
          <div className="aurora aurora--cyan" />
          <div className="aurora aurora--violet" />
          <div className="aurora aurora--emerald" />
          <div className="ambient-grid" />
        </div>

        {/* Top shelf: floating nav + separate sliding theme toggle to its right */}
        <div className="top-shelf">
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

          {/* Separate 3-way sliding theme switch: Light · Dark · Christmas */}
          <div className="theme-toggle-wrap">
            <div
              className={`theme-toggle theme-toggle--${theme}`}
              role="radiogroup"
              aria-label="Color theme"
            >
              <span className="theme-toggle__thumb" aria-hidden="true" />
              <button
                type="button"
                role="radio"
                aria-checked={theme === 'light'}
                aria-label="Light mode"
                title="Light mode"
                className={`theme-toggle__btn theme-toggle__btn--sun ${theme === 'light' ? 'is-active' : ''}`}
                onClick={() => handleSelectTheme('light')}
              >
                <Sun size={14} strokeWidth={2.2} />
              </button>
              <button
                type="button"
                role="radio"
                aria-checked={theme === 'dark'}
                aria-label="Dark mode"
                title="Dark mode"
                className={`theme-toggle__btn theme-toggle__btn--moon ${theme === 'dark' ? 'is-active' : ''}`}
                onClick={() => handleSelectTheme('dark')}
              >
                <Moon size={14} strokeWidth={2.2} />
              </button>
              <button
                type="button"
                role="radio"
                aria-checked={theme === 'christmas'}
                aria-label="Christmas theme"
                title="Christmas theme"
                className={`theme-toggle__btn theme-toggle__btn--xmas ${theme === 'christmas' ? 'is-active' : ''}`}
                onClick={() => handleSelectTheme('christmas')}
              >
                <Snowflake size={14} strokeWidth={2.2} />
              </button>
            </div>
            <div className={`theme-doodle ${showThemeHint ? '' : 'theme-doodle--hidden'}`} aria-hidden="true">
              <svg
                className="theme-doodle__arrow"
                width="32"
                height="26"
                viewBox="0 0 32 26"
                fill="none"
              >
                <path
                  className="theme-doodle__stroke"
                  d="M5 23C16 21 23 15 24 4"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <path
                  className="theme-doodle__head"
                  d="M19 8.5L24.2 3.2L28.5 9.2"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="theme-doodle__label">you can switch themes</span>
            </div>
          </div>
        </div>

        <main id="top" className="resume-main">
          {/* HERO */}
          <section id="about" className="hero">
            <div className={`hero-grid ${RESUME_PROFILE.photoUrl ? 'hero-grid--with-photo' : ''}`}>
              <div className="hero-content">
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
                  <span className="meta-chip">
                    <User size={14} />
                    Age: <strong>{RESUME_PROFILE.age}</strong>
                  </span>
                  <span className="meta-chip">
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
                    className="btn btn--github"
                  >
                    <Github size={16} />
                    <span>GitHub · @{RESUME_PROFILE.handle}</span>
                    <ArrowUpRight size={15} />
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
              </div>

              {RESUME_PROFILE.photoUrl && (
                <motion.div
                  className="hero-portrait"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.75, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                  aria-hidden="true"
                >
                  <div className="hero-portrait__glow" />
                  <img
                    src={RESUME_PROFILE.photoUrl}
                    alt={`${RESUME_PROFILE.fullName} portrait`}
                    className="hero-portrait__img"
                  />
                </motion.div>
              )}
            </div>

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
                      {project.videoUrl && (
                        <button
                          type="button"
                          onClick={handleWatchReel}
                          className="proj-btn proj-btn--live"
                          style={{
                            borderColor: `${project.accent}66`,
                            color: project.accent,
                            cursor: 'pointer',
                          }}
                        >
                          <Play size={14} />
                          Watch Promo Reel
                        </button>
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

          {/* MOTION REEL SHOWCASE */}
          <section ref={reelSectionRef} id="motion-reel" className="section">
            <motion.div
              className="reel-showcase"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="reel-showcase__copy">
                <span className="reel-eyebrow-pill">
                  <Film size={14} />
                  Programmatic Motion Reel
                </span>
                <h2>I Make Product &amp; Promo Videos Like This</h2>
                <p>
                  Clean, scroll-stopping motion reels built for Instagram Reels, Shorts,
                  and product launches—custom animated from scratch instead of using
                  templates.
                </p>
                <p className="reel-showcase__sub">
                  Smooth transitions, animated UI mockups, synced voiceover, and crisp
                  sound effects, all timed to the beat. Shown here with a sample ad made
                  for my <strong>Stream Clipper</strong> app.
                </p>
                <div className="reel-showcase__specs">
                  <span className="stack-pill">9:16 Reels &amp; Shorts</span>
                  <span className="stack-pill">Product Launch Ads</span>
                  <span className="stack-pill">Custom UI Animation</span>
                  <span className="stack-pill">Voiceover &amp; SFX</span>
                  <span className="stack-pill">Built with Remotion</span>
                </div>
                <div className="reel-showcase__actions">
                  <button
                    type="button"
                    className="btn btn--primary"
                    onClick={() => {
                      const v = reelVideoRef.current;
                      if (!v) return;
                      v.muted = false;
                      v.play().catch(() => {});
                    }}
                  >
                    <Play size={16} />
                    Watch with Sound
                  </button>
                  <a
                    href="https://github.com/koul-koul/stream-clipper"
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn--ghost"
                  >
                    <Github size={16} />
                    View Sample App
                  </a>
                </div>
              </div>

              <div className="reel-showcase__player">
                <div className="reel-phone-glow" aria-hidden="true" />
                <div className="reel-phone">
                  <video
                    ref={reelVideoRef}
                    src="./videos/stream-clipper-reel.mp4"
                    poster="./videos/stream-clipper-poster.png"
                    controls
                    playsInline
                    preload="metadata"
                    aria-label="Stream Clipper 9:16 programmatic promo Reel"
                  />
                </div>
              </div>
            </motion.div>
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
                  <ul className="skill-tags">
                    {group.items.map((skill) => (
                      <li key={skill.name} className="skill-tag-item">
                        <span>{skill.name}</span>
                        <span className="skill-tag-dot" aria-hidden="true" />
                      </li>
                    ))}
                  </ul>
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
                Built cleanly with React, TypeScript &amp; Framer Motion—feel free to reach out
                for collaborations, internships, or custom motion reel projects.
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
          <div className="resume-footer__meta">
            <span>© 2026 {RESUME_PROFILE.fullName}</span>
            <span>Built with React, TypeScript &amp; Framer Motion</span>
          </div>
          <a
            href="https://github.com/koul-koul/resume-website"
            target="_blank"
            rel="noreferrer"
            className="footer-source-btn"
          >
            <Github size={16} />
            <span>View Resume Source Code</span>
            <ArrowUpRight size={15} />
          </a>
        </footer>
      </div>

      {/* Dedicated clean, single-page ATS-friendly resume rendered ONLY when printing / saving PDF */}
      <article className="print-resume" aria-hidden="true">
        <header className="pr-header">
          <div>
            <h1>{RESUME_PROFILE.fullName}</h1>
            <p className="pr-headline">{RESUME_PROFILE.headline}</p>
          </div>
          <div className="pr-contact">
            <span>Age {RESUME_PROFILE.age} · {RESUME_PROFILE.location}</span>
            <span>{RESUME_PROFILE.email}</span>
            <span>github.com/{RESUME_PROFILE.handle}</span>
          </div>
        </header>

        <section className="pr-section">
          <h2>Summary</h2>
          <p className="pr-text">{RESUME_PROFILE.summary}</p>
        </section>

        <section className="pr-section">
          <h2>Selected Projects</h2>
          {FEATURED_PROJECTS.map((project) => (
            <div key={project.id} className="pr-item">
              <div className="pr-item__head">
                <strong>
                  {project.title} — <span className="pr-muted">{project.tagline}</span>
                </strong>
                <span className="pr-meta">{project.year}</span>
              </div>
              <p className="pr-repo">{project.repoUrl.replace('https://', '')}</p>
              <ul>
                {project.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
              <p className="pr-stack">Stack: {project.stack.join(' · ')}</p>
            </div>
          ))}
        </section>

        <section className="pr-section">
          <h2>Skills &amp; Tools</h2>
          <div className="pr-skills">
            {SKILL_GROUPS.map((group) => (
              <div key={group.category}>
                <strong>{group.category}</strong>
                <p>{group.items.map((s) => s.name).join(' · ')}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="pr-two-col">
          <section className="pr-section">
            <h2>Experience</h2>
            {EXPERIENCE_ITEMS.filter((e) => !e.isPlaceholder).map((item, i) => (
              <div key={i} className="pr-item">
                <div className="pr-item__head">
                  <strong>{item.role}</strong>
                  <span className="pr-meta">{item.period}</span>
                </div>
                <p className="pr-muted">{item.org} · {item.location}</p>
                <p className="pr-text">{item.summary}</p>
              </div>
            ))}
          </section>

          <section className="pr-section">
            <h2>Education</h2>
            {EDUCATION_ITEMS.map((item, i) => (
              <div key={i} className="pr-item">
                <div className="pr-item__head">
                  <strong>{item.role}</strong>
                  <span className="pr-meta">{item.period}</span>
                </div>
                <p className="pr-muted">{item.org} · {item.location}</p>
                <p className="pr-text">{item.summary}</p>
              </div>
            ))}
          </section>
        </div>
      </article>
    </MotionConfig>
  );
}
