import { ArrowUpRight, Film, Play } from "lucide-react";
import { InstagramIcon } from "./components/BrandIcons";
import Reveal from "./components/Reveal";
import { CREATIVE_TRACKS, PROFILE } from "./data/portfolioData";
import "./Creative.css";

export default function Creative() {
  return (
    <section className="section-shell creative-section" id="creative">
      <div className="section-inner">
        <div className="section-meta-bar">
          <span className="meta-index">07 / CREATIVE STUDIO</span>
          <span>VIDEO · MOTION · VISUAL STORYTELLING</span>
        </div>

        <Reveal>
          <div className="section-heading-group">
            <span className="section-eyebrow">ANOTHER SIDE OF ME</span>
            <h2 className="section-title">
              FRAME <span className="accent-text">BY FRAME.</span>
            </h2>
            <p className="section-subtitle">
              Outside code and servers, I create rhythm-synced video edits, anime reels,
              and color-graded visual stories — balancing timing, music, and emotion.
            </p>
          </div>
        </Reveal>

        <div className="creative-bento-grid">
          <Reveal>
            <a
              href={PROFILE.links.instagramCreative}
              target="_blank"
              rel="noreferrer"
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
                <span className="creative-play-ring">
                  <Play size={22} fill="currentColor" aria-hidden="true" />
                </span>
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
            </a>
          </Reveal>

          <div className="creative-tracks-col">
            {CREATIVE_TRACKS.map((track, idx) => (
              <Reveal key={track.number} delay={idx * 0.07}>
                <article className="creative-track-card glass-card">
                  <div className="creative-track-head">
                    <span className="creative-track-num">{track.number}</span>
                    <span className="creative-track-tags">{track.tags}</span>
                  </div>
                  <h3>{track.title}</h3>
                  <p>{track.description}</p>
                </article>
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
