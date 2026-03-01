import "./App.css";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Services } from "./components/Services";
import { Portfolio } from "./components/Portfolio";
import { Skills } from "./components/Skills";
import { Education } from "./components/Education";
import { Contact } from "./components/Contact";
import { motion, useScroll, useSpring } from "framer-motion";
import { Linkedin, Mail, Phone } from "lucide-react";

function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div className="app-container">
      <motion.div className="progress-bar" style={{ scaleX }} />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <Skills />
        <Education />
        <Contact />
      </main>
      <footer className="modern-footer">
        <div className="container footer-content">
          <div className="footer-brand">
            <h2 className="footer-logo">Mahesh Bandari</h2>
            <p className="footer-tagline">
              Aspiring SEO Content Writer & Journalism Graduate crafting research-driven content.
            </p>
          </div>
          
          <div className="footer-links-grid">
            <div className="footer-col">
              <h4>Quick Links</h4>
              <ul>
                <li><a href="#about">About Me</a></li>
                <li><a href="#skills">My Skills</a></li>
                <li><a href="#portfolio">Work Samples</a></li>
                <li><a href="#contact">Get in Touch</a></li>
              </ul>
            </div>
            
            <div className="footer-col">
              <h4>Connect</h4>
              <div className="footer-social">
                <a href="https://linkedin.com/in/mahesh-bandari634" target="_blank" rel="noopener noreferrer" title="LinkedIn">
                  <Linkedin size={20} />
                </a>
                <a href="mailto:maheshbandari634@gmail.com" title="Email">
                  <Mail size={20} />
                </a>
                <a href="tel:+919133629125" title="Phone">
                  <Phone size={20} />
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Mahesh Bandari. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
