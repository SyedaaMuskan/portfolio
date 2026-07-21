import { useRef } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Award } from "lucide-react";

const certs = [
  { tag: "ML", title: "Machine Learning Specialization", issuer: "Stanford Online / Coursera" },
  { tag: "AI", title: "Python for Data Science, AI & Development", issuer: "IBM / Coursera" },
  { tag: "DATA", title: "Databases and SQL for Data Science", issuer: "IBM / Coursera" },
  { tag: "PYTHON", title: "100 Days of Code: Python Pro Bootcamp", issuer: "Udemy" },
  { tag: "AI", title: "AI Fluency: Framework & Foundations", issuer: "Anthropic" },
  { tag: "AI", title: "Google AI Professional Certificate", issuer: "Google" },
];

export default function Certifications() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: number) => {
    scrollRef.current?.scrollBy({ left: dir * 340, behavior: "smooth" });
  };

  return (
    <section id="certifications" className="bg-cream-light py-24 md:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex items-end justify-between flex-wrap gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block rounded-full bg-ivory border border-sand px-4 py-1.5 text-xs font-semibold text-mocha uppercase tracking-wide">
              Certifications
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-semibold text-espresso-dark mt-6">
              Professional credentials
              <span className="block w-20 h-1 bg-taupe rounded-full mt-3" />
            </h2>
          </motion.div>

          <div className="flex gap-3">
            <button
              onClick={() => scroll(-1)}
              className="w-11 h-11 rounded-full border border-sand flex items-center justify-center text-espresso hover:bg-ivory transition-colors"
              aria-label="Scroll left"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={() => scroll(1)}
              className="w-11 h-11 rounded-full border border-sand flex items-center justify-center text-espresso hover:bg-ivory transition-colors"
              aria-label="Scroll right"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex gap-6 mt-14 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth [&::-webkit-scrollbar]:hidden"
          style={{ scrollbarWidth: "none" }}
        >
          {certs.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="snap-start shrink-0 w-[300px] rounded-3xl bg-ivory border border-sand p-7 hover:border-mocha/40 transition-colors"
            >
              <div className="flex items-center justify-between mb-6">
                <span className="text-xs font-bold text-mocha tracking-wide">
                  {cert.tag}
                </span>
                <div className="w-10 h-10 rounded-xl bg-chocolate/10 flex items-center justify-center text-chocolate">
                  <Award size={18} />
                </div>
              </div>
              <h3 className="font-display text-lg font-semibold text-espresso-dark leading-snug mb-8">
                {cert.title}
              </h3>
              <div className="pt-4 border-t border-sand">
                <p className="text-[11px] uppercase tracking-wide text-espresso/40 mb-1">
                  Issued by
                </p>
                <p className="text-sm font-medium text-espresso/70">{cert.issuer}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
