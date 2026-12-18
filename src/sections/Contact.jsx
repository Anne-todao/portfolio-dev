import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Copy, Check, ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { PERSONAL_INFO } from "../assets/portfolioData";
import TiltCard from "../animations/TiltCard";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = (e) => {
    e.preventDefault();
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contato" className="section-wrapper" style={{ paddingBottom: "4rem" }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <span className="section-eyebrow">05 // Conexão</span>
          <h2 className="section-title">
            Vamos <span className="animated-gradient-text">Conversar?</span>
          </h2>
          <p style={{ color: "var(--text-secondary)", maxWidth: "600px" }}>
            Estou aberta a oportunidades de estágio, posições júnior em Front-end e
            conexões profissionais. Escolha seu canal preferido:
          </p>
        </motion.div>

        <div className="contact-grid">
          {/* Card E-mail */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <TiltCard className="contact-card">
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div
                  className="skill-icon-box"
                  style={{ color: "#00f0ff", boxShadow: "0 0 20px rgba(0,240,255,0.2)" }}
                >
                  <Mail size={24} />
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.4rem",
                    padding: "0.4rem 0.75rem",
                    borderRadius: "8px",
                    border: "1px solid rgba(0, 240, 255, 0.3)",
                    background: "rgba(0, 240, 255, 0.08)",
                    color: "var(--neon-cyan)",
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.75rem",
                    cursor: "pointer",
                  }}
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copied ? "Copiado!" : "Copiar"}</span>
                </button>
              </div>

              <div>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem" }}>
                  E-mail
                </h3>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  style={{
                    color: "var(--text-secondary)",
                    fontSize: "0.92rem",
                    textDecoration: "none",
                    wordBreak: "break-all",
                  }}
                >
                  {PERSONAL_INFO.email}
                </a>
              </div>
            </TiltCard>
          </motion.div>

          {/* Card GitHub */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.08 }}
          >
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: "none", color: "inherit", display: "block" }}
            >
              <TiltCard className="contact-card">
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <div
                    className="skill-icon-box"
                    style={{ color: "#c084fc", boxShadow: "0 0 20px rgba(192,132,252,0.2)" }}
                  >
                    <FaGithub size={24} />
                  </div>
                  <ArrowUpRight size={20} color="#94a3b8" />
                </div>

                <div>
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem" }}>
                    GitHub
                  </h3>
                  <p style={{ color: "var(--text-secondary)", fontSize: "0.92rem" }}>
                    Repositórios e códigos
                  </p>
                </div>
              </TiltCard>
            </a>
          </motion.div>

          {/* Card LinkedIn */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.16 }}
          >
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: "none", color: "inherit", display: "block" }}
            >
              <TiltCard className="contact-card">
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <div
                    className="skill-icon-box"
                    style={{ color: "#38bdf8", boxShadow: "0 0 20px rgba(56,189,248,0.2)" }}
                  >
                    <FaLinkedin size={24} />
                  </div>
                  <ArrowUpRight size={20} color="#94a3b8" />
                </div>

                <div>
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem" }}>
                    LinkedIn
                  </h3>
                  <p style={{ color: "var(--text-secondary)", fontSize: "0.92rem" }}>
                    Trajetória profissional, conexões e novidades
                  </p>
                </div>
              </TiltCard>
            </a>
          </motion.div>
        </div>

        {/* Footer */}
        <footer
          style={{
            marginTop: "5rem",
            paddingTop: "2rem",
            borderTop: "1px solid rgba(56, 189, 248, 0.14)",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "1rem",
            fontFamily: "var(--font-mono)",
            fontSize: "0.8rem",
            color: "var(--text-muted)",
          }}
        >
          <span>© 2026 {PERSONAL_INFO.name} • Desenvolvedora Front-end</span>
          <span>Construído com React, Vite, GSAP & Framer Motion</span>
        </footer>
      </div>
    </section>
  );
}