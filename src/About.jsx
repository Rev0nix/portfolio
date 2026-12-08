import { motion } from "framer-motion";
import { Code2, Compass, GraduationCap, MapPin, ShieldCheck } from "lucide-react";
import Reveal from "./components/Reveal";
import { ABOUT_PILLARS, PROFILE } from "./data/portfolioData";
import "./About.css";

const ATTRIBUTE_CODES = ["STR // 01", "INT // 02", "AGI // 03", "SPR // 04"];

export default function About() {
  return (
    <section className="section-shell about-section" id="about">
      <div className="section-inner">
        <div className="section-meta-bar">
          <span className="meta-index">01 // 物語 · CHARACTER LORE</span>
          <span>CREATIVE TECHNOLOGIST · BENGALURU</span>
        </div>

        <div className="about-bento-layout">
          <Reveal>
            <div className="about-story-card glass-card">
              <span className="section-eyebrow">ORIGIN &amp; IDENTITY</span>
              <h2 className="section-title about-heading-tight">
                FORGING <span className="accent-text">IDEAS</span> INTO REALITY.
              </h2>

              <p className="about-lead-copy">
                I&apos;m <strong>Revanth H M</strong> ({PROFILE.handle}) — an Information Science
                &amp; Engineering student at{" "}
                <strong>Sri Venkateshwara College of Engineering, Bengaluru</strong>, crafting
                full-stack web products, DevOps &amp; cloud security platforms, and anime-inspired
                digital visuals.
              </p>

              <p className="about-body-copy">
                Outside software architecture, I train with{" "}
                <strong>39 Kar Inf Bn NCC</strong> and direct rhythm-driven anime edits at{" "}
                <strong>{PROFILE.creativeHandle}</strong>. Discipline, systems thinking, and
                visual storytelling power every quest I take on.
              </p>

              <div className="about-meta-pills">
                <div className="about-meta-tile">
                  <MapPin size={15} className="meta-tile-icon" aria-hidden="true" />
                  <div>
                    <span>SECTOR</span>
                    <strong>BENGALURU, IN</strong>
                  </div>
                </div>

                <div className="about-meta-tile">
                  <GraduationCap size={15} className="meta-tile-icon" aria-hidden="true" />
                  <div>
                    <span>CLASS ARC</span>
                    <strong>BE · ISE (2024–2028)</strong>
                  </div>
                </div>

                <div className="about-meta-tile">
                  <ShieldCheck size={15} className="meta-tile-icon" aria-hidden="true" />
                  <div>
                    <span>CORPS</span>
                    <strong>39 KAR INF BN NCC</strong>
                  </div>
                </div>

                <div className="about-meta-tile">
                  <Compass size={15} className="meta-tile-icon" aria-hidden="true" />
                  <div>
                    <span>SPECIALTY</span>
                    <strong>FULL-STACK &amp; DEVOPS</strong>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="about-pillars-grid">
            {ABOUT_PILLARS.map((pillar, idx) => (
              <Reveal key={pillar.code} delay={idx * 0.06}>
                <motion.article
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.22 }}
                  className="pillar-card glass-card"
                >
                  <div className="pillar-top">
                    <span className="pillar-code">{ATTRIBUTE_CODES[idx] || pillar.code}</span>
                    <Code2 size={15} className="pillar-icon" aria-hidden="true" />
                  </div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                </motion.article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
