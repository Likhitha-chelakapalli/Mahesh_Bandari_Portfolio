import { motion } from "framer-motion";
import { Mail, Phone, Linkedin, Download } from "lucide-react";

export function Hero() {
  return (
    <section className="section hero">
      <div className="hero-content">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="hero-greeting">Hi, I'm</span>
          <h1 className="hero-name">MAHESH BANDARI</h1>
          <h2 className="hero-title">
            Aspiring SEO Content Writer & Journalism Graduate
          </h2>
          <p className="hero-tagline">
            Crafting clear, research driven content that connects brands with
            audiences.
          </p>
          <div className="hero-cta">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#portfolio"
              className="btn primary"
            >
              View My Work
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#contact"
              className="btn secondary"
            >
              Hire Me
            </motion.a>
          </div>
          <div className="hero-social">
            <a href="mailto:maheshbandari634@gmail.com" title="Email">
              <Mail size={20} />
            </a>
            <a href="tel:+919133629125" title="Phone">
              <Phone size={20} />
            </a>
            <a
              href="https://linkedin.com/in/mahesh-bandari634"
              target="_blank"
              rel="noopener noreferrer"
              title="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="/Mahesh_Resume.pdf"
              className="resume-download"
              download="Mahesh_Bandari_Resume.pdf"
              title="Download Resume"
            >
              <Download size={20} /> <span>Resume</span>
            </a>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="hero-image-container"
        >
          <img
            src="/Mahesh_bandari_image.png"
            alt="Mahesh Bandari"
            className="hero-profile-image"
          />
        </motion.div>
      </div>
    </section>
  );
}
