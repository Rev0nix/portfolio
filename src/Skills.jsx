import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Cpu } from "lucide-react";
import Reveal from "./components/Reveal";
import { SKILL_CATEGORIES, TECH_MARQUEE } from "./data/portfolioData";
import "./Skills.css";

const SKILL_FILTERS = [
  "All",
  "Languages",
  "Frontend & 3D",
  "Backend & DB",
  "DevOps & Cloud",
  "Mobile & Systems",
  "Creative & Tools",
];

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const visibleSkills = useMemo(() => {
    if (selectedCategory === "All") return SKILL_CATEGORIES;
    return SKILL_CATEGORIES.filter((group) => group.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section className="section-shell skills-section" id="skills">
      <div className="section-inner">
        <div className="section-meta-bar">
          <span className="meta-index">04 // 能力 · SKILL TREE</span>
          <span>FULL-STACK · DEVOPS · SYSTEMS · ANIME MOTION</span>
        </div>

        <Reveal>
          <div className="section-heading-group">
            <span className="section-eyebrow">PASSIVE &amp; ACTIVE ABILITIES</span>
            <h2 className="section-title">
              SKILL <span className="outline-text">TREE.</span>
            </h2>
            <p className="section-subtitle">
              A modern multi-disciplinary toolkit spanning web engineering, DevOps pipelines,
              AWS security, Rust &amp; Kotlin systems, interactive motion, and visual direction.
            </p>
          </div>
        </Reveal>

        <div className="skills-marquee-wrap" aria-hidden="true">
          <div className="skills-marquee-track">
            {[...TECH_MARQUEE, ...TECH_MARQUEE].map((item, idx) => (
              <span key={`${item}-${idx}`} className="marquee-token">
                <Cpu size={11} />
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="skills-filter-bar" role="tablist" aria-label="Filter skill categories">
          {SKILL_FILTERS.map((cat) => (
            <motion.button
              key={cat}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat}
              whileTap={{ scale: 0.96 }}
              className={`filter-pill ${selectedCategory === cat ? "is-active" : ""}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </motion.button>
          ))}
        </div>

        <motion.div layout className="skills-bento-grid">
          <AnimatePresence mode="popLayout">
            {visibleSkills.map((group, index) => (
              <motion.article
                key={group.number}
                layout
                initial={{ opacity: 0, y: 18, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.3, delay: Math.min(index * 0.04, 0.2) }}
                className="skill-bento-card glass-card"
              >
                <div className="skill-card-head">
                  <span className="skill-card-num">{group.number}</span>
                  <span className="skill-card-level">{group.level}</span>
                </div>

                <h3>{group.title}</h3>
                <p className="skill-card-sub">{group.subtitle}</p>

                <div className="skill-chips-wrap">
                  {group.items.map((tech) => (
                    <span key={tech} className="tech-chip">
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
