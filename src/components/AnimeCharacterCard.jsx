import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Flame, Shield, Terminal, Zap } from "lucide-react";

const EQUIPPED_LOGS = [
  "EQUIPPED // VAULTMESH (AWS CSPM)",
  "RUNNING  // NEXOPS CI/CD ENGINE",
  "LINKED   // VEXYRON RUST BRIDGE",
  "ONLINE   // LOKIFY CIVIC TRACKER",
];

const STATUS_BARS = [
  { label: "FULL-STACK ATK", value: 94, color: "linear-gradient(90deg, #ff2a55, #ff7b3d)" },
  { label: "DEVOPS / CLOUD", value: 86, color: "linear-gradient(90deg, #00f0ff, #3b82f6)" },
  { label: "SYSTEMS / CODE", value: 89, color: "linear-gradient(90deg, #9d4edd, #ff2a55)" },
];

export default function AnimeCharacterCard() {
  const [logIdx, setLogIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setLogIdx((prev) => (prev + 1) % EQUIPPED_LOGS.length);
    }, 2200);
    return () => clearInterval(timer);
  }, []);

  return (
    <motion.div
      className="anime-status-panel"
      initial={{ opacity: 0, scale: 0.94, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.2 }}
    >
      <motion.div
        className="anime-float-badge top-badge"
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <Flame size={13} />
        <span>RANK: S-TIER</span>
      </motion.div>

      <div className="system-window-card glass-card">
        <div className="system-scanline" aria-hidden="true" />

        <div className="system-window-head">
          <span className="sys-tag">
            <Zap size={12} /> SYSTEM // PLAYER STATUS
          </span>
          <span className="sys-jp">POWER SYNC · ON</span>
        </div>

        {/* Custom Animated Cyber-Anime Character SVG Emblem */}
        <div className="anime-avatar-stage">
          <motion.div
            className="avatar-aura-ring"
            animate={{ rotate: 360 }}
            transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
            aria-hidden="true"
          />
          <motion.div
            className="avatar-aura-ring inner"
            animate={{ rotate: -360 }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            aria-hidden="true"
          />

          <svg
            viewBox="0 0 240 240"
            className="anime-character-svg"
            role="img"
            aria-label="Anime Cyber Developer Emblem"
          >
            <defs>
              <linearGradient id="hoodGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#1b1c30" />
                <stop offset="100%" stopColor="#090a14" />
              </linearGradient>
              <linearGradient id="neonRim" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#00f0ff" />
                <stop offset="50%" stopColor="#ff2a55" />
                <stop offset="100%" stopColor="#ff7b3d" />
              </linearGradient>
              <filter id="glowEye" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Hexagonal Anime Frame */}
            <polygon
              points="120,12 214,66 214,174 120,228 26,174 26,66"
              fill="rgba(8, 9, 18, 0.9)"
              stroke="url(#neonRim)"
              strokeWidth="2"
            />

            {/* Speed Slash Lines */}
            <line x1="36" y1="165" x2="96" y2="105" stroke="#ff2a55" strokeWidth="1.5" opacity="0.45" />
            <line x1="145" y1="135" x2="205" y2="75" stroke="#00f0ff" strokeWidth="1.5" opacity="0.45" />

            {/* Jacket / Techwear Shoulders */}
            <path
              d="M44 205 L66 146 L94 134 L120 152 L146 134 L174 146 L196 205 Z"
              fill="url(#hoodGrad)"
              stroke="#00f0ff"
              strokeOpacity="0.45"
              strokeWidth="1.5"
            />

            {/* Crimson Tech Scarf / Collar */}
            <path
              d="M78 138 L120 162 L162 138 L152 168 L120 178 L88 168 Z"
              fill="#ff2a55"
              fillOpacity="0.88"
            />

            {/* Anime Hood & Head Silhouette */}
            <path
              d="M72 124 C66 78, 86 44, 120 42 C154 44, 174 78, 168 124 L152 138 L120 148 L88 138 Z"
              fill="url(#hoodGrad)"
              stroke="url(#neonRim)"
              strokeWidth="2"
            />

            {/* Sharp Anime Hair Bangs */}
            <path
              d="M84 88 L98 66 L108 86 L122 58 L134 86 L146 68 L156 90 L138 98 L120 84 L102 98 Z"
              fill="#111324"
              stroke="#ff2a55"
              strokeOpacity="0.5"
              strokeWidth="1"
            />

            {/* Face Shadow */}
            <path
              d="M90 92 L120 84 L150 92 L146 124 L120 138 L94 124 Z"
              fill="#0b0c16"
            />

            {/* Glowing Anime Cyber Eyes */}
            <path
              d="M97 104 L112 108 L108 113 L96 109 Z"
              fill="#00f0ff"
              filter="url(#glowEye)"
            />
            <path
              d="M143 104 L128 108 L132 113 L144 109 Z"
              fill="#00f0ff"
              filter="url(#glowEye)"
            />

            {/* Circuit Collar Glyphs */}
            <line x1="98" y1="184" x2="112" y2="184" stroke="#00f0ff" strokeWidth="2" />
            <line x1="128" y1="184" x2="142" y2="184" stroke="#ff2a55" strokeWidth="2" />
          </svg>
        </div>

        <div className="player-meta-row">
          <div>
            <span className="player-label">PLAYER</span>
            <strong>REVANTH H M</strong>
          </div>
          <div>
            <span className="player-label">CLASS</span>
            <strong>ARCHITECT // DEVOPS</strong>
          </div>
          <div>
            <span className="player-label">LEVEL</span>
            <strong>BE ISE &apos;28</strong>
          </div>
        </div>

        <div className="player-bars">
          {STATUS_BARS.map((bar, i) => (
            <div key={bar.label} className="player-bar-row">
              <div className="player-bar-head">
                <span>{bar.label}</span>
                <strong>{bar.value}/100</strong>
              </div>
              <div className="player-bar-track">
                <motion.div
                  className="player-bar-fill"
                  style={{ background: bar.color }}
                  initial={{ width: 0 }}
                  animate={{ width: `${bar.value}%` }}
                  transition={{ duration: 0.9, delay: 0.35 + i * 0.12 }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="player-log-line">
          <Terminal size={13} />
          <AnimatePresence mode="wait">
            <motion.span
              key={EQUIPPED_LOGS[logIdx]}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
            >
              {EQUIPPED_LOGS[logIdx]}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>

      <motion.div
        className="anime-float-badge bottom-badge"
        animate={{ y: [0, 7, 0] }}
        transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
      >
        <Shield size={13} />
        <span>GUILD: 39 KAR NCC</span>
      </motion.div>
    </motion.div>
  );
}
