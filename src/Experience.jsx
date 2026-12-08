import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Activity, Briefcase, Calendar, CheckCircle2, MapPin } from "lucide-react";
import Reveal from "./components/Reveal";
import { EXPERIENCES } from "./data/portfolioData";
import "./Experience.css";

const FOCUS_METRICS = [
  { label: "Full-Stack Web (React / Node / FastAPI)", value: 92 },
  { label: "DevOps & CI/CD (Docker / GitHub Actions)", value: 86 },
  { label: "Cloud & Security (AWS / Terraform / CSPM)", value: 82 },
  { label: "Mobile & Systems (Kotlin / Rust / Tauri)", value: 84 },
  { label: "Motion UI & Creative Direction", value: 88 },
];

export default function Experience() {
  const [activeId, setActiveId] = useState(EXPERIENCES[0].id);
  const activeExp = EXPERIENCES.find((item) => item.id === activeId) || EXPERIENCES[0];

  return (
    <section className="section-shell experience-section" id="experience">
      <div className="section-inner">
        <div className="section-meta-bar">
          <span className="meta-index">02 // EXPERIENCE &amp; QUESTS</span>
          <span>ENGINEERING · DEVOPS · LEADERSHIP</span>
        </div>

        <Reveal>
          <div className="section-heading-group">
            <span className="section-eyebrow">BATTLE RECORD &amp; ROLES</span>
            <h2 className="section-title">
              QUEST LOG &amp; <span className="outline-text">IMPACT.</span>
            </h2>
            <p className="section-subtitle">
              From shipping cloud security scanners and CI/CD platforms to cross-platform
              Rust/Kotlin systems, animated web interfaces, and NCC battalion leadership.
            </p>
          </div>
        </Reveal>

        <div className="experience-grid">
          <div className="experience-selector-col">
            <div className="experience-tabs" role="tablist" aria-label="Experience roles">
              {EXPERIENCES.map((exp) => {
                const isActive = exp.id === activeId;
                return (
                  <motion.button
                    key={exp.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.98 }}
                    className={`experience-tab-card glass-card ${isActive ? "is-active" : ""}`}
                    onClick={() => setActiveId(exp.id)}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="expActiveHighlight"
                        className="exp-active-glow"
                        transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      />
                    )}
                    <div className="exp-tab-content">
                      <div className="exp-tab-top">
                        <span className="exp-tab-num">{exp.number}</span>
                        <span className="exp-tab-type">{exp.type}</span>
                      </div>
                      <h3>{exp.role}</h3>
                      <div className="exp-tab-meta">
                        <span>{exp.organization}</span>
                        <span>{exp.period}</span>
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            <div className="experience-metrics-card glass-card">
              <div className="metrics-card-head">
                <span className="lab-badge">
                  <Activity size={13} aria-hidden="true" />
                  POWER STATS MATRIX
                </span>
                <span className="lab-hint">ACTIVE 2026</span>
              </div>

              <div className="metrics-bars-list">
                {FOCUS_METRICS.map((metric, idx) => (
                  <div key={metric.label} className="metric-bar-row">
                    <div className="metric-bar-label">
                      <span>{metric.label}</span>
                      <strong>{metric.value}%</strong>
                    </div>
                    <div className="metric-bar-track">
                      <motion.div
                        className="metric-bar-fill"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${metric.value}%` }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{
                          duration: 0.9,
                          delay: idx * 0.08,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="experience-detail-wrap">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeExp.id}
                role="tabpanel"
                className="experience-detail-card glass-card"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="exp-detail-header">
                  <div>
                    <span className="exp-detail-badge">
                      <Briefcase size={12} aria-hidden="true" />
                      {activeExp.type}
                    </span>
                    <h3>{activeExp.role}</h3>
                    <p className="exp-detail-org">{activeExp.organization}</p>
                  </div>

                  <div className="exp-detail-meta">
                    <span>
                      <Calendar size={12} aria-hidden="true" />
                      {activeExp.period}
                    </span>
                    <span>
                      <MapPin size={12} aria-hidden="true" />
                      {activeExp.location}
                    </span>
                  </div>
                </div>

                <p className="exp-detail-summary">{activeExp.summary}</p>

                <ul className="exp-highlights-list">
                  {activeExp.highlights.map((point, idx) => (
                    <motion.li
                      key={point}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: idx * 0.06 }}
                    >
                      <CheckCircle2 size={15} className="exp-check-icon" aria-hidden="true" />
                      <span>{point}</span>
                    </motion.li>
                  ))}
                </ul>

                <div className="exp-stack-row">
                  {activeExp.stack.map((tech) => (
                    <span key={tech} className="tech-chip">
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
