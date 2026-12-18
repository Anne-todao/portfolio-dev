import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Code2 } from "lucide-react";

const NAV_ITEMS = [
  { id: "inicio", label: "Início" },
  { id: "sobre", label: "Sobre Mim" },
  { id: "habilidades", label: "Habilidades" },
  { id: "projetos", label: "Projetos" },
  { id: "formacao", label: "Formação" },
  { id: "contato", label: "Contato" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("inicio");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 220;
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(item.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (id) => {
    setActiveSection(id);
    setMobileOpen(false);
  };

  return (
    <header className="navbar-wrapper">
      <motion.nav
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="navbar-inner"
      >
        <a
          href="#inicio"
          className="nav-brand"
          onClick={() => handleNavClick("inicio")}
        >
          <span className="nav-brand-dot" />
          <Code2 size={18} color="#00f0ff" />
          <span>DEV.PORTFOLIO</span>
        </a>

        {/* Menu Desktop */}
        <ul className="nav-links-desktop">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`nav-link-item ${isActive ? "active" : ""}`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      className="nav-active-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    />
                  )}
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Botão Menu Mobile */}
        <button
          type="button"
          className="mobile-menu-btn"
          aria-label="Abrir ou fechar menu"
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </motion.nav>

      {/* Dropdown Mobile */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -14, scale: 0.97 }}
            transition={{ duration: 0.25 }}
            style={{
              maxWidth: "var(--container-width)",
              margin: "0.6rem auto 0",
              padding: "1rem",
              borderRadius: "16px",
              background: "rgba(6, 11, 26, 0.95)",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(0, 240, 255, 0.28)",
              display: "flex",
              flexDirection: "column",
              gap: "0.4rem",
            }}
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => handleNavClick(item.id)}
                style={{
                  padding: "0.75rem 1rem",
                  borderRadius: "10px",
                  textDecoration: "none",
                  fontWeight: 600,
                  color:
                    activeSection === item.id ? "var(--neon-cyan)" : "var(--text-primary)",
                  background:
                    activeSection === item.id ? "rgba(0, 240, 255, 0.1)" : "transparent",
                }}
              >
                {item.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}