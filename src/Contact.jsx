import { useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { GithubIcon, InstagramIcon, LinkedinIcon } from "./components/BrandIcons";
import Magnetic from "./components/Magnetic";
import Reveal from "./components/Reveal";
import { PROFILE } from "./data/portfolioData";
import "./Contact.css";

const SOCIAL_LINKS = [
  {
    label: "GitHub",
    handle: "@Rev0nix",
    href: PROFILE.links.github,
    icon: GithubIcon,
  },
  {
    label: "LinkedIn",
    handle: "Revanth HM",
    href: PROFILE.links.linkedin,
    icon: LinkedinIcon,
  },
  {
    label: "Instagram",
    handle: PROFILE.personalInstagramHandle,
    href: PROFILE.links.instagramPersonal,
    icon: InstagramIcon,
  },
  {
    label: "Creative IG",
    handle: PROFILE.creativeHandle,
    href: PROFILE.links.instagramCreative,
    icon: InstagramIcon,
  },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="section-shell contact-section" id="contact">
      <div className="section-inner">
        <div className="section-meta-bar">
          <span className="meta-index">08 // ALLIANCE &amp; CONTACT</span>
          <span>OPEN FOR NEW QUESTS</span>
        </div>

        <Reveal>
          <div className="contact-hero-card glass-card">
            <span className="section-eyebrow">SYSTEM INVITATION</span>

            <h2 className="contact-big-heading">
              START A <span className="accent-text">NEW QUEST</span> TOGETHER.
            </h2>

            <p className="contact-subcopy">
              Looking for an enthusiastic full-stack developer, aspiring DevOps engineer, or
              collaborator on an ambitious product? Reach out directly and let&apos;s talk.
            </p>

            <div className="contact-cta-group">
              <Magnetic strength={0.14}>
                <a href={`mailto:${PROFILE.email}`} className="hero-btn-primary">
                  <Mail size={16} aria-hidden="true" />
                  <span>Email Me</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </Magnetic>

              <button type="button" className="hero-btn-secondary" onClick={handleCopyEmail}>
                {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                <span>{copied ? "Copied Email!" : PROFILE.email}</span>
              </button>
            </div>
          </div>
        </Reveal>

        <div className="contact-social-grid">
          {SOCIAL_LINKS.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="social-bento-link glass-card"
              >
                <div className="social-link-left">
                  <span className="social-icon-box">
                    <Icon size={17} aria-hidden="true" />
                  </span>
                  <div>
                    <span>{item.label}</span>
                    <strong>{item.handle}</strong>
                  </div>
                </div>
                <ArrowUpRight size={16} className="social-arrow" aria-hidden="true" />
              </a>
            );
          })}
        </div>

        <div className="contact-bottom-bar">
          <span>REVANTH H M © 2026</span>
          <span>FULL-STACK · DEVOPS · NCC CADET · CREATOR</span>
          <button type="button" className="back-to-top-btn" onClick={scrollToTop}>
            <span>BACK TO TOP</span>
            <ArrowUp size={13} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
