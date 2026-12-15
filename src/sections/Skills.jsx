import { motion } from "framer-motion";
import { FaHtml5, FaCss3Alt, FaJs, FaGitAlt, FaGithub, FaDatabase } from "react-icons/fa";
import { TbSql } from "react-icons/tb";
import { SKILLS_LIST } from "../assets/portfolioData";
import TiltCard from "../animations/TiltCard";

const ICON_MAP = {
  html5: FaHtml5,
  css3: FaCss3Alt,
  javascript: FaJs,
  sql: TbSql,
  database: FaDatabase,
  git: FaGitAlt,
  github: FaGithub,
};

export default function Skills() {
  return (
    <section id="habilidades" className="section-wrapper">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <span className="section-eyebrow">02 // Stack Tecnológica</span>
          <h2 className="section-title">
            Minhas <span className="animated-gradient-text">Habilidades</span>
          </h2>
        </motion.div>

        <div className="skills-grid">
          {SKILLS_LIST.map((skill, index) => {
            const IconComponent = ICON_MAP[skill.id];

            return (
              <motion.div
                key={skill.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: index * 0.07 }}
              >
                <TiltCard className="skill-card">
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <motion.div
                      whileHover={{ rotate: [0, -10, 10, 0], scale: 1.12 }}
                      transition={{ duration: 0.45 }}
                      className="skill-icon-box"
                      style={{
                        color: skill.color,
                        boxShadow: `0 0 22px ${skill.color}28`,
                      }}
                    >
                      {IconComponent && <IconComponent />}
                    </motion.div>

                    <span className="skill-tag">{skill.tag}</span>
                  </div>

                  <h3
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "1.25rem",
                      fontWeight: 700,
                    }}
                  >
                    {skill.name}
                  </h3>

                  <p style={{ color: "var(--text-secondary)", fontSize: "0.92rem" }}>
                    {skill.description}
                  </p>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}