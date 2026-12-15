import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { Terminal } from "lucide-react";

export default function Preloader({ onComplete }) {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const barRef = useRef(null);

  useEffect(() => {
    const counter = { val: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        setTimeout(() => {
          setVisible(false);
          if (onComplete) onComplete();
        }, 220);
      },
    });

    tl.to(counter, {
      val: 100,
      duration: 1.35,
      ease: "power3.inOut",
      onUpdate: () => {
        const rounded = Math.round(counter.val);
        setProgress(rounded);
        if (barRef.current) {
          barRef.current.style.width = `${rounded}%`;
        }
      },
    });

    return () => tl.kill();
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -24, filter: "blur(8px)" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            backgroundColor: "#03050c",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "1.5rem",
          }}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4 }}
            style={{
              width: "100%",
              maxWidth: "360px",
              display: "flex",
              flexDirection: "column",
              gap: "1rem",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                fontFamily: "var(--font-mono)",
                fontSize: "0.85rem",
                color: "var(--neon-cyan)",
              }}
            >
              <span style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
                <Terminal size={16} /> INITIALIZING_SYSTEM
              </span>
              <span>{progress}%</span>
            </div>

            <div
              style={{
                width: "100%",
                height: "4px",
                background: "rgba(56, 189, 248, 0.14)",
                borderRadius: "999px",
                overflow: "hidden",
              }}
            >
              <div
                ref={barRef}
                style={{
                  width: "0%",
                  height: "100%",
                  background: "linear-gradient(90deg, #00f0ff, #a855f7)",
                  boxShadow: "0 0 14px #00f0ff",
                }}
              />
            </div>

            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.75rem",
                color: "var(--text-muted)",
                textAlign: "center",
              }}
            >
              &lt;FrontEndPortfolio mode="cyberpunk" /&gt;
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}