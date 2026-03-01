import { motion } from "framer-motion";
import { GraduationCap, BookOpen } from "lucide-react";

const educationData = [
  {
    institution: "DR. B.R. AMBEDKAR OPEN UNIVERSITY",
    period: "2021-2024",
    degree: "Bachelor of Arts - B.A. (Journalism)",
    result: "CGPA-5.95",
    icon: <GraduationCap size={24} />,
  },
  {
    institution: "ARUNODAYA MPHА (M) TRAINING INSTITUTЕ",
    period: "2018-2020",
    degree: "Diploma in Multi Purpose Health Assistant",
    result: "PERCENTAGE - 49.25",
    icon: <BookOpen size={24} />,
  },
  {
    institution: "USHODAYA JUNIOR COLLEGE",
    period: "2016-2018",
    degree: "Higher Secondary Education - BIPC",
    result: "MARKS-690",
    icon: <BookOpen size={24} />,
  },
  {
    institution: "SRI SARASWATHI SHISHU MANDIR",
    period: "2015-2016",
    degree: "Secondary Education",
    result: "CGPA -8.5",
    icon: <BookOpen size={24} />,
  },
];

export function Education() {
  return (
    <section className="section education" id="education">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-title"
        >
          Education
        </motion.h2>
        <div className="education-timeline">
          {educationData.map((item, idx) => (
            <motion.div
              key={item.institution}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="education-item"
            >
              <div className="education-icon">{item.icon}</div>
              <div className="education-content">
                <span className="education-period">{item.period}</span>
                <h3 className="education-institution">{item.institution}</h3>
                <p className="education-degree">{item.degree}</p>
                <p className="education-result">{item.result}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
