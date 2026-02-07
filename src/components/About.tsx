import { motion } from "framer-motion";

const About = () => {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <p className="font-mono text-primary text-sm mb-2 tracking-widest">01</p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-8">
            About <span className="text-gradient">Me</span>
          </h2>

          <div className="space-y-5 text-muted-foreground leading-relaxed text-base sm:text-lg">
            <p>
              I am an engineering student with a deep focus on Artificial Intelligence and Machine Learning. 
              My work spans training, evaluating, and deploying ML models across multiple domains — including 
              computer vision, healthcare diagnostics, and predictive analytics systems.
            </p>
            <p>
              What sets me apart is my emphasis on <span className="text-foreground font-medium">real-world implementation</span>. 
              I don't just build models — I build functional prototypes that integrate models with user interfaces 
              and databases, creating practical solutions that solve tangible problems.
            </p>
            <p>
              From agricultural weed detection to medical diagnosis, I approach each project with a systems-thinking 
              mindset, ensuring every component — data pipeline, model, interface, and storage — works together seamlessly.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
