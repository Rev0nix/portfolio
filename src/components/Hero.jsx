import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownRight, MapPin, Sparkles, Terminal } from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import HeroShowcase from "./HeroShowcase";
import Magnetic from "./Magnetic";
import { HERO_STATS, PROFILE } from "../data/portfolioData";
import "./Hero.css";

const CYCLING_ROLES = [
  "Full-Stack Developer",
  "Aspiring DevOps Engineer",
  "Cloud & Security Builder",
  "Creative Video Editor",
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % CYCLING_ROLES.length);
    }, 2400);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="hero-section" id="top">
      {/* Animated Neon Aurora & Motion Lines */}
      <div className="hero-motion-bg" aria-hidden="true">
        <div className="aurora-blob blob-crimson" />
        <div className="aurora-blob blob-cyan" />
        <div className="aurora-blob blob-violet" />
        <div className="motion-beam beam-one" />
        <div className="motion-beam beam-two" />
      </div>

      <div className="hero-container">
        <motion.div
          className="hero-topbar"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <span className="status-pill">
            <span className="status-dot" />
            {PROFILE.availability}
          </span>
          <span className="location-pill">
            <MapPin size={12} aria-hidden="true" />
            BENGALURU · INDIA
          </span>
        </motion.div>

        <div className="hero-split-grid">
          <div className="hero-copy">
            <motion.div
              className="hero-role-cycler"
              initial={{ opacity: 0, x: -18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
            >
              <Terminal size={14} aria-hidden="true" />
              <div className="role-swap-window" aria-live="polite">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={CYCLING_ROLES[roleIndex]}
                    initial={{ opacity: 0, y: 11 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -11 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {CYCLING_ROLES[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>

            <motion.h1
              className="hero-display-title"
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            >
              REVANTH
              <span className="hero-display-accent">
                <span className="hero-gradient-name">H M</span>
                <span className="hero-handle-pill">@{PROFILE.handle}</span>
              </span>
            </motion.h1>

            <motion.p
              className="hero-lead"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22 }}
            >
              Information Science &amp; Engineering student crafting scalable{" "}
              <strong>full-stack applications</strong>, <strong>AWS cloud security</strong> &amp;{" "}
              <strong>DevOps pipelines</strong>, cross-platform Rust/Kotlin tools, and expressive
              motion-driven experiences.
            </motion.p>

            <motion.div
              className="hero-cta-row"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Magnetic strength={0.14}>
                <a href="#work" className="hero-btn-primary">
                  <Sparkles size={15} aria-hidden="true" />
                  <span>View Projects</span>
                  <ArrowDownRight size={16} aria-hidden="true" />
                </a>
              </Magnetic>

              <Magnetic strength={0.14}>
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="hero-btn-secondary"
                >
                  <GithubIcon size={15} />
                  <span>GitHub / Rev0nix</span>
                </a>
              </Magnetic>
            </motion.div>
          </div>

          <HeroShowcase />
        </div>

        <motion.div
          className="hero-stats-strip"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.36 }}
        >
          {HERO_STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              className="hero-stat-card glass-card"
              whileHover={{ y: -5, scale: 1.015 }}
              transition={{ duration: 0.22, delay: idx * 0.02 }}
            >
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
