import { motion } from "framer-motion";
import { ExternalLink, Stethoscope } from "lucide-react";
import { PROJECTS_LIST } from "../assets/portfolioData";
import TiltCard from "../animations/TiltCard";

export default function Projects() {
  return (
    <section id="projetos" className="section-wrapper">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <span className="section-eyebrow">03 // Portfólio</span>
          <h2 className="section-title">
            Projetos <span className="animated-gradient-text">Desenvolvidos</span>
          </h2>
        </motion.div>

        <div className="projects-grid">
          {PROJECTS_LIST.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
            >
              <TiltCard className="project-card">
                <div className="project-preview">
                  <div className="project-preview-icon" aria-hidden="true">
                    <Stethoscope size={48} strokeWidth={1.6} />
                  </div>
                </div>

                <div className="project-content">
                  <div className="project-meta">
                    <span className="project-category">{project.category}</span>
                    <span className="project-status">{project.status}</span>
                  </div>

                  <h3 className="project-title">{project.name}</h3>
                  <p className="project-description">{project.description}</p>
                  <p className="project-note">{project.note}</p>

                  <div className="project-technologies" aria-label="Tecnologias utilizadas">
                    {project.technologies.map((technology) => (
                      <span className="project-tech" key={technology}>
                        {technology}
                      </span>
                    ))}
                  </div>

                  <a
                    className="neon-btn project-link"
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Ver projeto
                    <ExternalLink size={17} />
                  </a>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
