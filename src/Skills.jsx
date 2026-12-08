import { useMemo, useState } from "react";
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
          <span className="meta-index">04 / TECHNICAL ARSENAL</span>
          <span>FULL-STACK · DEVOPS · SYSTEMS · 3D</span>
        </div>

        <Reveal>
          <div className="section-heading-group">
            <span className="section-eyebrow">CAPABILITIES &amp; STACK</span>
            <h2 className="section-title">
              UPDATED <span className="outline-text">SKILLS.</span>
            </h2>
            <p className="section-subtitle">
              A modern multi-disciplinary toolkit spanning web engineering, DevOps pipelines,
              AWS security, Rust &amp; Kotlin systems, interactive 3D, and visual direction.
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
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat}
              className={`filter-pill ${selectedCategory === cat ? "is-active" : ""}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="skills-bento-grid">
          {visibleSkills.map((group, index) => (
            <Reveal key={group.number} delay={Math.min(index * 0.05, 0.25)}>
              <article className="skill-bento-card glass-card">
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
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
