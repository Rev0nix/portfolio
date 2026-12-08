import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownRight, MapPin, Sparkles, Swords } from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import AnimeCharacterCard from "./AnimeCharacterCard";
import Magnetic from "./Magnetic";
import { HERO_STATS, PROFILE } from "../data/portfolioData";
import "./Hero.css";

const CYCLING_CLASSES = [
  "CLASS // FULL-STACK ARCHITECT",
  "CLASS // DEVOPS & CLOUD RUNNER",
  "CLASS // SECURITY HUNTER (AWS)",
  "CLASS // ANIME AMV DIRECTOR",
];

export default function Hero() {
  const [classIdx, setClassIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setClassIdx((prev) => (prev + 1) % CYCLING_CLASSES.length);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="hero-section" id="top">
      {/* Anime Speed-Lines & Neon Aura */}
      <div className="hero-anime-bg" aria-hidden="true">
        <div className="anime-aura-one" />
        <div className="anime-aura-two" />
        <div className="anime-speed-slash slash-a" />
        <div className="anime-speed-slash slash-b" />
        <div className="anime-katakana-watermark">レヴァンス // 覚醒</div>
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
            SYSTEM ONLINE · {PROFILE.availability}
          </span>
          <span className="location-pill">
            <MapPin size={12} aria-hidden="true" />
            BENGALURU · SECTOR IN
          </span>
        </motion.div>

        <div className="hero-split-grid">
          <div className="hero-copy">
            <motion.div
              className="hero-class-banner"
              initial={{ opacity: 0, x: -18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
            >
              <Swords size={14} aria-hidden="true" />
              <div className="class-swap-window" aria-live="polite">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={CYCLING_CLASSES[classIdx]}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.28 }}
                  >
                    {CYCLING_CLASSES[classIdx]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>

            <motion.div
              className="hero-jp-subtitle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.12 }}
            >
              開発者プロファイル // @REV0NIX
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
                <span className="hero-rank-chip">LVL 2028</span>
              </span>
            </motion.h1>

            <motion.p
              className="hero-lead"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22 }}
            >
              Building high-craft <strong>full-stack platforms</strong>,{" "}
              <strong>AWS cloud security</strong> &amp; <strong>CI/CD pipelines</strong>,
              cross-platform Rust/Kotlin bridges, and kinetic anime-inspired digital experiences.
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
                  <span>Enter Artifacts</span>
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
                  <span>GitHub // Rev0nix</span>
                </a>
              </Magnetic>
            </motion.div>
          </div>

          <AnimeCharacterCard />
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
              whileHover={{ y: -4 }}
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
