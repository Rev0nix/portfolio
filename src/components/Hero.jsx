import { lazy, Suspense } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, MapPin, Sparkles, Terminal } from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import Magnetic from "./Magnetic";
import { HERO_STATS, PROFILE } from "../data/portfolioData";
import "./Hero.css";

const HeroScene = lazy(() => import("./HeroScene"));
const StarField = lazy(() => import("./StarField"));

export default function Hero() {
  return (
    <section className="hero-section" id="top">
      <div className="hero-stars" aria-hidden="true">
        <Suspense fallback={null}>
          <StarField />
        </Suspense>
      </div>

      <div className="hero-scene" aria-hidden="true">
        <Suspense fallback={null}>
          <HeroScene />
        </Suspense>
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

        <div className="hero-main-grid">
          <div className="hero-copy">
            <motion.div
              className="hero-role-row"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
            >
              <Terminal size={14} className="hero-role-icon" aria-hidden="true" />
              <span>INFORMATION SCIENCE &amp; ENGINEERING · FULL-STACK &amp; DEVOPS</span>
            </motion.div>

            <motion.h1
              className="hero-display-title"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            >
              REVANTH
              <span className="hero-display-accent">
                H M<span className="hero-handle-tag">@{PROFILE.handle}</span>
              </span>
            </motion.h1>

            <motion.p
              className="hero-lead"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.22 }}
            >
              I engineer scalable full-stack products, cloud security &amp; DevOps pipelines,
              cross-platform Rust/Kotlin systems, and expressive 3D web experiences.
            </motion.p>

            <motion.div
              className="hero-cta-row"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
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
        </div>

        <motion.div
          className="hero-stats-strip"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.38 }}
        >
          {HERO_STATS.map((stat) => (
            <div key={stat.label} className="hero-stat-card glass-card">
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
