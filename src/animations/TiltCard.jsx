import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useDevicePreferences } from "../hooks/useDevicePreferences";

export default function TiltCard({ children, className = "", style = {} }) {
  const cardRef = useRef(null);
  const { isTouchDevice, prefersReducedMotion } = useDevicePreferences();

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { stiffness: 260, damping: 22 };
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), springConfig);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), springConfig);

  const handleMouseMove = (e) => {
    if (isTouchDevice || prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(normX);
    y.set(normY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileTap={isTouchDevice ? { scale: 0.985 } : undefined}
      style={{
        perspective: 1000,
        rotateX: isTouchDevice || prefersReducedMotion ? 0 : rotateX,
        rotateY: isTouchDevice || prefersReducedMotion ? 0 : rotateY,
        transformStyle: "preserve-3d",
        ...style,
      }}
      className={`glass-panel ${className}`}
    >
      {children}
    </motion.div>
  );
}