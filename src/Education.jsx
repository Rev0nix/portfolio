import { motion } from "framer-motion";
import { BookOpen, MapPin } from "lucide-react";
import Reveal from "./components/Reveal";
import { EDUCATION_TIMELINE } from "./data/portfolioData";
import "./Education.css";

export default function Education() {
  return (
    <section className="section-shell education-section" id="education">
      <div className="section-inner">
        <div className="section-meta-bar">
          <span className="meta-index">06 // 学歴 · TRAINING ARCS</span>
          <span>ACADEMIC PROGRESSION</span>
        </div>

        <Reveal>
          <div className="section-heading-group">
            <span className="section-eyebrow">STORY ARCS</span>
            <h2 className="section-title">
              TRAINING <span className="outline-text">ARCS.</span>
            </h2>
            <p className="section-subtitle">
              From school and pre-university science to Information Science &amp; Engineering in
              Bengaluru — every milestone shaped how I learn, build, and solve problems.
            </p>
          </div>
        </Reveal>

        <div className="edu-timeline-grid">
          {EDUCATION_TIMELINE.map((item, idx) => (
            <Reveal key={item.year} delay={idx * 0.08}>
              <motion.article
                whileHover={{ y: -5 }}
                transition={{ duration: 0.22 }}
                className={`edu-card glass-card ${item.current ? "is-current" : ""}`}
              >
                <div className="edu-card-top">
                  <span className="edu-step">{item.year}</span>
                  <span className={`edu-period ${item.current ? "is-live" : ""}`}>
                    {item.period}
                  </span>
                </div>

                <div className="edu-level">
                  <BookOpen size={13} aria-hidden="true" />
                  <span>{item.level}</span>
                </div>

                <h3>{item.institution}</h3>
                <p className="edu-focus">{item.focus}</p>
                <p className="edu-desc">{item.description}</p>

                <div className="edu-location">
                  <MapPin size={12} aria-hidden="true" />
                  <span>{item.location}</span>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
