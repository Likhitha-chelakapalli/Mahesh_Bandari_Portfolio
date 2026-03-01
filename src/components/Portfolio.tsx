import { motion } from "framer-motion";
import { ExternalLink, Folder } from "lucide-react";

type Sample = {
  title: string;
  type: "Blog" | "Article" | "LinkedIn Post" | "Website Content";
  niche: string;
  description: string;
  link?: string;
};

const samples: Sample[] = [
  {
    title: "Carousel Work Sample-Instagram",
    type: "LinkedIn Post",
    niche: "Social Media",
    description:
      "Creative content strategy and visual storytelling for high impact Instagram presence.",
    link: "https://drive.google.com/file/d/131oDru1x24CXg9sZZuAbRJuMzFwBJ4Vf/view?usp=sharing",
  },
  {
    title: "Text Post Content",
    type: "LinkedIn Post",
    niche: "General",
    description:
      "Engagement focused social media post demonstrating structured writing and clarity.",
    link: "https://drive.google.com/file/d/1uqJD8JQuJxr1JixgsOJqEET8TtMhg5wV/view?usp=sharing",
  },
  {
    title: "SEO Optimized Blog",
    type: "Blog",
    niche: "SEO",
    description:
      "In depth blog post optimized for search engines and reader retention.",
    link: "https://docs.google.com/document/d/122deLmTCijTHJPScC0ibjOLzPeMBGJuvZTTGvzqgt9k/edit?usp=drivesdk",
  },
  {
    title: "SEO Website Content",
    type: "Website Content",
    niche: "SEO",
    description:
      "Strategic website copy focused on search intent and user conversion.",
    link: "https://docs.google.com/document/d/1uCrnio3ax5Gi_mWZX_3Wr_xK-e9PKJda3kzJCWIMld0/edit?usp=drivesdk",
  },
  {
    title: "Professional Email Writing",
    type: "Article",
    niche: "Communication",
    description:
      "Examples of effective, clear, and professional email communication for business needs.",
    link: "https://docs.google.com/document/d/1cDDj_YzTNLsF_vXhsnV77VYVMPHGRrIrkcHoXEEOyjQ/edit?usp=drivesdk",
  },
];

export function Portfolio() {
  return (
    <section className="section portfolio" id="portfolio">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-title"
        >
          My Projects
        </motion.h2>
        <div className="grid portfolio-grid">
          {samples.map((s, idx) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="card portfolio-card"
            >
              <div className="portfolio-header">
                <Folder className="folder-icon" size={32} />
                <div className="portfolio-badges">
                  <span className="badge type">{s.type}</span>
                  <span className="badge niche">{s.niche}</span>
                </div>
              </div>
              <h3 className="portfolio-title">{s.title}</h3>
              <p className="portfolio-desc">{s.description}</p>
              <motion.a
                whileHover={{ x: 5 }}
                href={s.link || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="portfolio-link"
              >
                <span>View Sample</span> <ExternalLink size={16} />
              </motion.a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
