import { motion } from "framer-motion";

export function About() {
  return (
    <section className="section about" id="about">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-title"
        >
          About Me
        </motion.h2>
        <div className="about-grid">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="about-text"
          >
            <p className="about-description">
              BA Arts graduate with a background in Journalism, bringing strong
              communication, writing, research, and analytical skills. Capable
              of creating clear, well-structured content while also
              understanding business needs and client requirements.
            </p>
            <p className="about-description">
              Detail-oriented, adaptable, and quick to learn, with the ability
              to collaborate effectively across teams. Eager to contribute to
              organizational growth by applying creativity, problem-solving
              abilities, and a strong work ethic in a professional environment.
            </p>
            <div className="about-strengths">
              <div className="strength-card">
                <h3>Creativity</h3>
                <p>Developing unique perspectives and engaging narratives.</p>
              </div>
              <div className="strength-card">
                <h3>Research</h3>
                <p>In-depth analysis and fact-checking for accurate content.</p>
              </div>
              <div className="strength-card">
                <h3>SEO Optimization</h3>
                <p>Writing content that ranks and converts.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
