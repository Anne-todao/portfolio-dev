import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GraduationCap, CheckCircle2, Clock } from "lucide-react";
import { EDUCATION_TIMELINE } from "../assets/portfolioData";
import { useDevicePreferences } from "../hooks/useDevicePreferences";

gsap.registerPlugin(ScrollTrigger);

export default function Education() {
  const lineRef = useRef(null);
  const sectionRef = useRef(null);
  const { prefersReducedMotion } = useDevicePreferences();

  useEffect(() => {
    if (prefersReducedMotion || !lineRef.current || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0, transformOrigin: "top center" },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            end: "bottom 75%",
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section id="formacao" ref={sectionRef} className="section-wrapper">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <span className="section-eyebrow">04 // Trajetória</span>
          <h2 className="section-title">
            Formação <span className="animated-gradient-text">Acadêmica</span>
          </h2>
        </motion.div>

        <div className="timeline-container">
          <div ref={lineRef} className="timeline-line" />

          {EDUCATION_TIMELINE.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              className="timeline-item"
            >
              <span
                className="timeline-node"
                style={{
                  borderColor: item.highlight ? "#00f0ff" : "#a855f7",
                  boxShadow: item.highlight
                    ? "0 0 15px #00f0ff"
                    : "0 0 12px #a855f7",
                }}
              />

              <div className="glass-panel timeline-card">
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "0.5rem",
                    marginBottom: "0.65rem",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.8rem",
                      color: "var(--neon-cyan)",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.4rem",
                    }}
                  >
                    <GraduationCap size={16} />
                    {item.period}
                  </span>

                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.74rem",
                      padding: "0.24rem 0.65rem",
                      borderRadius: "999px",
                      background: "rgba(168, 85, 247, 0.14)",
                      border: "1px solid rgba(168, 85, 247, 0.35)",
                      color: "#e9d5ff",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.35rem",
                    }}
                  >
                    {item.status === "Certificado" ? (
                      <CheckCircle2 size={13} />
                    ) : (
                      <Clock size={13} />
                    )}
                    {item.status}
                  </span>
                </div>

                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.25rem",
                    fontWeight: 700,
                    marginBottom: "0.25rem",
                  }}
                >
                  {item.title}
                </h3>

                <p
                  style={{
                    fontSize: "0.86rem",
                    color: "var(--neon-electric)",
                    marginBottom: "0.6rem",
                  }}
                >
                  {item.subtitle}
                </p>

                <p style={{ color: "var(--text-secondary)", fontSize: "0.93rem" }}>
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}