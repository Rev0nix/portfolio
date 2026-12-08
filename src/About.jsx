import { motion } from "framer-motion";
import { Code2, Compass, GraduationCap, MapPin, ShieldCheck } from "lucide-react";
import Reveal from "./components/Reveal";
import { ABOUT_PILLARS, PROFILE } from "./data/portfolioData";
import "./About.css";

export default function About() {
  return (
    <section className="section-shell about-section" id="about">
      <div className="section-inner">
        <div className="section-meta-bar">
          <span className="meta-index">01 / ABOUT</span>
          <span>CREATIVE TECHNOLOGIST · BENGALURU</span>
        </div>

        <div className="about-bento-layout">
          <Reveal>
            <div className="about-story-card glass-card">
              <span className="section-eyebrow">WHO I AM</span>
              <h2 className="section-title about-heading-tight">
                ENGINEERING <span className="accent-text">IDEAS</span> INTO REALITY.
              </h2>

              <p className="about-lead-copy">
                I&apos;m <strong>Revanth H M</strong> ({PROFILE.handle}) — an Information Science
                &amp; Engineering student at{" "}
                <strong>Sri Venkateshwara College of Engineering, Bengaluru</strong>, building
                full-stack web products, DevOps &amp; cloud security platforms, and creative
                visual experiences.
              </p>

              <p className="about-body-copy">
                Beyond software engineering, I train as an NCC cadet with{" "}
                <strong>39 Kar Inf Bn NCC</strong> and direct rhythm-driven video edits at{" "}
                <strong>{PROFILE.creativeHandle}</strong>. That blend of systems thinking,
                discipline, and visual storytelling shapes everything I build.
              </p>

              <div className="about-meta-pills">
                <div className="about-meta-tile">
                  <MapPin size={15} className="meta-tile-icon" aria-hidden="true" />
                  <div>
                    <span>BASED IN</span>
                    <strong>BENGALURU, INDIA</strong>
                  </div>
                </div>

                <div className="about-meta-tile">
                  <GraduationCap size={15} className="meta-tile-icon" aria-hidden="true" />
                  <div>
                    <span>DEGREE</span>
                    <strong>BE · ISE (2024–2028)</strong>
                  </div>
                </div>

                <div className="about-meta-tile">
                  <ShieldCheck size={15} className="meta-tile-icon" aria-hidden="true" />
                  <div>
                    <span>BATTALION</span>
                    <strong>39 KAR INF BN NCC</strong>
                  </div>
                </div>

                <div className="about-meta-tile">
                  <Compass size={15} className="meta-tile-icon" aria-hidden="true" />
                  <div>
                    <span>FOCUS</span>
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
                  whileHover={{ y: -5, scale: 1.015 }}
                  transition={{ duration: 0.22 }}
                  className="pillar-card glass-card"
                >
                  <div className="pillar-top">
                    <span className="pillar-code">{pillar.code}</span>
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
