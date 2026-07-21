import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    tag: "AI · CYBERSECURITY · LLMS",
    title: "CyberShield AI",
    desc: "An AI-powered cybersecurity assistant that analyzes security queries and delivers threat-awareness guidance, with LLM-driven contextual recommendations.",
    stack: ["Python", "FastAPI", "Azure AI", "LLMs"],
    featured: true,
    github: "https://github.com/SyedaaMuskan/CyberSheild-AI",
  },
  {
    tag: "PRODUCTIVITY · AI AGENTS",
    title: "Velora AI",
    desc: "Developed an AI-powered car marketplace with an XGBoost-based price prediction engine, automated data preprocessing, and REST APIs to deliver accurate, data-driven vehicle valuations.",
    stack: ["Python", "FastAPI", "AI APIs"],
    github: "https://github.com/SyedaaMuskan/velora",
  },
  {
    tag: "DATA ANALYSIS · BEHAVIOR",
    title: "Reels Addiction Awareness",
    desc: "A data analysis project studying how excessive short-form video consumption affects productivity, surfacing usage trends and behavioral insights.",
    stack: ["Python", "Data Analysis", "Pandas"],
    github: "https://github.com/SyedaaMuskan/Reels_Addiction_Predictor",
  },
  {
    tag: "FULL STACK · DESIGN SYSTEM",
    title: "TalentOS",
    desc: "A production-ready enterprise AI recruiting platform with a complete design system, reusable component library, and ten fully wired pages.",
    stack: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    github: "https://github.com/SyedaaMuskan/Talent-OS",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="bg-cream py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block rounded-full bg-ivory border border-sand px-4 py-1.5 text-xs font-semibold text-mocha uppercase tracking-wide">
            Featured Work
          </span>
          <h2 className="font-display text-4xl md:text-6xl font-semibold text-espresso-dark mt-6 max-w-2xl leading-[1.1]">
            Projects that define my journey
            <span className="block w-24 h-1 bg-taupe rounded-full mt-4" />
          </h2>
          <p className="text-espresso/60 text-lg mt-6 max-w-xl">
            AI assistants, agentic tools, and full-stack platforms built for
            hackathons and real-world problems.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mt-16">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className={`rounded-3xl p-8 border transition-all hover:-translate-y-1 ${
                project.featured
                  ? "bg-espresso-dark border-espresso-dark text-cream-light shadow-[0_25px_50px_rgba(59,36,21,0.25)]"
                  : "bg-ivory border-sand hover:border-mocha/40 hover:shadow-[0_20px_40px_rgba(92,58,36,0.1)]"
              }`}
            >
              <p
                className={`text-xs font-bold tracking-wide mb-3 ${
                  project.featured ? "text-taupe" : "text-mocha"
                }`}
              >
                {project.tag}
              </p>
              <h3
                className={`font-display text-2xl font-semibold mb-3 ${
                  project.featured ? "text-cream-light" : "text-espresso-dark"
                }`}
              >
                {project.title}
              </h3>
              <p
                className={`leading-relaxed mb-6 ${
                  project.featured ? "text-cream/70" : "text-espresso/60"
                }`}
              >
                {project.desc}
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {project.stack.map((s) => (
                  <span
                    key={s}
                    className={`text-xs font-medium px-3 py-1.5 rounded-full ${
                      project.featured
                        ? "bg-cream/10 text-cream/90"
                        : "bg-cream text-espresso/70"
                    }`}
                  >
                    {s}
                  </span>
                ))}
              </div>
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className={`inline-flex items-center gap-1 text-sm font-semibold ${
                  project.featured ? "text-cream" : "text-chocolate"
                }`}
              >
                Source Code <ArrowUpRight size={16} />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
