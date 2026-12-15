import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight, Mail, Sparkles, Terminal } from "lucide-react";
import { PERSONAL_INFO } from "../assets/portfolioData";
import TypewriterText from "../components/TypewriterText";
import NeonButton from "../components/NeonButton";
import HeroCanvas3D from "../animations/HeroCanvas3D";
import { useDevicePreferences } from "../hooks/useDevicePreferences";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const heroRef = useRef(null);
  const visualRef = useRef(null);
  const { prefersReducedMotion } = useDevicePreferences();

  useEffect(() => {
    if (prefersReducedMotion || !heroRef.current || !visualRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(visualRef.current, {
        yPercent: 18,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section id="inicio" ref={heroRef} className="hero-section">
      <div className="container">
        <div className="hero-grid">
          {/* Coluna Esquerda: Apresentação */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-badge">
              <span className="pulse-dot" />
              <span>{PERSONAL_INFO.availability}</span>
            </div>

            <h1 className="hero-name">
              Olá, eu sou{" "}
              <span className="animated-gradient-text">{PERSONAL_INFO.name}</span>
            </h1>

            <div className="hero-role">
              <Terminal size={20} color="#00f0ff" />
              <span>{PERSONAL_INFO.role}</span>
            </div>

            <div className="hero-tagline-box">
              <TypewriterText text={PERSONAL_INFO.tagline} delay={650} speed={40} />
            </div>

            <div className="hero-actions">
              <NeonButton href="#habilidades" variant="primary">
                <span>Conhecer Habilidades</span>
                <ArrowDownRight size={19} />
              </NeonButton>

              <NeonButton href="#contato" variant="secondary">
                <Mail size={18} />
                <span>Entrar em Contato</span>
              </NeonButton>
            </div>
          </motion.div>

          {/* Coluna Direita: Cena 3D + Chips Flutuantes */}
          <motion.div
            ref={visualRef}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="hero-visual-wrapper"
          >
            <HeroCanvas3D />

            <motion.div
              animate={prefersReducedMotion ? undefined : { y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="floating-code-chip"
              style={{ top: "10%", left: "4%" }}
            >
              <span style={{ color: "#00f0ff" }}>const</span> interface ={" "}
              <span style={{ color: "#c084fc" }}>"Criativa"</span>;
            </motion.div>

            <motion.div
              animate={prefersReducedMotion ? undefined : { y: [0, 11, 0] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
              className="floating-code-chip"
              style={{ bottom: "12%", right: "4%", display: "flex", alignItems: "center", gap: "0.4rem" }}
            >
              <Sparkles size={14} color="#38bdf8" />
              <span>UI / UX • Front-end</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}