import { motion } from "framer-motion";
import { BookOpen, Search, Share2, Layout, Type, FileText } from "lucide-react";

const services = [
  {
    title: "Blog Writing",
    desc: "Informative, well-researched blogs optimized for readability and engagement.",
    icon: <BookOpen className="service-icon" />,
  },
  {
    title: "SEO Content Writing",
    desc: "Keyword-driven content aligned with search intent and brand goals.",
    icon: <Search className="service-icon" />,
  },
  {
    title: "LinkedIn Content",
    desc: "Professional posts and articles to build credibility and reach.",
    icon: <Share2 className="service-icon" />,
  },
  {
    title: "Website Copywriting",
    desc: "Clear, persuasive landing page and product copy.",
    icon: <Layout className="service-icon" />,
  },
  {
    title: "Social Media Captions",
    desc: "Concise, platform-appropriate captions that drive interaction.",
    icon: <Type className="service-icon" />,
  },
  {
    title: "Article Writing",
    desc: "Structured long-form content with references and citations.",
    icon: <FileText className="service-icon" />,
  },
];

export function Services() {
  return (
    <section className="section services" id="services">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-title"
        >
          What I Offer
        </motion.h2>
        <div className="grid">
          {services.map((service, idx) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="card service-card"
            >
              <div className="service-icon-wrapper">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
