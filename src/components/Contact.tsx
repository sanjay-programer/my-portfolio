import { motion } from "framer-motion";
import { Mail, Linkedin, Phone } from "lucide-react";

const contactLinks = [
  {
    icon: Mail,
    label: "Email",
    value: "sanjayparihar0625@gmail.com",
    href: "mailto:sanjayparihar0625@gmail.com",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "Sanjay G",
    href: "https://www.linkedin.com/in/sanjay-g-5a7813314/",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 8310455605",
    href: "tel:+918310455605",
  },
];

const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <p className="font-mono text-primary text-sm mb-2 tracking-widest">04</p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <p className="text-muted-foreground mb-12 max-w-md mx-auto">
            I'm always open to discussing new projects, collaborations, or opportunities.
          </p>
        </motion.div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          {contactLinks.map((link, i) => (
            <motion.a
              key={link.label}
              href={link.href}
              target={link.label === "LinkedIn" ? "_blank" : undefined}
              rel={link.label === "LinkedIn" ? "noopener noreferrer" : undefined}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 px-6 py-4 bg-card border border-border rounded-lg hover:border-primary/40 hover:glow transition-all duration-300 w-full sm:w-auto"
            >
              <link.icon className="w-5 h-5 text-primary" />
              <div className="text-left">
                <p className="text-xs font-mono text-muted-foreground">{link.label}</p>
                <p className="text-sm text-foreground">{link.value}</p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;
