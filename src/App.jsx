import { MotionConfig } from "framer-motion";
import Preloader from "./animations/Preloader";
import ParticleBackground from "./animations/ParticleBackground";
import CursorGlow from "./animations/CursorGlow";
import ScrollProgress from "./components/ScrollProgress";
import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Education from "./sections/Education";
import Contact from "./sections/Contact";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      {/* Tela de carregamento inicial */}
      <Preloader />

      {/* Camadas atmosféricas de fundo */}
      <div className="cyber-grid-overlay" />
      <div className="ambient-orb ambient-orb-1" />
      <div className="ambient-orb ambient-orb-2" />
      <ParticleBackground />
      <CursorGlow />

      {/* Indicador de rolagem e Navegação */}
      <ScrollProgress />
      <Navbar />

      {/* Conteúdo Principal */}
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
    </MotionConfig>
  );
}