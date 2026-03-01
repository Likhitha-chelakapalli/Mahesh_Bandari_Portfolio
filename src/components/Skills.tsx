import { motion } from "framer-motion";
import {
  MessageSquare,
  Users,
  Clock,
  Monitor,
  PenTool,
  Search,
  Target,
} from "lucide-react";

const skillCategories = [
  {
    title: "Communication",
    icon: <MessageSquare className="skill-icon" />,
    skills: [
      "Verbal & Written Communication",
      "Interpersonal Skills",
      "Journalistic Reporting",
    ],
  },
  {
    title: "Collaboration",
    icon: <Users className="skill-icon" />,
    skills: [
      "Teamwork",
      "Cross-functional Collaboration",
      "Stakeholder Management",
    ],
  },
  {
    title: "Efficiency",
    icon: <Clock className="skill-icon" />,
    skills: ["Time Management", "Project Planning", "Adaptability"],
  },
  {
    title: "Digital Literacy",
    icon: <Monitor className="skill-icon" />,
    skills: ["MS Office Suite", "Google Workspace", "Grammarly", "Canva"],
  },
  {
    title: "Content Creation",
    icon: <PenTool className="skill-icon" />,
    skills: ["Blog Writing", "SEO Copywriting", "LinkedIn Content"],
  },
  {
    title: "Research",
    icon: <Search className="skill-icon" />,
    skills: ["Fact-checking", "Source Verification", "Market Analysis"],
  },
  {
    title: "Strategic Thinking",
    icon: <Target className="skill-icon" />,
    skills: ["Problem Solving", "Decision Making", "Business Understanding"],
  },
];

export function Skills() {
  return (
    <section className="section skills" id="skills">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-title"
        >
          My Skills
        </motion.h2>
        <div className="skills-grid">
          {skillCategories.map((cat, idx) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="skill-category-card"
            >
              <div className="skill-category-header">
                {cat.icon}
                <h3>{cat.title}</h3>
              </div>
              <ul className="skill-list">
                {cat.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
