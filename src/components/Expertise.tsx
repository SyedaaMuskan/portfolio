import { motion } from "framer-motion";
import { Brain, Code2, Database, Cloud } from "lucide-react";

const cards = [
  {
    num: "01",
    icon: Brain,
    title: "AI & Machine Learning",
    desc: "Building intelligent systems with LLMs, NLP, and agentic AI — from prompt engineering to full model pipelines.",
  },
  {
    num: "02",
    icon: Code2,
    title: "Full-Stack Development",
    desc: "Building REST APIs with FastAPI and Flask, backed by clean, scalable full-stack architecture.",
  },
  {
    num: "03",
    icon: Database,
    title: "Data & Analysis",
    desc: "Turning raw data into insight with Pandas, NumPy, and feature engineering grounded in real problems.",
  },
  {
    num: "04",
    icon: Cloud,
    title: "AI Tooling & Cloud",
    desc: "Working across Azure AI, Hugging Face, and Google AI Studio to ship and deploy AI-first products.",
  },
];

export default function Expertise() {
  return (
    <section id="expertise" className="bg-cream py-24 md:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block rounded-full bg-ivory border border-sand px-4 py-1.5 text-xs font-semibold text-mocha uppercase tracking-wide">
            My Expertise
          </span>
          <h2 className="font-display text-4xl md:text-6xl font-semibold text-espresso-dark mt-6 max-w-3xl leading-[1.1]">
            Building intelligent solutions with code &amp; AI
          </h2>
          <p className="text-espresso/60 text-lg mt-6 max-w-xl">
            Combining full-stack development, applied machine learning, and
            agentic AI to create real, working products.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mt-16">
          {cards.map((card, i) => (
            <motion.div
              key={card.num}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group rounded-3xl bg-ivory border border-sand p-8 hover:border-mocha/40 hover:shadow-[0_20px_40px_rgba(92,58,36,0.1)] transition-all"
            >
              <div className="flex items-center justify-between mb-6">
                <span className="font-display text-3xl text-taupe italic">
                  {card.num}
                </span>
                <div className="w-12 h-12 rounded-2xl bg-chocolate/10 flex items-center justify-center text-chocolate group-hover:bg-chocolate group-hover:text-cream-light transition-colors">
                  <card.icon size={22} />
                </div>
              </div>
              <h3 className="font-display text-2xl font-semibold text-espresso-dark mb-3">
                {card.title}
              </h3>
              <p className="text-espresso/60 leading-relaxed">{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
