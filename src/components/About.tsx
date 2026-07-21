import { motion } from "framer-motion";

const stack = ["Python", "FastAPI", "LLMs", "Azure AI", "Scikit-learn", "React"];

export default function About() {
  return (
    <section id="about" className="bg-espresso-dark text-cream-light py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          <span className="text-taupe text-xs font-semibold uppercase tracking-widest">
            About Me
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-semibold mt-4 mb-6">
            Hello!
          </h2>
          <p className="text-cream/80 text-lg leading-relaxed">
            I'm <span className="font-semibold text-cream">Syeda Muskan</span>,
            an AI &amp; Machine Learning student at the University of Sindh,
            based in Hyderabad, Pakistan. I build AI-powered applications —
            intelligent assistants, cybersecurity tools, and agentic
            systems — with a strong foundation in Python, data structures,
            and machine learning fundamentals.
          </p>
          <p className="text-cream/70 mt-4 leading-relaxed">
            Currently deepening my expertise in NLP, LLM applications, and
            AI agent development, while actively building for hackathons
            and real-world use cases.
          </p>

          <div className="flex flex-wrap gap-3 mt-8">
            {stack.map((s) => (
              <span
                key={s}
                className="text-xs font-medium px-4 py-2 rounded-full border border-cream/20 text-cream/80"
              >
                {s}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="grid grid-cols-2 gap-5"
        >
          {[
            { label: "Bachelor's Degree", value: "B.Sc. Artificial Intelligence" },
            { label: "Focus", value: "AI Agents & LLM Apps" },
            { label: "Top Certifications", value: "Stanford ML, Google AI, Anthropic & IBM" },
            { label: "Based in", value: "Hyderabad, Sindh" },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-cream/15 bg-cream/5 p-6 hover:bg-cream/10 transition-colors"
            >
              <p className="text-taupe text-xs uppercase tracking-wide mb-2">
                {item.label}
              </p>
              <p className="font-display text-lg font-medium text-cream">
                {item.value}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
