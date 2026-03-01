import { motion } from "framer-motion";

export function Navbar() {
  const navItems = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#portfolio" },
    { name: "Education", href: "#education" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <motion.nav initial={{ y: -100 }} animate={{ y: 0 }} className="navbar">
      <div className="nav-content">
        <motion.div whileHover={{ scale: 1.05 }} className="nav-logo">
          Mahesh Bandari
        </motion.div>
        <div className="nav-links">
          {navItems.map((item) => (
            <a key={item.name} href={item.href} className="nav-link">
              {item.name}
            </a>
          ))}
          <a
            href="#contact"
            className="btn secondary nav-resume-btn"
          >
            Work with Me
          </a>
        </div>
      </div>
    </motion.nav>
  );
}
