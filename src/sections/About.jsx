import { motion } from "framer-motion";
import { UserCheck, Cpu, Sparkles } from "lucide-react";
import { ABOUT_PARAGRAPHS } from "../assets/portfolioData";
import TiltCard from "../animations/TiltCard";

export default function About() {
  return (
    <section id="sobre" className="section-wrapper">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <span className="section-eyebrow">01 // Perfil</span>
          <h2 className="section-title">
            Sobre <span className="animated-gradient-text">Mim</span>
          </h2>
        </motion.div>

        <div className="about-grid">
          {/* Card Principal com a História */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
          >
            <TiltCard className="about-text-card">
              {ABOUT_PARAGRAPHS.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </TiltCard>
          </motion.div>

          {/* Card Lateral Estilo Terminal */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1 }}
          >
            <TiltCard className="about-terminal-card" style={{ height: "100%" }}>
              <div>
                <div className="terminal-dots">
                  <span style={{ background: "#ef4444" }} />
                  <span style={{ background: "#eab308" }} />
                  <span style={{ background: "#22c55e" }} />
                </div>

                <p style={{ color: "var(--neon-cyan)", marginBottom: "0.75rem" }}>
                  $ cat developer_profile.json
                </p>

                <pre
                  style={{
                    color: "#e2e8f0",
                    whiteSpace: "pre-wrap",
                    lineHeight: 1.75,
                    fontSize: "0.82rem",
                  }}
                >
{`{
  "foco": "Desenvolvimento Front-end",
  "formacao_tecnica": "Desenvolvimento de Sistemas (2026)",
  "proximo_passo": "Graduação em TI (2027)",
  "objetivo": "Primeira oportunidade profissional",
  "mindset": [
    "Curiosidade",
    "Dedicação",
    "Resolução de problemas"
  ]
}`}
                </pre>
              </div>

              <div
                style={{
                  marginTop: "1.5rem",
                  paddingTop: "1rem",
                  borderTop: "1px solid rgba(56, 189, 248, 0.18)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.65rem",
                  fontFamily: "var(--font-sans)",
                  fontSize: "0.85rem",
                  color: "var(--text-secondary)",
                }}
              >
                <span style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <Cpu size={16} color="#00f0ff" /> Lógica + Criatividade Digital
                </span>
                <span style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <UserCheck size={16} color="#a855f7" /> Pronta para novos desafios
                </span>
                <span style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <Sparkles size={16} color="#38bdf8" /> Aprendizado contínuo
                </span>
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}