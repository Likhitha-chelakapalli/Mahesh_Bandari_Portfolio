import { motion } from "framer-motion";
import { Mail, Phone, Linkedin, Send } from "lucide-react";

export function Contact() {
  return (
    <section className="section contact" id="contact">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-title"
        >
          Get In Touch
        </motion.h2>
        <div className="contact-grid">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="contact-info"
          >
            <h3>Let's collaborate on your next project</h3>
            <p>
              I'm always open to discussing new projects, creative ideas or
              opportunities to be part of your visions.
            </p>

            <div className="contact-methods">
              <a
                href="mailto:maheshbandari634@gmail.com"
                className="contact-method"
              >
                <div className="contact-icon-wrapper">
                  <Mail />
                </div>
                <div>
                  <span className="label">Email</span>
                  <span className="value">maheshbandari634@gmail.com</span>
                </div>
              </a>
              <a href="tel:+919133629125" className="contact-method">
                <div className="contact-icon-wrapper">
                  <Phone />
                </div>
                <div>
                  <span className="label">Phone</span>
                  <span className="value">+91 9133629125</span>
                </div>
              </a>
              <a
                href="https://linkedin.com/in/mahesh-bandari634"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-method"
              >
                <div className="contact-icon-wrapper">
                  <Linkedin />
                </div>
                <div>
                  <span className="label">LinkedIn</span>
                  <span className="value">
                    linkedin.com/in/mahesh-bandari634
                  </span>
                </div>
              </a>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="contact-form"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                placeholder="Enter your full name"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                placeholder="Enter your email address"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                rows={5}
                placeholder="How can I help you? (e.g., Blog writing, SEO optimization, etc.)"
                required
              ></textarea>
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="btn primary submit-btn"
            >
              <span>Send Message</span> <Send size={18} />
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
