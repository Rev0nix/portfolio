import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Zap } from "lucide-react";
import Magnetic from "./Magnetic";
import "./Navbar.css";

const NAV_ITEMS = [
  { label: "Lore", href: "#about" },
  { label: "Quests", href: "#experience" },
  { label: "Artifacts", href: "#work" },
  { label: "Abilities", href: "#skills" },
  { label: "Corps", href: "#ncc" },
  { label: "Arcs", href: "#education" },
  { label: "AMV", href: "#creative" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <motion.header
      className={`site-header ${scrolled ? "is-scrolled" : ""}`}
      initial={{ opacity: 0, y: -18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <nav className="navbar-shell" aria-label="Primary Navigation">
        <a href="#top" className="brand-mark" aria-label="Revanth H M Home">
          <span className="brand-slash" aria-hidden="true">//</span>
          <span className="brand-text">
            RH<span>.</span>00
          </span>
        </a>

        <div className="nav-links-group">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} className="nav-item-link">
              {item.label}
            </a>
          ))}
        </div>

        <div className="nav-actions">
          <Magnetic strength={0.18}>
            <a href="#contact" className="nav-cta">
              <Zap size={13} aria-hidden="true" />
              <span>Summon</span>
            </a>
          </Magnetic>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-drawer"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="mobile-drawer-link"
                onClick={closeMenu}
              >
                ◆ {item.label}
              </a>
            ))}
            <a href="#contact" className="mobile-drawer-cta" onClick={closeMenu}>
              <Zap size={14} />
              Summon / Contact
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
