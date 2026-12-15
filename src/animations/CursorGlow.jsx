import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useDevicePreferences } from "../hooks/useDevicePreferences";

export default function CursorGlow() {
  const { isTouchDevice, prefersReducedMotion } = useDevicePreferences();

  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  const springConfig = { damping: 28, stiffness: 220, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  useEffect(() => {
    if (isTouchDevice || prefersReducedMotion) return;

    const handleMove = (e) => {
      mouseX.set(e.clientX - 210);
      mouseY.set(e.clientY - 210);
    };

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, [isTouchDevice, prefersReducedMotion, mouseX, mouseY]);

  if (isTouchDevice || prefersReducedMotion) return null;

  return (
    <motion.div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        x: smoothX,
        y: smoothY,
        width: 420,
        height: 420,
        borderRadius: "50%",
        background:
          "radial-gradient(circle, rgba(0, 240, 255, 0.13) 0%, rgba(168, 85, 247, 0.08) 42%, transparent 72%)",
        pointerEvents: "none",
        zIndex: 1,
        filter: "blur(18px)",
      }}
    />
  );
}