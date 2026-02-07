import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "AI-Based Weed Detection System",
    points: [
      "Trained YOLO model for agricultural weed detection",
      "Integrated detection system with user interface",
      "Connected database for storing outputs",
      "Built working prototype for real-world use",
    ],
    tags: ["YOLO", "Computer Vision", "Database"],
  },
  {
    title: "Real Estate Price Prediction",
    points: [
      "Built predictive ML model for property valuation",
      "Applied feature engineering and preprocessing",
      "Designed simple interface for predictions",
    ],
    tags: ["Regression", "Feature Engineering", "ML"],
  },
  {
    title: "Gamified Quiz Generator",
    points: [
      "Developed dynamic quiz generation logic",
      "Implemented gamification features",
      "Built interactive user experience",
    ],
    tags: ["Gamification", "Interactive UI"],
  },
  {
    title: "Fashion MNIST Classification",
    points: [
      "Trained image classification model",
      "Optimized accuracy and evaluated performance",
    ],
    tags: ["Deep Learning", "Image Classification"],
  },
  {
    title: "Breast Cancer Detection Model",
    points: [
      "Built medical classification model",
      "Applied evaluation metrics and preprocessing techniques",
    ],
    tags: ["Healthcare", "Classification", "ML"],
  },
  {
    title: "AI Interview Assistant",
    points: [
      "Designed intelligent interview flow system",
      "Structured automated questioning logic",
      "Integrated basic NLP processing",
    ],
    tags: ["NLP", "AI", "Automation"],
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <p className="font-mono text-primary text-sm mb-2 tracking-widest">03</p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-12">
            Featured <span className="text-gradient">Projects</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              viewport={{ once: true, margin: "-50px" }}
              className="group bg-card border border-border rounded-lg p-6 hover:border-primary/40 hover:glow transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="font-semibold text-foreground text-base leading-snug pr-2">
                  {project.title}
                </h3>
                <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0 mt-0.5" />
              </div>

              <ul className="space-y-2 mb-5">
                {project.points.map((point, j) => (
                  <li key={j} className="text-muted-foreground text-sm flex items-start gap-2">
                    <span className="text-primary mt-1.5 w-1 h-1 bg-primary rounded-full flex-shrink-0" />
                    {point}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-mono text-primary/70 bg-primary/5 border border-primary/10 px-2 py-1 rounded"
                  >
                    {tag}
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

export default Projects;
