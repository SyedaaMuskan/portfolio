import { motion } from "framer-motion";

const groups = [
  {
    title: "Languages & Core CS",
    items: ["Python", "Java", "SQL", "Data Structures & Algorithms", "OOP"],
  },
  {
    title: "AI & Machine Learning",
    items: ["Scikit-learn", "Pandas", "NumPy", "LLMs", "NLP", "AI Agents", "Prompt Engineering", "Generative AI"],
  },
  {
    title: "Development",
    items: ["FastAPI", "Flask", "REST APIs", "MySQL", "Git", "GitHub"],
  },
  {
    title: "AI Platforms & Tools",
    items: ["Azure AI", "Google AI Studio", "Hugging Face", "Jupyter Notebook", "VS Code"],
    highlight: true,
  },
];

export default function TechStack() {
  return (
    <section id="skills" className="bg-cream-light py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-mocha text-xs font-semibold uppercase tracking-widest">
            Technical Stack
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-semibold text-espresso-dark mt-4">
            Technologies I work with
          </h2>
          <p className="text-espresso/60 text-lg mt-4 max-w-xl">
            Full-stack fundamentals paired with a growing AI & ML toolkit.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mt-14">
          {groups.map((group, i) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className={`rounded-3xl p-8 border ${
                group.highlight
                  ? "bg-espresso-dark border-espresso-dark text-cream-light"
                  : "bg-ivory border-sand"
              }`}
            >
              <h3
                className={`font-display text-xl font-semibold mb-5 ${
                  group.highlight ? "text-cream-light" : "text-espresso-dark"
                }`}
              >
                {group.title}
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className={`text-sm px-4 py-2 rounded-full font-medium ${
                      group.highlight
                        ? "bg-cream/10 text-cream/90"
                        : "bg-cream text-espresso/80"
                    }`}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
