import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useDevicePreferences } from "../hooks/useDevicePreferences";

export default function TypewriterText({ text, delay = 900, speed = 42 }) {
  const { prefersReducedMotion } = useDevicePreferences();
  const [displayedText, setDisplayedText] = useState(prefersReducedMotion ? text : "");

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayedText(text);
      return;
    }

    let index = 0;
    let intervalId;

    const startTimeout = setTimeout(() => {
      intervalId = setInterval(() => {
        index += 1;
        setDisplayedText(text.slice(0, index));
        if (index >= text.length) {
          clearInterval(intervalId);
        }
      }, speed);
    }, delay);

    return () => {
      clearTimeout(startTimeout);
      if (intervalId) clearInterval(intervalId);
    };
  }, [text, delay, speed, prefersReducedMotion]);

  return (
    <span>
      {displayedText}
      <motion.span
        animate={{ opacity: [1, 0, 1] }}
        transition={{ duration: 0.85, repeat: Infinity, ease: "linear" }}
        style={{
          display: "inline-block",
          width: "2px",
          height: "1.15em",
          backgroundColor: "var(--neon-cyan)",
          marginLeft: "4px",
          verticalAlign: "middle",
          boxShadow: "0 0 8px var(--neon-cyan)",
        }}
      />
    </span>
  );
}