import { motion } from "framer-motion";

export default function NeonButton({
  children,
  href,
  variant = "primary",
  onClick,
  target,
  rel,
}) {
  const className = `neon-btn ${
    variant === "primary" ? "neon-btn-primary" : "neon-btn-secondary"
  }`;

  if (href) {
    return (
      <motion.a
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        whileHover={{ y: -3, scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: "spring", stiffness: 400, damping: 20 }}
        className={className}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ y: -3, scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
      className={className}
    >
      {children}
    </motion.button>
  );
}