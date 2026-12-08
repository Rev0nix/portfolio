import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownRight, Cpu, Layers, MapPin, Shield, Sparkles, Terminal } from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import Magnetic from "./Magnetic";
import { HERO_STATS, PROFILE } from "../data/portfolioData";
import "./Hero.css";

const CYCLING_ROLES = [
  "Full-Stack Developer",
  "Aspiring DevOps Engineer",
  "Cloud Security Builder",
  "Creative Technologist",
];

const TERMINAL_LINES = [
  { cmd: "whoami", out: "Revanth H M (@Rev0nix) — BE ISE '28, Bengaluru" },
  { cmd: "cat stack.json", out: "React · Node.js · FastAPI · Docker · AWS · Rust · Kotlin" },
  { cmd: "ls ./featured", out: "NexOps/  VaultMesh/  Vexyron/  Lokify/  AETHRIX/" },
  { cmd: "status --ready", out: "Open for Internships, DevOps & Full-Stack Builds" },
];

const FLOATING_SPARKS = [
  { id: 1, left: "12%", top: "20%", delay: 0, dur: 6 },
  { id: 2, left: "84%", top: "16%", delay: 1.2, dur: 7.5 },
  { id: 3, left: "48%", top: "78%", delay: 0.6, dur: 6.8 },
  { id: 4, left: "72%", top: "68%", delay: 1.8, dur: 8 },
  { id: 5, left: "26%", top: "64%", delay: 2.1, dur: 7 },
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [visibleLines, setVisibleLines] = useState(1);

  useEffect(() => {
    const roleTimer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % CYCLING_ROLES.length);
    }, 2600);
    return () => clearInterval(roleTimer);
  }, []);

  useEffect(() => {
    const lineTimer = setInterval(() => {
      setVisibleLines((prev) => (prev < TERMINAL_LINES.length ? prev + 1 : 1));
    }, 1800);
    return () => clearInterval(lineTimer);
  }, []);

  return (
    <section className="hero-section" id="top">
      {/* Animated Aurora & Particle Backdrop */}
      <div className="hero-aurora-backdrop" aria-hidden="true">
        <div className="aurora-orb aurora-orb-1" />
        <div className="aurora-orb aurora-orb-2" />
        <div className="aurora-orb aurora-orb-3" />
        <div className="hero-grid-sweep" />

        {FLOATING_SPARKS.map((spark) => (
          <motion.span
            key={spark.id}
            className="hero-spark"
            style={{ left: spark.left, top: spark.top }}
            animate={{
              y: [0, -24, 0],
              opacity: [0.2, 0.85, 0.2],
              scale: [0.8, 1.3, 0.8],
            }}
            transition={{
              duration: spark.dur,
              delay: spark.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="hero-container">
        <motion.div
          className="hero-topbar"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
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
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
            >
              <Terminal size={14} className="hero-role-icon" aria-hidden="true" />
              <div className="role-swap-window" aria-live="polite">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={CYCLING_ROLES[roleIndex]}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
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
              transition={{ duration: 0.7, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            >
              REVANTH
              <span className="hero-display-accent">
                <span className="hero-gradient-name">H M</span>
                <span className="hero-handle-tag">@{PROFILE.handle}</span>
              </span>
            </motion.h1>

            <motion.p
              className="hero-lead"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24 }}
            >
              Information Science &amp; Engineering student crafting scalable{" "}
              <strong>full-stack products</strong>, <strong>AWS cloud security</strong> &amp;{" "}
              <strong>DevOps pipelines</strong>, cross-platform Rust/Kotlin apps, and expressive
              animated interfaces.
            </motion.p>

            <motion.div
              className="hero-cta-row"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.32 }}
            >
              <Magnetic strength={0.14}>
                <a href="#work" className="hero-btn-primary">
                  <Sparkles size={15} aria-hidden="true" />
                  <span>Explore Projects</span>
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

          {/* Right Animated Showcase Console */}
          <motion.div
            className="hero-visual-panel"
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div
              className="floating-chip chip-top"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <Shield size={13} aria-hidden="true" />
              <span>AWS CSPM · Docker · K8s</span>
            </motion.div>

            <div className="hero-console-card glass-card">
              <div className="console-bar">
                <div className="console-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="console-title">rev0nix@bengaluru:~/portfolio</span>
                <span className="console-live-tag">LIVE</span>
              </div>

              <div className="console-body">
                {TERMINAL_LINES.slice(0, visibleLines).map((entry) => (
                  <motion.div
                    key={entry.cmd}
                    className="console-block"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.35 }}
                  >
                    <div className="console-cmd">
                      <span className="cmd-prompt">$</span> {entry.cmd}
                    </div>
                    <div className="console-out">{entry.out}</div>
                  </motion.div>
                ))}

                <div className="console-cursor-line">
                  <span className="cmd-prompt">$</span>
                  <span className="cursor-blink" />
                </div>
              </div>

              <div className="console-footer">
                <span>
                  <Layers size={12} aria-hidden="true" /> 10+ Builds
                </span>
                <span>
                  <Cpu size={12} aria-hidden="true" /> CI/CD Ready
                </span>
              </div>
            </div>

            <motion.div
              className="floating-chip chip-bottom"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
            >
              <Sparkles size={13} aria-hidden="true" />
              <span>React · Rust · Kotlin · Motion</span>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          className="hero-stats-strip"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.4 }}
        >
          {HERO_STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              className="hero-stat-card glass-card"
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25, delay: idx * 0.02 }}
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
