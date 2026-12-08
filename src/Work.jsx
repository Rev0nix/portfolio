import { useMemo, useState } from "react";
import { ArrowUpRight, ExternalLink, Layers, Sparkles, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { GithubIcon } from "./components/BrandIcons";
import Reveal from "./components/Reveal";
import { PROJECTS, PROFILE } from "./data/portfolioData";
import "./Work.css";

const FILTERS = ["All", "DevOps & Cloud", "Full-Stack", "Systems & Mobile", "AI & Civic"];

export default function Work() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return PROJECTS;
    return PROJECTS.filter((project) => project.filter === activeFilter);
  }, [activeFilter]);

  return (
    <section className="section-shell work-section" id="work">
      <div className="section-inner">
        <div className="section-meta-bar">
          <span className="meta-index">03 // FEATURED ARTIFACTS</span>
          <span>{String(PROJECTS.length).padStart(2, "0")} SHIPPED BUILDS</span>
        </div>

        <Reveal>
          <div className="work-top-row">
            <div className="section-heading-group">
              <span className="section-eyebrow">DEPLOYED ARSENAL</span>
              <h2 className="section-title">
                S-RANK <span className="accent-text">ARTIFACTS.</span>
              </h2>
              <p className="section-subtitle">
                Production-minded builds spanning AWS cloud security, DevOps automation,
                cross-platform Rust/Kotlin bridges, civic mapping, and full-stack AI platforms.
              </p>
            </div>

            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer"
              className="work-github-pill"
            >
              <GithubIcon size={15} />
              <span>All Repositories</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        <div className="work-filters" role="tablist" aria-label="Filter projects by category">
          {FILTERS.map((filter) => {
            const count =
              filter === "All"
                ? PROJECTS.length
                : PROJECTS.filter((p) => p.filter === filter).length;
            return (
              <motion.button
                key={filter}
                type="button"
                role="tab"
                aria-selected={activeFilter === filter}
                whileTap={{ scale: 0.96 }}
                className={`filter-pill ${activeFilter === filter ? "is-active" : ""}`}
                onClick={() => setActiveFilter(filter)}
              >
                <span>{filter}</span>
                <span className="filter-count">{count}</span>
              </motion.button>
            );
          })}
        </div>

        <motion.div layout className="projects-bento-grid">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.number}
                layout
                initial={{ opacity: 0, y: 20, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3, delay: Math.min(index * 0.04, 0.2) }}
                className={`project-bento-card glass-card ${
                  project.featured ? "is-featured" : ""
                }`}
              >
                <div className="project-card-top">
                  <div className="project-meta-badges">
                    <span className={`rank-badge ${project.featured ? "is-s" : "is-a"}`}>
                      <Sparkles size={10} aria-hidden="true" />
                      {project.featured ? "S-RANK" : "A-RANK"}
                    </span>
                    <span className="project-cat">
                      {project.number} · {project.category}
                    </span>
                  </div>

                  <div className="project-links-row">
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        className="project-icon-link is-live"
                        aria-label={`${project.title} live demo`}
                        title="Live Demo"
                      >
                        <ExternalLink size={14} />
                      </a>
                    )}
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="project-icon-link"
                      aria-label={`${project.title} GitHub repository`}
                      title="View Source on GitHub"
                    >
                      <GithubIcon size={14} />
                    </a>
                  </div>
                </div>

                <div className="project-card-body">
                  <h3>{project.title}</h3>
                  <p className="project-tagline">{project.tagline}</p>
                  <p className="project-desc">{project.description}</p>
                </div>

                <div className="project-card-footer">
                  <div className="project-tech-list">
                    {project.tech.map((item) => (
                      <span key={item} className="tech-chip">
                        {item}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    className="project-inspect-btn"
                    onClick={() => setSelectedProject(project)}
                  >
                    <Layers size={13} aria-hidden="true" />
                    <span>Inspect</span>
                  </button>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="project-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className="project-modal glass-card"
              role="dialog"
              aria-modal="true"
              aria-label={selectedProject.title}
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 14 }}
              transition={{ duration: 0.24 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-top">
                <span className="project-cat">
                  [{selectedProject.featured ? "S-RANK" : "A-RANK"}] · {selectedProject.number} ·{" "}
                  {selectedProject.category}
                </span>
                <button
                  type="button"
                  className="modal-close-btn"
                  aria-label="Close project details"
                  onClick={() => setSelectedProject(null)}
                >
                  <X size={18} />
                </button>
              </div>

              <h3>{selectedProject.title}</h3>
              <p className="modal-tagline">{selectedProject.tagline}</p>
              <p className="modal-desc">{selectedProject.description}</p>

              <div className="project-tech-list">
                {selectedProject.tech.map((item) => (
                  <span key={item} className="tech-chip">
                    {item}
                  </span>
                ))}
              </div>

              <div className="modal-actions">
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noreferrer"
                  className="hero-btn-primary"
                >
                  <GithubIcon size={15} />
                  <span>View Repository</span>
                  <ArrowUpRight size={15} />
                </a>
                {selectedProject.live && (
                  <a
                    href={selectedProject.live}
                    target="_blank"
                    rel="noreferrer"
                    className="hero-btn-secondary"
                  >
                    <ExternalLink size={15} />
                    <span>Open Live App</span>
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
