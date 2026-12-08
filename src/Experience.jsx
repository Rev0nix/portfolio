import { lazy, Suspense, useState } from "react";
import { Briefcase, Calendar, CheckCircle2, MapPin, Orbit } from "lucide-react";
import Reveal from "./components/Reveal";
import { EXPERIENCES } from "./data/portfolioData";
import "./Experience.css";

const ExperienceCanvas = lazy(() => import("./components/ExperienceCanvas"));

export default function Experience() {
  const [activeId, setActiveId] = useState(EXPERIENCES[0].id);
  const activeExp = EXPERIENCES.find((item) => item.id === activeId) || EXPERIENCES[0];

  return (
    <section className="section-shell experience-section" id="experience">
      <div className="section-inner">
        <div className="section-meta-bar">
          <span className="meta-index">02 / EXPERIENCE</span>
          <span>ENGINEERING · DEVOPS · LEADERSHIP</span>
        </div>

        <Reveal>
          <div className="section-heading-group">
            <span className="section-eyebrow">HANDS-ON JOURNEY</span>
            <h2 className="section-title">
              EXPERIENCE &amp; <span className="outline-text">IMPACT.</span>
            </h2>
            <p className="section-subtitle">
              From shipping cloud security scanners and CI/CD platforms to cross-platform
              Rust/Kotlin systems, 3D WebGL interfaces, and NCC battalion leadership.
            </p>
          </div>
        </Reveal>

        <div className="experience-grid">
          <div className="experience-selector-col">
            <div className="experience-tabs" role="tablist" aria-label="Experience roles">
              {EXPERIENCES.map((exp) => {
                const isActive = exp.id === activeId;
                return (
                  <button
                    key={exp.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`experience-tab-card glass-card ${isActive ? "is-active" : ""}`}
                    onClick={() => setActiveId(exp.id)}
                  >
                    <div className="exp-tab-top">
                      <span className="exp-tab-num">{exp.number}</span>
                      <span className="exp-tab-type">{exp.type}</span>
                    </div>
                    <h3>{exp.role}</h3>
                    <div className="exp-tab-meta">
                      <span>{exp.organization}</span>
                      <span>{exp.period}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="experience-detail-card glass-card" role="tabpanel">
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
                {activeExp.highlights.map((point) => (
                  <li key={point}>
                    <CheckCircle2 size={15} className="exp-check-icon" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="exp-stack-row">
                {activeExp.stack.map((tech) => (
                  <span key={tech} className="tech-chip">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <Reveal delay={0.12}>
            <div className="experience-lab-card glass-card">
              <div className="lab-card-header">
                <span className="lab-badge">
                  <Orbit size={13} aria-hidden="true" />
                  INTERACTIVE 3D LAB
                </span>
                <span className="lab-hint">DRAG TO ORBIT</span>
              </div>

              <div className="lab-canvas-wrap">
                <Suspense
                  fallback={
                    <div className="lab-canvas-fallback">Initializing WebGL Core...</div>
                  }
                >
                  <ExperienceCanvas />
                </Suspense>
              </div>

              <div className="lab-card-footer">
                <div>
                  <strong>REALTIME GRAPHICS &amp; MOTION</strong>
                  <span>Three.js · React Three Fiber · Framer Motion</span>
                </div>
                <span className="lab-index">CORE / 002</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
