import { motion } from "framer-motion";

const categories = [
  {
    title: "Programming",
    skills: ["Python", "HTML", "CSS", "JavaScript", "Java", "C", "SQL & NoSQL"],
  },
  {
    title: "Machine Learning & AI",
    skills: [
      "Supervised Learning",
      "Computer Vision",
      "YOLO Object Detection",
      "Model Training & Evaluation",
      "Data Preprocessing",
      "Classification & Prediction",
    ],
  },
  {
    title: "Development & Integration",
    skills: [
      "Frontend & Backend Integration",
      "Database Connectivity",
      "API Handling",
      "Prototype Deployment",
    ],
  },
  {
    title: "Tools",
    skills: ["Git", "GitHub", "VS Code", "Streamlit"],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <p className="font-mono text-primary text-sm mb-2 tracking-widest">02</p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-12">
            Skills & <span className="text-gradient">Expertise</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true, margin: "-50px" }}
              className="bg-card border border-border rounded-lg p-6 hover:border-primary/30 transition-colors"
            >
              <h3 className="font-mono text-primary text-sm font-semibold mb-4 tracking-wide">
                {cat.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 text-xs font-mono bg-secondary text-secondary-foreground rounded-md"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
