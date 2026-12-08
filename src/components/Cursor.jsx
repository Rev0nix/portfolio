import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Cursor() {
  const [enabled] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(pointer: fine)").matches
  );
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    if (!enabled) return;

    const move = (event) => {
      setPosition({ x: event.clientX, y: event.clientY });
      const target = event.target.closest("a, button, input, textarea, [data-cursor]");
      setHovering(Boolean(target));
    };

    window.addEventListener("mousemove", move, { passive: true });
    return () => window.removeEventListener("mousemove", move);
  }, [enabled]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className={`custom-cursor ${hovering ? "cursor-hover" : ""}`}
      animate={{
        x: position.x,
        y: position.y,
        scale: hovering ? 1.75 : 1,
      }}
      transition={{
        type: "spring",
        stiffness: 520,
        damping: 35,
        mass: 0.2,
      }}
    >
      <span />
    </motion.div>
  );
}
