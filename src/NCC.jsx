import { motion } from "framer-motion";
import { Award, Shield } from "lucide-react";
import Reveal from "./components/Reveal";
import { NCC_HIGHLIGHTS } from "./data/portfolioData";
import "./NCC.css";

export default function NCC() {
  return (
    <section className="section-shell ncc-section" id="ncc">
      <div className="section-inner">
        <div className="section-meta-bar">
          <span className="meta-index">05 // 規律 · CORPS COMMAND</span>
          <span>39 KAR INF BN NCC · OCT 2024 — PRESENT</span>
        </div>

        <div className="ncc-layout">
          <Reveal>
            <div className="ncc-emblem-card glass-card">
              <div className="ncc-emblem-top">
                <span className="ncc-badge">
                  <Shield size={13} aria-hidden="true" />
                  NATIONAL CADET CORPS
                </span>
                <Award size={18} className="ncc-award-icon" aria-hidden="true" />
              </div>

              <div className="ncc-date-hero">
                <span className="ncc-date-label">ENROLLED ON</span>
                <strong>23</strong>
                <span className="ncc-date-sub">OCTOBER · 2024</span>
              </div>

              <h2 className="section-title ncc-heading">
                CORPS <span className="accent-text">SPIRIT.</span>
              </h2>

              <p className="ncc-lead">
                Serving with <strong>39 Kar Inf Bn NCC</strong> since 23 October 2024 —
                forging discipline, parade precision, endurance, and team responsibility
                beyond the engineering classroom.
              </p>

              <div className="ncc-unit-strip">
                <div>
                  <span>UNIT</span>
                  <strong>39 KAR INF BN</strong>
                </div>
                <div>
                  <span>CAMPS</span>
                  <strong>TSC · OT · IGC</strong>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="ncc-cards-grid">
            {NCC_HIGHLIGHTS.map((item, idx) => (
              <Reveal key={item.number} delay={idx * 0.06}>
                <motion.article
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.22 }}
                  className="ncc-bento-card glass-card"
                >
                  <div className="ncc-card-head">
                    <span className="ncc-num">{item.number}</span>
                    <span className="ncc-sub-tag">{item.subtitle}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </motion.article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
