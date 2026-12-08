import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Cpu, Layers, Shield, Sparkles, Terminal } from "lucide-react";
import { PROJECTS } from "../data/portfolioData";

const SPOTLIGHT_PROJECTS = PROJECTS.slice(0, 4);

export default function HeroShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SPOTLIGHT_PROJECTS.length);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  const activeProject = SPOTLIGHT_PROJECTS[activeIndex];

  return (
    <motion.div
      className="hero-showcase-wrap"
      initial={{ opacity: 0, scale: 0.94, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.75, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div
        className="showcase-float-pill pill-top"
        animate={{ y: [0, -9, 0] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <Shield size={13} aria-hidden="true" />
        <span>AWS · Docker · CI/CD</span>
      </motion.div>

      <div className="hero-showcase-card glass-card">
        {/* Animated neon sweep beam */}
        <motion.div
          className="showcase-sweep-beam"
          aria-hidden="true"
          animate={{ x: ["-120%", "220%"] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut", repeatDelay: 1.4 }}
        />

        <div className="showcase-header">
          <span className="showcase-title">
            <Terminal size={13} aria-hidden="true" />
            <span>FEATURED BUILD SPOTLIGHT</span>
          </span>
          <span className="showcase-live-badge">
            <span className="live-pulse-dot" />
            ACTIVE
          </span>
        </div>

        {/* Animated cycling featured project preview */}
        <div className="showcase-stage">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProject.title}
              className="showcase-project-slide"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="slide-top-row">
                <span className="slide-category">
                  {activeProject.number} · {activeProject.category}
                </span>
                <a
                  href={activeProject.github}
                  target="_blank"
                  rel="noreferrer"
                  className="slide-open-link"
                  aria-label={`Open ${activeProject.title} on GitHub`}
                >
                  <span>Repo</span>
                  <ArrowUpRight size={13} />
                </a>
              </div>

              <h3>{activeProject.title}</h3>
              <p className="slide-tagline">{activeProject.tagline}</p>
              <p className="slide-desc">{activeProject.description}</p>

              <div className="slide-tech-row">
                {activeProject.tech.slice(0, 5).map((item) => (
                  <span key={item} className="tech-chip">
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Progress indicator dots */}
        <div className="showcase-dots-bar" role="tablist" aria-label="Featured project slides">
          {SPOTLIGHT_PROJECTS.map((proj, idx) => (
            <button
              key={proj.title}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              aria-label={`Show ${proj.title}`}
              className={`showcase-dot-btn ${idx === activeIndex ? "is-active" : ""}`}
              onClick={() => setActiveIndex(idx)}
            >
              {idx === activeIndex && (
                <motion.span
                  className="dot-progress-fill"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 3.1, ease: "linear" }}
                />
              )}
            </button>
          ))}
        </div>

        <div className="showcase-footer">
          <span>
            <Layers size={12} aria-hidden="true" />
            10+ Projects Shipped
          </span>
          <span>
            <Cpu size={12} aria-hidden="true" />
            SVCE Bengaluru · 2024–2028
          </span>
        </div>
      </div>

      <motion.div
        className="showcase-float-pill pill-bottom"
        animate={{ y: [0, 9, 0] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <Sparkles size={13} aria-hidden="true" />
        <span>React · Rust · Kotlin · Motion</span>
      </motion.div>
    </motion.div>
  );
}
