import { motion } from "framer-motion";

const PETALS = [
  { id: 1, x: "6%", delay: 0, dur: 11, size: 10, color: "#ff2a55" },
  { id: 2, x: "18%", delay: 2.2, dur: 13, size: 7, color: "#00f0ff" },
  { id: 3, x: "31%", delay: 4.1, dur: 10, size: 9, color: "#ff5e1a" },
  { id: 4, x: "47%", delay: 1.1, dur: 14, size: 8, color: "#ff2a55" },
  { id: 5, x: "62%", delay: 3.4, dur: 12, size: 11, color: "#00f0ff" },
  { id: 6, x: "76%", delay: 0.8, dur: 11.5, size: 8, color: "#ff5e1a" },
  { id: 7, x: "88%", delay: 2.9, dur: 13.5, size: 9, color: "#ff2a55" },
  { id: 8, x: "94%", delay: 5.0, dur: 12.2, size: 7, color: "#9d4edd" },
];

export default function AnimeParticles() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 0,
        overflow: "hidden",
      }}
    >
      {PETALS.map((petal) => (
        <motion.span
          key={petal.id}
          style={{
            position: "absolute",
            left: petal.x,
            top: "-24px",
            width: petal.size,
            height: petal.size * 1.4,
            borderRadius: "80% 0 80% 0",
            background: petal.color,
            boxShadow: `0 0 14px ${petal.color}`,
            opacity: 0.45,
          }}
          animate={{
            y: ["0vh", "108vh"],
            x: [0, 36, -24, 20],
            rotate: [0, 180, 360],
            opacity: [0, 0.65, 0.55, 0],
          }}
          transition={{
            duration: petal.dur,
            delay: petal.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}
