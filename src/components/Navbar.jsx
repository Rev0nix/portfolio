import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import Magnetic from "./Magnetic";
import "./Navbar.css";

const NAV_ITEMS = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Work", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "NCC", href: "#ncc" },
  { label: "Education", href: "#education" },
  { label: "Creative", href: "#creative" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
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
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
    >
      <nav className="navbar-shell" aria-label="Primary Navigation">
        <a href="#top" className="brand-mark" aria-label="Revanth H M Home">
          <span className="brand-dot" aria-hidden="true" />
          <span className="brand-text">
            RH<span>.</span>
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
              <span>Let&apos;s Talk</span>
              <ArrowUpRight size={14} aria-hidden="true" />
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
                {item.label}
              </a>
            ))}
            <a href="#contact" className="mobile-drawer-cta" onClick={closeMenu}>
              Start a Conversation
              <ArrowUpRight size={15} />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
