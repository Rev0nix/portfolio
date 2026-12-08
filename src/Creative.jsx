import { motion } from "framer-motion";
import { ArrowUpRight, Film, Play } from "lucide-react";
import { InstagramIcon } from "./components/BrandIcons";
import Reveal from "./components/Reveal";
import { CREATIVE_TRACKS, PROFILE } from "./data/portfolioData";
import "./Creative.css";

const EQUALIZER_BARS = [18, 34, 24, 42, 28, 38, 20, 32, 26];

export default function Creative() {
  return (
    <section className="section-shell creative-section" id="creative">
      <div className="section-inner">
        <div className="section-meta-bar">
          <span className="meta-index">07 // 創造 · AMV &amp; REELS STUDIO</span>
          <span>ANIME EDITS · MOTION · SOUND DESIGN</span>
        </div>

        <Reveal>
          <div className="section-heading-group">
            <span className="section-eyebrow">CREATIVE DOMAIN</span>
            <h2 className="section-title">
              ANIME <span className="accent-text">EDITS &amp; AMVs.</span>
            </h2>
            <p className="section-subtitle">
              Outside code and servers, I create rhythm-synced video edits, anime reels,
              and color-graded visual stories — balancing timing, music, and emotion.
            </p>
          </div>
        </Reveal>

        <div className="creative-bento-grid">
          <Reveal>
            <motion.a
              href={PROFILE.links.instagramCreative}
              target="_blank"
              rel="noreferrer"
              whileHover={{ y: -5 }}
              transition={{ duration: 0.25 }}
              className="creative-showcase-card glass-card"
            >
              <div className="creative-showcase-bg" aria-hidden="true" />
              <div className="creative-showcase-top">
                <span className="creative-reel-tag">
                  <Film size={13} aria-hidden="true" />
                  REELS &amp; VISUAL EDITS
                </span>
                <span className="creative-handle-pill">{PROFILE.creativeHandle}</span>
              </div>

              <div className="creative-play-center">
                <motion.span
                  className="creative-play-ring"
                  animate={{ scale: [1, 1.07, 1] }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Play size={22} fill="currentColor" aria-hidden="true" />
                </motion.span>

                <div className="creative-eq" aria-hidden="true">
                  {EQUALIZER_BARS.map((height, i) => (
                    <motion.span
                      key={i}
                      className="eq-bar"
                      animate={{ height: [10, height, 12] }}
                      transition={{
                        duration: 1.1 + (i % 4) * 0.25,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: i * 0.08,
                      }}
                    />
                  ))}
                </div>
              </div>

              <div className="creative-showcase-bottom">
                <div>
                  <h3>VISUAL STORIES</h3>
                  <p>Watch edits &amp; motion experiments on Instagram</p>
                </div>
                <span className="creative-open-icon">
                  <ArrowUpRight size={18} aria-hidden="true" />
                </span>
              </div>
            </motion.a>
          </Reveal>

          <div className="creative-tracks-col">
            {CREATIVE_TRACKS.map((track, idx) => (
              <Reveal key={track.number} delay={idx * 0.07}>
                <motion.article
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.22 }}
                  className="creative-track-card glass-card"
                >
                  <div className="creative-track-head">
                    <span className="creative-track-num">{track.number}</span>
                    <span className="creative-track-tags">{track.tags}</span>
                  </div>
                  <h3>{track.title}</h3>
                  <p>{track.description}</p>
                </motion.article>
              </Reveal>
            ))}

            <div className="creative-social-bar glass-card">
              <div>
                <span>CREATIVE INSTAGRAM</span>
                <strong>{PROFILE.creativeHandle}</strong>
              </div>
              <a
                href={PROFILE.links.instagramCreative}
                target="_blank"
                rel="noreferrer"
                className="creative-ig-btn"
              >
                <InstagramIcon size={15} />
                <span>View Profile</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
